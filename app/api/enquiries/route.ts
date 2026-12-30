import { NextResponse } from 'next/server';
import {
    checkRateLimit,
    escapeHtml,
    getClientIp,
    isSameOrigin,
} from '../../lib/security';
import {
    buildFingerprint,
    createEnquiry,
    findRecentDuplicate,
} from '../../lib/enquiryStore';
import { BUSINESS_CONTACT } from '../../lib/catalog';

const VALID_ENQUIRY_TYPES = new Set([
    'Single Order Quote',
    'Bulk / Wholesale Enquiry',
    'Sample Request',
    'General Contact Enquiry',
]);

async function sendResendEmail(payload: {
    id: string;
    name: string;
    email: string;
    phone: string;
    product: string;
    enquiryType: string;
    quantity: string;
    cutFormat: string;
    message: string;
}): Promise<{ configured: boolean; sent: boolean; error?: string }> {
    const apiKey = process.env.RESEND_API_KEY?.trim() || '';
    if (!apiKey) {
        return { configured: false, sent: false };
    }

    const from =
        process.env.RESEND_FROM_EMAIL?.trim() ||
        'Magray Textiles <onboarding@resend.dev>';
    const to =
        process.env.BUSINESS_ENQUIRY_EMAIL?.trim() || BUSINESS_CONTACT.email;

    const html = `
        <div style="font-family: Georgia, serif; max-width: 640px; margin: 0 auto; color: #1C1917; background: #FAF7F2; border: 1px solid #E6DDD0;">
            <div style="background: #5A1424; color: #FAF7F2; padding: 24px 28px;">
                <p style="margin: 0; font-size: 11px; letter-spacing: 2px; text-transform: uppercase; color: #E6C992;">
                    Magray Textiles • ${escapeHtml(payload.enquiryType)}
                </p>
                <h1 style="margin: 8px 0 0; font-size: 24px; font-weight: 500;">
                    New Enquiry (${escapeHtml(payload.id)})
                </h1>
            </div>
            <div style="padding: 24px 28px; font-family: Arial, sans-serif; font-size: 14px; line-height: 1.6;">
                <table style="width: 100%; border-collapse: collapse;">
                    <tr><td style="padding: 8px 0; border-bottom: 1px solid #E6DDD0; color: #5C534A; width: 160px;"><strong>Name</strong></td><td style="padding: 8px 0; border-bottom: 1px solid #E6DDD0;">${escapeHtml(payload.name)}</td></tr>
                    <tr><td style="padding: 8px 0; border-bottom: 1px solid #E6DDD0; color: #5C534A;"><strong>Email</strong></td><td style="padding: 8px 0; border-bottom: 1px solid #E6DDD0;">${escapeHtml(payload.email)}</td></tr>
                    <tr><td style="padding: 8px 0; border-bottom: 1px solid #E6DDD0; color: #5C534A;"><strong>Phone / WhatsApp</strong></td><td style="padding: 8px 0; border-bottom: 1px solid #E6DDD0;">${escapeHtml(payload.phone)}</td></tr>
                    <tr><td style="padding: 8px 0; border-bottom: 1px solid #E6DDD0; color: #5C534A;"><strong>Product</strong></td><td style="padding: 8px 0; border-bottom: 1px solid #E6DDD0;">${escapeHtml(payload.product)}</td></tr>
                    <tr><td style="padding: 8px 0; border-bottom: 1px solid #E6DDD0; color: #5C534A;"><strong>Cut Format</strong></td><td style="padding: 8px 0; border-bottom: 1px solid #E6DDD0;">${escapeHtml(payload.cutFormat)}</td></tr>
                    <tr><td style="padding: 8px 0; border-bottom: 1px solid #E6DDD0; color: #5C534A;"><strong>Quantity / Meterage</strong></td><td style="padding: 8px 0; border-bottom: 1px solid #E6DDD0;">${escapeHtml(payload.quantity || 'Not specified')}</td></tr>
                </table>
                <div style="margin-top: 20px; padding: 16px; background: #F2ECE1; border-left: 3px solid #A67C37;">
                    <p style="margin: 0 0 6px; font-size: 11px; text-transform: uppercase; letter-spacing: 1.5px; color: #5C534A;"><strong>Message / Requirements</strong></p>
                    <p style="margin: 0; white-space: pre-wrap;">${escapeHtml(payload.message || 'No additional message provided.')}</p>
                </div>
            </div>
        </div>
    `;

    try {
        const res = await fetch('https://api.resend.com/emails', {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${apiKey}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                from,
                to: [to],
                reply_to: payload.email,
                subject: `[${payload.id}] ${payload.enquiryType} — ${payload.product} (${payload.name})`,
                html,
            }),
        });
        if (!res.ok) {
            const errText = await res.text();
            return {
                configured: true,
                sent: false,
                error: `Resend API responded ${res.status}: ${errText.slice(0, 180)}`,
            };
        }
        return { configured: true, sent: true };
    } catch (err) {
        return {
            configured: true,
            sent: false,
            error: err instanceof Error ? err.message : 'Email network error',
        };
    }
}

export async function POST(req: Request) {
    if (!isSameOrigin(req)) {
        return NextResponse.json(
            { ok: false, message: 'Cross-origin enquiry request rejected.' },
            { status: 403 }
        );
    }

    const ip = getClientIp(req);
    const rate = checkRateLimit(`enquiry:${ip}`, 5, 10 * 60 * 1000);
    if (!rate.allowed) {
        return NextResponse.json(
            {
                ok: false,
                message: `Too many enquiries submitted. Please wait ${rate.retryAfterSec} seconds or contact us on WhatsApp.`,
            },
            { status: 429, headers: { 'Retry-After': String(rate.retryAfterSec) } }
        );
    }

    let body: Record<string, unknown>;
    try {
        body = (await req.json()) as Record<string, unknown>;
    } catch {
        return NextResponse.json(
            { ok: false, message: 'Invalid JSON payload.' },
            { status: 400 }
        );
    }

    // Honeypot spam check
    const website = typeof body.website === 'string' ? body.website.trim() : '';
    if (website.length > 0) {
        return NextResponse.json(
            { ok: false, message: 'Spam check failed.' },
            { status: 400 }
        );
    }

    const name = typeof body.name === 'string' ? body.name.trim().slice(0, 120) : '';
    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase().slice(0, 160) : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim().slice(0, 40) : '';
    const product = typeof body.product === 'string' ? body.product.trim().slice(0, 120) : 'General Enquiry';
    const rawType = typeof body.enquiryType === 'string' ? body.enquiryType.trim() : 'Single Order Quote';
    const enquiryType = VALID_ENQUIRY_TYPES.has(rawType) ? rawType : 'Single Order Quote';
    const quantity = typeof body.quantity === 'string' ? body.quantity.trim().slice(0, 100) : '';
    const cutFormat = typeof body.cutFormat === 'string' ? body.cutFormat.trim().slice(0, 80) : 'Suits';
    const message = typeof body.message === 'string' ? body.message.trim().slice(0, 2000) : '';

    const fieldErrors: Record<string, string> = {};
    if (name.length < 2) fieldErrors.name = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) fieldErrors.email = 'Please enter a valid email address.';
    if (phone.replace(/\D/g, '').length < 7) fieldErrors.phone = 'Please enter a valid phone or WhatsApp number.';
    if (enquiryType === 'Bulk / Wholesale Enquiry' && !quantity) {
        fieldErrors.quantity = 'Please enter approximate quantity or meterage for bulk quotes.';
    }

    if (Object.keys(fieldErrors).length > 0) {
        return NextResponse.json(
            { ok: false, message: 'Please correct the highlighted fields.', fieldErrors },
            { status: 400 }
        );
    }

    const fingerprint = buildFingerprint({ email, product, enquiryType, message });
    try {
        const isDup = await findRecentDuplicate(fingerprint);
        if (isDup) {
            return NextResponse.json(
                {
                    ok: false,
                    duplicate: true,
                    message:
                        'An identical enquiry was already received within the last 10 minutes. Please wait before resubmitting or reach us directly on WhatsApp.',
                },
                { status: 409 }
            );
        }
    } catch {
        // Proceed if duplicate check cannot read transient store
    }

    const tempRef = `MT-${Date.now().toString(36).toUpperCase().slice(-6)}`;
    const emailResult = await sendResendEmail({
        id: tempRef,
        name,
        email,
        phone,
        product,
        enquiryType,
        quantity,
        cutFormat,
        message,
    });

    try {
        const { record, storageMode } = await createEnquiry({
            name,
            email,
            phone,
            product,
            enquiryType,
            quantity,
            cutFormat,
            message,
            emailSent: emailResult.sent,
            emailError: emailResult.error,
            fingerprint,
        });

        // Never pretend email was delivered when it was not!
        if (!emailResult.configured) {
            return NextResponse.json(
                {
                    ok: false,
                    configured: false,
                    persisted: storageMode !== 'memory-ephemeral',
                    storageMode,
                    emailSent: false,
                    referenceId: record.id,
                    message:
                        'Email delivery (RESEND_API_KEY) is not configured on the server yet. Your enquiry was NOT emailed — please use WhatsApp or Email Draft below to send it directly to Magray Textiles.',
                },
                { status: 503 }
            );
        }

        if (!emailResult.sent) {
            return NextResponse.json(
                {
                    ok: false,
                    configured: true,
                    persisted: storageMode !== 'memory-ephemeral',
                    storageMode,
                    emailSent: false,
                    referenceId: record.id,
                    message:
                        'The server could not deliver the notification email right now. Please send your enquiry using WhatsApp or Email Draft below.',
                },
                { status: 502 }
            );
        }

        return NextResponse.json(
            {
                ok: true,
                configured: true,
                persisted: storageMode !== 'memory-ephemeral',
                storageMode,
                emailSent: true,
                referenceId: record.id,
                message: `Enquiry ${record.id} received and emailed to Magray Textiles. Our Srinagar specialists will respond shortly.`,
            },
            { status: 201 }
        );
    } catch {
        return NextResponse.json(
            {
                ok: false,
                emailSent: emailResult.sent,
                message:
                    'Could not save the enquiry record. Please use WhatsApp or Email Draft below to ensure delivery.',
            },
            { status: 500 }
        );
    }
}
