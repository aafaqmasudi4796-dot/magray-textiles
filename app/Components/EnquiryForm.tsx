'use client';

import React, { useMemo, useState } from 'react';
import {
    MessageCircle,
    Mail,
    Copy,
    Check,
    AlertCircle,
    Info,
    Send,
    CheckCircle2,
    Loader2,
} from 'lucide-react';
import { allFabrics, BUSINESS_CONTACT } from '../lib/catalog';

export type EnquiryType =
    | 'Single Order Quote'
    | 'Bulk / Wholesale Enquiry'
    | 'Sample Request'
    | 'General Contact Enquiry';

interface EnquiryFormProps {
    defaultProduct?: string;
    defaultEnquiryType?: EnquiryType;
    compact?: boolean;
    heading?: string;
    subheading?: string;
}

interface FormErrors {
    name?: string;
    email?: string;
    phone?: string;
    quantity?: string;
}

const CUT_OPTIONS = ['Suits', 'Thaan (Running Roll)', 'All Over', 'Custom Bulk Roll'];
const ENQUIRY_TYPES: EnquiryType[] = [
    'Single Order Quote',
    'Bulk / Wholesale Enquiry',
    'Sample Request',
    'General Contact Enquiry',
];

export default function EnquiryForm({
    defaultProduct = 'Cotton',
    defaultEnquiryType = 'Single Order Quote',
    compact = false,
    heading,
    subheading,
}: EnquiryFormProps) {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [product, setProduct] = useState(defaultProduct);
    const [cut, setCut] = useState('Suits');
    const [enquiryType, setEnquiryType] = useState<EnquiryType>(defaultEnquiryType);
    const [quantity, setQuantity] = useState('');
    const [message, setMessage] = useState('');
    const [website, setWebsite] = useState(''); // Honeypot spam trap
    const [errors, setErrors] = useState<FormErrors>({});
    const [submitting, setSubmitting] = useState(false);
    const [statusTone, setStatusTone] = useState<'success' | 'warning' | 'error' | null>(null);
    const [deliveryNotice, setDeliveryNotice] = useState<string | null>(null);
    const [copied, setCopied] = useState(false);

    const productOptions = useMemo(
        () => [...allFabrics.map((f) => f.name), 'Multiple Fabrics / Mixed Order'],
        []
    );

    const validate = (): FormErrors => {
        const next: FormErrors = {};
        if (!name.trim() || name.trim().length < 2) {
            next.name = 'Please enter your full name.';
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email.trim() || !emailRegex.test(email.trim())) {
            next.email = 'Please enter a valid email address.';
        }
        const digitsOnly = phone.replace(/\D/g, '');
        if (!phone.trim() || digitsOnly.length < 7) {
            next.phone = 'Please enter a valid phone or WhatsApp number.';
        }
        if (enquiryType === 'Bulk / Wholesale Enquiry' && !quantity.trim()) {
            next.quantity = 'Please specify approximate quantity or meterage for bulk quotes.';
        }
        return next;
    };

    const buildPlainSummary = () => {
        return [
            `Magray Textiles — ${enquiryType}`,
            `Name: ${name.trim()}`,
            `Email: ${email.trim()}`,
            `Phone / WhatsApp: ${phone.trim()}`,
            `Fabric / Product: ${product}`,
            `Cut Format: ${cut}`,
            quantity.trim()
                ? `Quantity / Meterage: ${quantity.trim()}`
                : 'Quantity / Meterage: To be discussed',
            message.trim()
                ? `Requirements: ${message.trim()}`
                : 'Requirements: Please share availability and quotation.',
        ].join('\n');
    };

    const handleServerSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (submitting) return;
        const v = validate();
        setErrors(v);
        if (Object.keys(v).length > 0) return;

        setSubmitting(true);
        setDeliveryNotice(null);
        setStatusTone(null);

        try {
            const res = await fetch('/api/enquiries', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: name.trim(),
                    email: email.trim(),
                    phone: phone.trim(),
                    product,
                    enquiryType,
                    quantity: quantity.trim(),
                    cutFormat: cut,
                    message: message.trim(),
                    website,
                }),
            });

            const data = (await res.json()) as {
                ok: boolean;
                emailSent?: boolean;
                configured?: boolean;
                message?: string;
                fieldErrors?: FormErrors;
            };

            if (data.fieldErrors) {
                setErrors(data.fieldErrors);
            }

            if (res.ok && data.ok && data.emailSent) {
                setStatusTone('success');
                setDeliveryNotice(
                    data.message ||
                        'Enquiry submitted and delivered to Magray Textiles.'
                );
                setName('');
                setEmail('');
                setPhone('');
                setQuantity('');
                setMessage('');
            } else if (res.status === 503 || data.configured === false) {
                setStatusTone('warning');
                setDeliveryNotice(
                    data.message ||
                        'Automated email delivery is not configured yet. Please send your enquiry using WhatsApp or Email Draft below.'
                );
            } else {
                setStatusTone('error');
                setDeliveryNotice(
                    data.message ||
                        'Could not deliver enquiry automatically. Please use WhatsApp or Email Draft below.'
                );
            }
        } catch {
            setStatusTone('error');
            setDeliveryNotice(
                'Network error while submitting enquiry. Please use WhatsApp or Email Draft below.'
            );
        } finally {
            setSubmitting(false);
        }
    };

    const handleWhatsApp = () => {
        const v = validate();
        setErrors(v);
        if (Object.keys(v).length > 0) return;

        const text = encodeURIComponent(`Hello Magray Textiles,\n\n${buildPlainSummary()}`);
        window.open(
            `https://wa.me/${BUSINESS_CONTACT.phoneRaw}?text=${text}`,
            '_blank',
            'noopener,noreferrer'
        );
        setStatusTone('warning');
        setDeliveryNotice(
            `WhatsApp chat prepared for ${BUSINESS_CONTACT.phoneDisplay}. Please press Send inside WhatsApp to complete delivery.`
        );
    };

    const handleEmailDraft = () => {
        const v = validate();
        setErrors(v);
        if (Object.keys(v).length > 0) return;

        const subject = encodeURIComponent(`${enquiryType} — ${product} (${name.trim()})`);
        const body = encodeURIComponent(buildPlainSummary());
        window.location.href = `mailto:${BUSINESS_CONTACT.email}?subject=${subject}&body=${body}`;
        setStatusTone('warning');
        setDeliveryNotice(
            `Email draft opened for ${BUSINESS_CONTACT.email}. Please press Send in your mail app (or use Copy Summary).`
        );
    };

    const handleCopy = async () => {
        const v = validate();
        setErrors(v);
        if (Object.keys(v).length > 0) return;

        try {
            await navigator.clipboard.writeText(buildPlainSummary());
            setCopied(true);
            setStatusTone('warning');
            setDeliveryNotice(
                `Enquiry copied to clipboard. Paste it into email (${BUSINESS_CONTACT.email}) or WhatsApp.`
            );
            setTimeout(() => setCopied(false), 2500);
        } catch {
            setStatusTone('error');
            setDeliveryNotice(
                `Unable to access clipboard automatically. Please use WhatsApp or Email Draft.`
            );
        }
    };

    const inputBase =
        'w-full px-4 py-2.5 rounded-none border border-[#D9CBB6] bg-[#FAF7F2]/60 text-[#1C1917] placeholder-[#8A7E70] dark:border-[#D4AF72]/25 dark:bg-[#14100F] dark:text-[#F5EFE6] dark:placeholder-[#7C7165] text-base sm:text-sm focus:outline-none focus:border-[#A67C37] dark:focus:border-[#D4AF72] transition-colors';

    const labelBase =
        'block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C534A] dark:text-[#BFB4A6] mb-1.5';

    return (
        <div
            className={
                compact
                    ? 'space-y-4'
                    : 'bg-white dark:bg-[#181312] p-6 sm:p-10 border border-[#E6DDD0] dark:border-[#D4AF72]/20 shadow-[0_18px_50px_rgba(28,25,23,0.06)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.45)] transition-colors duration-300'
            }
        >
            {(heading || subheading) && (
                <div className="mb-6">
                    {heading && (
                        <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#1C1917] dark:text-[#F5EFE6] tracking-tight">
                            {heading}
                        </h3>
                    )}
                    {subheading && (
                        <p className="text-xs sm:text-sm text-[#5C534A] dark:text-[#BFB4A6] mt-1.5 leading-relaxed">
                            {subheading}
                        </p>
                    )}
                </div>
            )}

            {deliveryNotice && (
                <div
                    role="status"
                    className={`mb-5 p-4 border text-xs leading-relaxed flex items-start gap-2.5 ${
                        statusTone === 'success'
                            ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-900 dark:text-emerald-200'
                            : statusTone === 'error'
                            ? 'border-rose-500/40 bg-rose-500/10 text-rose-900 dark:text-rose-200'
                            : 'border-[#A67C37]/40 bg-[#F2ECE1] dark:bg-[#241C16] dark:border-[#D4AF72]/35 text-[#1C1917] dark:text-[#F5EFE6]'
                    }`}
                >
                    {statusTone === 'success' ? (
                        <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                    ) : statusTone === 'error' ? (
                        <AlertCircle size={16} className="text-rose-600 shrink-0 mt-0.5" />
                    ) : (
                        <Info size={16} className="text-[#A67C37] dark:text-[#D4AF72] shrink-0 mt-0.5" />
                    )}
                    <span>{deliveryNotice}</span>
                </div>
            )}

            <form className="space-y-4" onSubmit={(e) => void handleServerSubmit(e)} noValidate>
                {/* Honeypot spam trap — hidden from real users */}
                <div className="sr-only" aria-hidden="true">
                    <label htmlFor={`enq-web-${compact ? 'm' : 'p'}`}>Website</label>
                    <input
                        id={`enq-web-${compact ? 'm' : 'p'}`}
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={website}
                        onChange={(e) => setWebsite(e.target.value)}
                    />
                </div>

                {/* Enquiry Type Selector */}
                <div>
                    <label className={labelBase}>Enquiry Type</label>
                    <div className="grid grid-cols-2 gap-2">
                        {ENQUIRY_TYPES.map((t) => {
                            const active = enquiryType === t;
                            return (
                                <button
                                    key={t}
                                    type="button"
                                    onClick={() => setEnquiryType(t)}
                                    className={`px-3 py-2 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.1em] border transition-colors cursor-pointer ${
                                        active
                                            ? 'bg-[#5A1424] border-[#5A1424] text-[#FAF7F2] dark:bg-[#D4AF72] dark:border-[#D4AF72] dark:text-[#110E0D]'
                                            : 'border-[#D9CBB6] text-[#5C534A] hover:border-[#A67C37] dark:border-[#D4AF72]/25 dark:text-[#BFB4A6]'
                                    }`}
                                >
                                    {t === 'Bulk / Wholesale Enquiry'
                                        ? 'Bulk / Wholesale'
                                        : t === 'Single Order Quote'
                                        ? 'Single Quote'
                                        : t === 'Sample Request'
                                        ? 'Sample Request'
                                        : 'General Contact'}
                                </button>
                            );
                        })}
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <label htmlFor={`enq-name-${compact ? 'm' : 'p'}`} className={labelBase}>
                            Full Name <span className="text-[#8B1E32]">*</span>
                        </label>
                        <input
                            id={`enq-name-${compact ? 'm' : 'p'}`}
                            type="text"
                            required
                            placeholder="Your full name"
                            value={name}
                            onChange={(e) => {
                                setName(e.target.value);
                                if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                            }}
                            className={inputBase}
                        />
                        {errors.name && (
                            <p className="mt-1 text-[11px] text-[#8B1E32] dark:text-rose-400 flex items-center gap-1">
                                <AlertCircle size={12} /> {errors.name}
                            </p>
                        )}
                    </div>

                    <div>
                        <label htmlFor={`enq-email-${compact ? 'm' : 'p'}`} className={labelBase}>
                            Email Address <span className="text-[#8B1E32]">*</span>
                        </label>
                        <input
                            id={`enq-email-${compact ? 'm' : 'p'}`}
                            type="email"
                            required
                            placeholder="you@company.com"
                            value={email}
                            onChange={(e) => {
                                setEmail(e.target.value);
                                if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                            }}
                            className={inputBase}
                        />
                        {errors.email && (
                            <p className="mt-1 text-[11px] text-[#8B1E32] dark:text-rose-400 flex items-center gap-1">
                                <AlertCircle size={12} /> {errors.email}
                            </p>
                        )}
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <label htmlFor={`enq-phone-${compact ? 'm' : 'p'}`} className={labelBase}>
                            Phone / WhatsApp <span className="text-[#8B1E32]">*</span>
                        </label>
                        <input
                            id={`enq-phone-${compact ? 'm' : 'p'}`}
                            type="tel"
                            required
                            placeholder="+91 XXXXX XXXXX"
                            value={phone}
                            onChange={(e) => {
                                setPhone(e.target.value);
                                if (errors.phone) setErrors((p) => ({ ...p, phone: undefined }));
                            }}
                            className={inputBase}
                        />
                        {errors.phone && (
                            <p className="mt-1 text-[11px] text-[#8B1E32] dark:text-rose-400 flex items-center gap-1">
                                <AlertCircle size={12} /> {errors.phone}
                            </p>
                        )}
                    </div>

                    <div>
                        <label htmlFor={`enq-qty-${compact ? 'm' : 'p'}`} className={labelBase}>
                            Quantity / Meterage{' '}
                            {enquiryType === 'Bulk / Wholesale Enquiry' && (
                                <span className="text-[#8B1E32]">*</span>
                            )}
                        </label>
                        <input
                            id={`enq-qty-${compact ? 'm' : 'p'}`}
                            type="text"
                            placeholder={
                                enquiryType === 'Bulk / Wholesale Enquiry'
                                    ? 'e.g., 100 meters or 25 suits'
                                    : 'e.g., 5 meters or 2 suits'
                            }
                            value={quantity}
                            onChange={(e) => {
                                setQuantity(e.target.value);
                                if (errors.quantity) setErrors((p) => ({ ...p, quantity: undefined }));
                            }}
                            className={inputBase}
                        />
                        {errors.quantity && (
                            <p className="mt-1 text-[11px] text-[#8B1E32] dark:text-rose-400 flex items-center gap-1">
                                <AlertCircle size={12} /> {errors.quantity}
                            </p>
                        )}
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <label htmlFor={`enq-prod-${compact ? 'm' : 'p'}`} className={labelBase}>
                            Fabric / Product
                        </label>
                        <select
                            id={`enq-prod-${compact ? 'm' : 'p'}`}
                            value={product}
                            onChange={(e) => setProduct(e.target.value)}
                            className={inputBase}
                        >
                            {productOptions.map((opt) => (
                                <option key={opt} value={opt}>
                                    {opt}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label htmlFor={`enq-cut-${compact ? 'm' : 'p'}`} className={labelBase}>
                            Cut Format
                        </label>
                        <select
                            id={`enq-cut-${compact ? 'm' : 'p'}`}
                            value={cut}
                            onChange={(e) => setCut(e.target.value)}
                            className={inputBase}
                        >
                            {CUT_OPTIONS.map((c) => (
                                <option key={c} value={c}>
                                    {c}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                <div>
                    <label htmlFor={`enq-msg-${compact ? 'm' : 'p'}`} className={labelBase}>
                        Colours, GSM, or Bespoke Requirements
                    </label>
                    <textarea
                        id={`enq-msg-${compact ? 'm' : 'p'}`}
                        rows={compact ? 3 : 4}
                        placeholder="Share preferred colours, GSM weight, delivery city, or custom cutting requirements..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className={inputBase}
                    />
                </div>

                {/* Primary Server Submit + Direct Channel Alternatives */}
                <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-2.5 pt-1">
                    <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#5A1424] hover:bg-[#3F0D18] text-[#FAF7F2] dark:bg-[#D4AF72] dark:hover:bg-[#E2C28E] dark:text-[#110E0D] text-xs font-bold uppercase tracking-[0.16em] transition-colors disabled:opacity-60 cursor-pointer touch-manipulation"
                    >
                        {submitting ? (
                            <Loader2 size={15} className="animate-spin" />
                        ) : (
                            <Send size={14} />
                        )}
                        <span>{submitting ? 'Submitting...' : 'Submit Enquiry'}</span>
                    </button>

                    <button
                        type="button"
                        onClick={handleWhatsApp}
                        className="inline-flex items-center justify-center gap-2 px-5 py-3.5 border border-[#25D366]/60 bg-[#25D366]/10 hover:bg-[#25D366] text-[#1C1917] dark:text-[#F5EFE6] hover:text-[#110E0D] text-xs font-bold uppercase tracking-[0.14em] transition-colors cursor-pointer touch-manipulation"
                    >
                        <MessageCircle size={15} />
                        <span>WhatsApp</span>
                    </button>

                    <button
                        type="button"
                        onClick={handleEmailDraft}
                        className="inline-flex items-center justify-center gap-2 px-4 py-3.5 border border-[#1C1917] text-[#1C1917] hover:bg-[#1C1917] hover:text-[#FAF7F2] dark:border-[#F5EFE6]/40 dark:text-[#F5EFE6] dark:hover:bg-[#F5EFE6] dark:hover:text-[#110E0D] text-xs font-bold uppercase tracking-[0.14em] transition-colors cursor-pointer touch-manipulation"
                    >
                        <Mail size={14} />
                        <span>Email Draft</span>
                    </button>

                    <button
                        type="button"
                        onClick={() => void handleCopy()}
                        className="inline-flex items-center justify-center gap-2 px-3.5 py-3.5 border border-[#D9CBB6] text-[#5C534A] hover:border-[#A67C37] dark:border-[#D4AF72]/25 dark:text-[#BFB4A6] text-xs font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer touch-manipulation"
                    >
                        {copied ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} />}
                        <span>{copied ? 'Copied' : 'Copy'}</span>
                    </button>
                </div>

                <p className="text-[11px] text-[#5C534A] dark:text-[#BFB4A6] leading-relaxed">
                    No automated prices are listed online. Submitting sends via our secure Resend API when configured; WhatsApp ({BUSINESS_CONTACT.phoneDisplay}) and Email Draft ({BUSINESS_CONTACT.email}) always remain available directly.
                </p>
            </form>
        </div>
    );
}
