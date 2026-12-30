import crypto from 'node:crypto';

/** Escape user-supplied strings before embedding into HTML emails */
export function escapeHtml(input: string): string {
    return input
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

/** Protect CSV cells against spreadsheet formula injection */
export function escapeCsvCell(value: string | number | boolean | null | undefined): string {
    const raw = String(value ?? '');
    const neutralized = /^[=+\-@\t\r]/.test(raw) ? `'${raw}` : raw;
    return `"${neutralized.replace(/"/g, '""')}"`;
}

/** Extract best-effort client IP from request headers */
export function getClientIp(req: Request): string {
    const fwd = req.headers.get('x-forwarded-for');
    if (fwd) return fwd.split(',')[0].trim();
    return req.headers.get('x-real-ip')?.trim() || 'unknown';
}

/** Verify same-origin request for mutating endpoints when Origin header is present */
export function isSameOrigin(req: Request): boolean {
    const origin = req.headers.get('origin');
    if (!origin) return true; // Non-browser clients / same-origin fetch without Origin
    const host = req.headers.get('host');
    if (!host) return false;
    try {
        const originHost = new URL(origin).host;
        return originHost === host;
    } catch {
        return false;
    }
}

interface RateBucket {
    count: number;
    resetAt: number;
}

const rateBuckets = new Map<string, RateBucket>();

/** Sliding window rate limiter (per-instance memory; pair with WAF/Redis for multi-region strictness) */
export function checkRateLimit(
    key: string,
    limit: number,
    windowMs: number
): { allowed: boolean; retryAfterSec: number } {
    const now = Date.now();
    // Prune expired entries occasionally
    if (rateBuckets.size > 500) {
        for (const [k, v] of rateBuckets.entries()) {
            if (v.resetAt <= now) rateBuckets.delete(k);
        }
    }
    const existing = rateBuckets.get(key);
    if (!existing || existing.resetAt <= now) {
        rateBuckets.set(key, { count: 1, resetAt: now + windowMs });
        return { allowed: true, retryAfterSec: 0 };
    }
    if (existing.count >= limit) {
        return {
            allowed: false,
            retryAfterSec: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
        };
    }
    existing.count += 1;
    return { allowed: true, retryAfterSec: 0 };
}

export function sha256Hex(value: string): string {
    return crypto.createHash('sha256').update(value).digest('hex');
}

export function safeEqual(a: string, b: string): boolean {
    const bufA = Buffer.from(a);
    const bufB = Buffer.from(b);
    if (bufA.length !== bufB.length) return false;
    return crypto.timingSafeEqual(bufA, bufB);
}
