import { NextResponse } from 'next/server';
import { ADMIN_COOKIE_NAME, buildAdminCookieOptions } from '../../../lib/adminAuth';

export async function POST() {
    const res = NextResponse.json({ ok: true });
    res.cookies.set(ADMIN_COOKIE_NAME, '', buildAdminCookieOptions(0));
    return res;
}
