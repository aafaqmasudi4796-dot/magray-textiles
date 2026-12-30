import { NextResponse } from 'next/server';
import {
    ADMIN_COOKIE_NAME,
    buildAdminCookieOptions,
    createAdminSessionToken,
    verifyAdminCredentials,
} from '../../../lib/adminAuth';
import { checkRateLimit, getClientIp, isSameOrigin } from '../../../lib/security';

export async function POST(req: Request) {
    if (!isSameOrigin(req)) {
        return NextResponse.json(
            { ok: false, message: 'Cross-origin request rejected.' },
            { status: 403 }
        );
    }

    const ip = getClientIp(req);
    const rate = checkRateLimit(`admin-login:${ip}`, 6, 15 * 60 * 1000);
    if (!rate.allowed) {
        return NextResponse.json(
            {
                ok: false,
                message: `Too many login attempts. Try again in ${rate.retryAfterSec} seconds.`,
            },
            { status: 429, headers: { 'Retry-After': String(rate.retryAfterSec) } }
        );
    }

    let body: { email?: unknown; password?: unknown };
    try {
        body = (await req.json()) as { email?: unknown; password?: unknown };
    } catch {
        return NextResponse.json(
            { ok: false, message: 'Invalid JSON request.' },
            { status: 400 }
        );
    }

    const email = typeof body.email === 'string' ? body.email : '';
    const password = typeof body.password === 'string' ? body.password : '';

    const check = verifyAdminCredentials(email, password);
    if (!check.configured) {
        return NextResponse.json(
            {
                ok: false,
                configured: false,
                message:
                    'Admin authentication is not configured. Set ADMIN_EMAIL, ADMIN_PASSWORD, and ADMIN_SESSION_SECRET (min 16 chars) in environment variables.',
            },
            { status: 503 }
        );
    }

    if (!check.ok) {
        return NextResponse.json(
            { ok: false, message: 'Invalid administrator email or password.' },
            { status: 401 }
        );
    }

    const token = createAdminSessionToken(email);
    const res = NextResponse.json({ ok: true, email: email.trim().toLowerCase() });
    res.cookies.set(ADMIN_COOKIE_NAME, token, buildAdminCookieOptions());
    return res;
}
