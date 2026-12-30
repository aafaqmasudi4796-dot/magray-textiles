import crypto from 'node:crypto';
import { cookies } from 'next/headers';
import { safeEqual } from './security';

export const ADMIN_COOKIE_NAME = 'magray_admin_session';
const SESSION_TTL_SEC = 60 * 60 * 12; // 12 hours

function getAdminConfig() {
    const email = process.env.ADMIN_EMAIL?.trim().toLowerCase() || '';
    const password = process.env.ADMIN_PASSWORD || '';
    const secret = process.env.ADMIN_SESSION_SECRET || '';
    return {
        email,
        password,
        secret,
        configured: Boolean(email && password && secret && secret.length >= 16),
    };
}

export function isAdminConfigured(): boolean {
    return getAdminConfig().configured;
}

export function verifyAdminCredentials(email: string, password: string): {
    ok: boolean;
    configured: boolean;
} {
    const cfg = getAdminConfig();
    if (!cfg.configured) return { ok: false, configured: false };
    const emailOk = safeEqual(email.trim().toLowerCase(), cfg.email);
    const passOk = safeEqual(password, cfg.password);
    return { ok: emailOk && passOk, configured: true };
}

function signPayload(payloadB64: string, secret: string): string {
    return crypto
        .createHmac('sha256', secret)
        .update(payloadB64)
        .digest('base64url');
}

export function createAdminSessionToken(email: string): string {
    const cfg = getAdminConfig();
    if (!cfg.configured) {
        throw new Error('Admin session secret is not configured.');
    }
    const payload = {
        email: email.trim().toLowerCase(),
        exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SEC,
        iat: Math.floor(Date.now() / 1000),
    };
    const payloadB64 = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
    const sig = signPayload(payloadB64, cfg.secret);
    return `${payloadB64}.${sig}`;
}

export function verifyAdminSessionToken(token: string | undefined): { email: string } | null {
    if (!token) return null;
    const cfg = getAdminConfig();
    if (!cfg.configured) return null;

    const parts = token.split('.');
    if (parts.length !== 2) return null;
    const [payloadB64, providedSig] = parts;
    const expectedSig = signPayload(payloadB64, cfg.secret);
    if (!safeEqual(providedSig, expectedSig)) return null;

    try {
        const payload = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8')) as {
            email?: string;
            exp?: number;
        };
        if (!payload.email || !payload.exp) return null;
        if (payload.exp < Math.floor(Date.now() / 1000)) return null;
        if (!safeEqual(payload.email.toLowerCase(), cfg.email)) return null;
        return { email: payload.email };
    } catch {
        return null;
    }
}

export async function getAuthenticatedAdmin(): Promise<{ email: string } | null> {
    const store = await cookies();
    const token = store.get(ADMIN_COOKIE_NAME)?.value;
    return verifyAdminSessionToken(token);
}

export function buildAdminCookieOptions(maxAge = SESSION_TTL_SEC) {
    return {
        httpOnly: true,
        sameSite: 'lax' as const,
        secure: process.env.NODE_ENV === 'production',
        path: '/',
        maxAge,
    };
}
