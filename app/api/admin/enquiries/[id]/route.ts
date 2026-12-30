import { NextResponse } from 'next/server';
import { getAuthenticatedAdmin } from '../../../../lib/adminAuth';
import {
    deleteEnquiry,
    updateEnquiryStatus,
    type EnquiryStatus,
} from '../../../../lib/enquiryStore';
import { isSameOrigin } from '../../../../lib/security';

const VALID_STATUSES = new Set<EnquiryStatus>([
    'New',
    'Contacted',
    'Quoted',
    'Completed',
]);

export async function PATCH(
    req: Request,
    context: { params: Promise<{ id: string }> }
) {
    if (!isSameOrigin(req)) {
        return NextResponse.json({ ok: false, message: 'Forbidden origin.' }, { status: 403 });
    }
    const admin = await getAuthenticatedAdmin();
    if (!admin) {
        return NextResponse.json({ ok: false, message: 'Unauthorized.' }, { status: 401 });
    }

    const { id } = await context.params;
    let body: { status?: unknown };
    try {
        body = (await req.json()) as { status?: unknown };
    } catch {
        return NextResponse.json({ ok: false, message: 'Invalid JSON.' }, { status: 400 });
    }

    const status = typeof body.status === 'string' ? (body.status as EnquiryStatus) : null;
    if (!status || !VALID_STATUSES.has(status)) {
        return NextResponse.json(
            { ok: false, message: 'Status must be New, Contacted, Quoted, or Completed.' },
            { status: 400 }
        );
    }

    const { record } = await updateEnquiryStatus(id, status);
    if (!record) {
        return NextResponse.json({ ok: false, message: 'Enquiry not found.' }, { status: 404 });
    }
    return NextResponse.json({ ok: true, record });
}

export async function DELETE(
    req: Request,
    context: { params: Promise<{ id: string }> }
) {
    if (!isSameOrigin(req)) {
        return NextResponse.json({ ok: false, message: 'Forbidden origin.' }, { status: 403 });
    }
    const admin = await getAuthenticatedAdmin();
    if (!admin) {
        return NextResponse.json({ ok: false, message: 'Unauthorized.' }, { status: 401 });
    }

    const { id } = await context.params;
    const { deleted } = await deleteEnquiry(id);
    if (!deleted) {
        return NextResponse.json({ ok: false, message: 'Enquiry not found.' }, { status: 404 });
    }
    return NextResponse.json({ ok: true });
}
