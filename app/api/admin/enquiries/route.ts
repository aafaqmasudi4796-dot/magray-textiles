import { NextResponse } from 'next/server';
import { getAuthenticatedAdmin } from '../../../lib/adminAuth';
import { listEnquiries } from '../../../lib/enquiryStore';

export async function GET() {
    const admin = await getAuthenticatedAdmin();
    if (!admin) {
        return NextResponse.json({ ok: false, message: 'Unauthorized.' }, { status: 401 });
    }

    try {
        const { items, storageMode } = await listEnquiries();
        return NextResponse.json({
            ok: true,
            adminEmail: admin.email,
            storageMode,
            resendConfigured: Boolean(process.env.RESEND_API_KEY?.trim()),
            items,
        });
    } catch {
        return NextResponse.json(
            { ok: false, message: 'Failed to load enquiries from storage.' },
            { status: 500 }
        );
    }
}
