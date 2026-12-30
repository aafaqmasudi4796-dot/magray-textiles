import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { sha256Hex } from './security';

export type EnquiryStatus = 'New' | 'Contacted' | 'Quoted' | 'Completed';

export interface EnquiryRecord {
    id: string;
    name: string;
    email: string;
    phone: string;
    product: string;
    enquiryType: string;
    quantity: string;
    cutFormat: string;
    message: string;
    status: EnquiryStatus;
    emailSent: boolean;
    emailError?: string;
    fingerprint: string;
    createdAt: string;
    updatedAt: string;
}

export type StorageMode = 'upstash-redis' | 'local-file' | 'memory-ephemeral';

const REDIS_KEY = 'magray:enquiries:v1';
const LOCAL_FILE = path.join(process.cwd(), '.data', 'enquiries.json');
const DEDUPE_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_RECORDS = 500;

let memoryStore: EnquiryRecord[] = [];

function getUpstashConfig() {
    const url = process.env.UPSTASH_REDIS_REST_URL?.replace(/\/+$/, '') || '';
    const token = process.env.UPSTASH_REDIS_REST_TOKEN || '';
    return { url, token, enabled: Boolean(url && token) };
}

export function getStorageMode(): StorageMode {
    if (getUpstashConfig().enabled) return 'upstash-redis';
    if (process.env.VERCEL === '1') return 'memory-ephemeral';
    return 'local-file';
}

async function readAll(): Promise<{ items: EnquiryRecord[]; mode: StorageMode }> {
    const up = getUpstashConfig();
    if (up.enabled) {
        const res = await fetch(`${up.url}/get/${REDIS_KEY}`, {
            headers: { Authorization: `Bearer ${up.token}` },
            cache: 'no-store',
        });
        if (!res.ok) throw new Error(`Upstash read failed (${res.status})`);
        const data = (await res.json()) as { result: string | null };
        if (!data.result) return { items: [], mode: 'upstash-redis' };
        const parsed = JSON.parse(data.result) as EnquiryRecord[];
        return { items: Array.isArray(parsed) ? parsed : [], mode: 'upstash-redis' };
    }

    if (process.env.VERCEL === '1') {
        return { items: [...memoryStore], mode: 'memory-ephemeral' };
    }

    try {
        if (!fs.existsSync(LOCAL_FILE)) return { items: [], mode: 'local-file' };
        const raw = fs.readFileSync(LOCAL_FILE, 'utf8');
        const parsed = JSON.parse(raw) as EnquiryRecord[];
        return { items: Array.isArray(parsed) ? parsed : [], mode: 'local-file' };
    } catch {
        return { items: [...memoryStore], mode: 'memory-ephemeral' };
    }
}

async function writeAll(items: EnquiryRecord[]): Promise<StorageMode> {
    const trimmed = items.slice(0, MAX_RECORDS);
    const up = getUpstashConfig();
    if (up.enabled) {
        const res = await fetch(`${up.url}/set/${REDIS_KEY}`, {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${up.token}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(JSON.stringify(trimmed)),
            cache: 'no-store',
        });
        if (!res.ok) throw new Error(`Upstash write failed (${res.status})`);
        return 'upstash-redis';
    }

    if (process.env.VERCEL === '1') {
        memoryStore = trimmed;
        return 'memory-ephemeral';
    }

    try {
        fs.mkdirSync(path.dirname(LOCAL_FILE), { recursive: true });
        fs.writeFileSync(LOCAL_FILE, JSON.stringify(trimmed, null, 2), 'utf8');
        return 'local-file';
    } catch {
        memoryStore = trimmed;
        return 'memory-ephemeral';
    }
}

export function buildFingerprint(input: {
    email: string;
    product: string;
    enquiryType: string;
    message: string;
}): string {
    return sha256Hex(
        [
            input.email.trim().toLowerCase(),
            input.product.trim().toLowerCase(),
            input.enquiryType.trim().toLowerCase(),
            input.message.trim().toLowerCase(),
        ].join('|')
    );
}

export async function findRecentDuplicate(fingerprint: string): Promise<boolean> {
    const { items } = await readAll();
    const cutoff = Date.now() - DEDUPE_WINDOW_MS;
    return items.some(
        (item) =>
            item.fingerprint === fingerprint &&
            new Date(item.createdAt).getTime() >= cutoff
    );
}

export async function createEnquiry(data: {
    name: string;
    email: string;
    phone: string;
    product: string;
    enquiryType: string;
    quantity: string;
    cutFormat: string;
    message: string;
    emailSent: boolean;
    emailError?: string;
    fingerprint: string;
}): Promise<{ record: EnquiryRecord; storageMode: StorageMode }> {
    const { items } = await readAll();
    const now = new Date().toISOString();
    const record: EnquiryRecord = {
        id: `MT-${crypto.randomBytes(4).toString('hex').toUpperCase()}`,
        name: data.name,
        email: data.email,
        phone: data.phone,
        product: data.product,
        enquiryType: data.enquiryType,
        quantity: data.quantity,
        cutFormat: data.cutFormat,
        message: data.message,
        status: 'New',
        emailSent: data.emailSent,
        emailError: data.emailError,
        fingerprint: data.fingerprint,
        createdAt: now,
        updatedAt: now,
    };
    const storageMode = await writeAll([record, ...items]);
    return { record, storageMode };
}

export async function listEnquiries(): Promise<{
    items: EnquiryRecord[];
    storageMode: StorageMode;
}> {
    const { items, mode } = await readAll();
    return { items, storageMode: mode };
}

export async function updateEnquiryStatus(
    id: string,
    status: EnquiryStatus
): Promise<{ record: EnquiryRecord | null; storageMode: StorageMode }> {
    const { items, mode } = await readAll();
    const idx = items.findIndex((i) => i.id === id);
    if (idx === -1) return { record: null, storageMode: mode };
    const updated: EnquiryRecord = {
        ...items[idx],
        status,
        updatedAt: new Date().toISOString(),
    };
    const next = [...items];
    next[idx] = updated;
    const storageMode = await writeAll(next);
    return { record: updated, storageMode };
}

export async function deleteEnquiry(id: string): Promise<{ deleted: boolean }> {
    const { items } = await readAll();
    const next = items.filter((i) => i.id !== id);
    if (next.length === items.length) return { deleted: false };
    await writeAll(next);
    return { deleted: true };
}
