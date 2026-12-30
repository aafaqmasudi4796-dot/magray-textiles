import type { Metadata } from 'next';
import React from 'react';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import ContactForm from '../Components/ContactForm';
import { Mail, Phone, MapPin, MessageCircle } from 'lucide-react';
import { BUSINESS_CONTACT } from '../lib/catalog';
import { absoluteUrl } from '../lib/siteConfig';

export const metadata: Metadata = {
    title: 'Contact & Quotations | Magray Textiles',
    description:
        'Request a quote or bulk thaan enquiry from Magray Textiles. Showrooms in Srinagar and Lolab, Kupwara, Jammu & Kashmir.',
    alternates: { canonical: absoluteUrl('/contact') },
    openGraph: {
        title: 'Contact & Quotations | Magray Textiles',
        description:
            'Request single-suit, thaan running roll, or bulk quotations directly from Magray Textiles.',
        url: absoluteUrl('/contact'),
    },
};

export default function ContactPage() {
    return (
        <main className="min-h-screen bg-[#FAF7F2] text-[#1C1917] dark:bg-[#110E0D] dark:text-[#F5EFE6] flex flex-col justify-between transition-colors duration-300">
            <div>
                <Navbar />

                <div className="bg-[#F2ECE1] dark:bg-[#181312] border-b border-[#E6DDD0] dark:border-[#D4AF72]/15 pt-28 sm:pt-32 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-10 text-center transition-colors duration-300">
                    <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#A67C37] dark:text-[#D4AF72]">
                        Private Quotations &amp; Trade Desk
                    </p>
                    <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight mt-2 text-[#1C1917] dark:text-[#F5EFE6]">
                        Contact Magray Textiles
                    </h1>
                    <div className="w-16 h-px bg-[#A67C37] mx-auto mt-4 mb-4" />
                    <p className="text-[#5C534A] dark:text-[#BFB4A6] text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
                        We welcome enquiries from fashion houses, boutiques, retailers, tailors, and private clients seeking quality fabrics and custom cut lengths.
                    </p>
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
                        {/* SHOWROOM & CONTACT INFO */}
                        <div className="lg:col-span-4 space-y-5">
                            <div className="bg-[#5A1424] text-[#FAF7F2] p-6 space-y-3">
                                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#E6C992]">
                                    Direct Messaging
                                </p>
                                <h2 className="font-serif text-2xl font-medium">WhatsApp Concierge</h2>
                                <p className="text-xs text-[#EDE2D4]/85 leading-relaxed">
                                    Speak directly with our Srinagar team for shade previews, GSM guidance, and instant availability checks.
                                </p>
                                <a
                                    href={`https://wa.me/${BUSINESS_CONTACT.phoneRaw}?text=${encodeURIComponent(
                                        'Hello Magray Textiles, I would like to request a fabric quotation.'
                                    )}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 mt-1 px-4 py-2.5 bg-[#D4AF72] hover:bg-[#E2C28E] text-[#110E0D] text-[11px] font-bold uppercase tracking-[0.16em] transition-colors"
                                >
                                    <MessageCircle size={14} />
                                    <span>Open WhatsApp</span>
                                </a>
                            </div>

                            <div className="bg-white dark:bg-[#181312] p-6 border border-[#E6DDD0] dark:border-[#D4AF72]/20 space-y-5">
                                <div className="flex items-start gap-3">
                                    <Phone size={16} className="text-[#A67C37] dark:text-[#D4AF72] shrink-0 mt-0.5" />
                                    <div>
                                        <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#1C1917] dark:text-[#F5EFE6]">
                                            Telephone
                                        </h3>
                                        <p className="text-[11px] text-[#5C534A] dark:text-[#BFB4A6] mt-0.5">
                                            {BUSINESS_CONTACT.hours}
                                        </p>
                                        <a
                                            href={`tel:+${BUSINESS_CONTACT.phoneRaw}`}
                                            className="text-sm font-semibold text-[#5A1424] dark:text-[#D4AF72] mt-1 block hover:underline"
                                        >
                                            {BUSINESS_CONTACT.phoneDisplay}
                                        </a>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3 pt-4 border-t border-[#E6DDD0] dark:border-[#D4AF72]/15">
                                    <Mail size={16} className="text-[#A67C37] dark:text-[#D4AF72] shrink-0 mt-0.5" />
                                    <div>
                                        <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#1C1917] dark:text-[#F5EFE6]">
                                            Email
                                        </h3>
                                        <a
                                            href={`mailto:${BUSINESS_CONTACT.email}`}
                                            className="text-sm font-semibold text-[#5A1424] dark:text-[#D4AF72] mt-1 block break-all hover:underline"
                                        >
                                            {BUSINESS_CONTACT.email}
                                        </a>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3 pt-4 border-t border-[#E6DDD0] dark:border-[#D4AF72]/15">
                                    <MapPin size={16} className="text-[#A67C37] dark:text-[#D4AF72] shrink-0 mt-0.5" />
                                    <div className="space-y-3 text-xs leading-relaxed">
                                        <div>
                                            <h3 className="font-bold uppercase tracking-[0.14em] text-[#1C1917] dark:text-[#F5EFE6]">
                                                Main Showroom — Srinagar
                                            </h3>
                                            <p className="text-[#5C534A] dark:text-[#BFB4A6] mt-0.5">
                                                {BUSINESS_CONTACT.mainAddress}
                                            </p>
                                        </div>
                                        <div>
                                            <h3 className="font-bold uppercase tracking-[0.14em] text-[#1C1917] dark:text-[#F5EFE6]">
                                                Secondary Branch — Lolab
                                            </h3>
                                            <p className="text-[#5C534A] dark:text-[#BFB4A6] mt-0.5">
                                                {BUSINESS_CONTACT.secondaryAddress}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="lg:col-span-8">
                            <ContactForm />
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </main>
    );
}
