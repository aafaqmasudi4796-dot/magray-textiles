'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Mail, Phone, MapPin, MessageCircle } from 'lucide-react';
import { BUSINESS_CONTACT } from '../lib/catalog';

export default function Footer() {
    return (
        <footer className="bg-[#1C1917] text-[#F5EFE6] border-t border-[#3A302B] dark:bg-[#0B0808] dark:border-[#D4AF72]/20 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-16 lg:py-20">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-12">
                    {/* BRAND COLUMN */}
                    <div className="lg:col-span-2 space-y-4">
                        <Link href="/" className="inline-flex items-center gap-3.5 group">
                            <div className="relative w-12 h-12 rounded-full overflow-hidden border border-[#D4AF72]/70 bg-black shrink-0">
                                <Image
                                    src="/images/logo.jpg"
                                    alt="Magray Textiles Logo"
                                    fill
                                    sizes="48px"
                                    className="object-cover object-center"
                                />
                            </div>
                            <div className="flex flex-col">
                                <span className="font-serif text-2xl font-medium tracking-[0.06em] uppercase text-[#FAF7F2] leading-none">
                                    Magray <span className="text-[#D4AF72]">Textiles</span>
                                </span>
                                <span className="text-[9px] font-semibold tracking-[0.22em] text-[#CFC5B8] uppercase mt-1">
                                    Suits • Thaan • All Over
                                </span>
                            </div>
                        </Link>

                        <p className="text-sm text-[#CFC5B8] leading-relaxed max-w-sm">
                            Curated natural, sheer, tailored, and festive textiles from Srinagar, Kashmir. Supplied directly in Suits, Thaan running rolls, and All Over cuts upon quotation.
                        </p>

                        <div className="pt-2">
                            <a
                                href={`https://wa.me/${BUSINESS_CONTACT.phoneRaw}?text=${encodeURIComponent(
                                    'Hello Magray Textiles, I would like to request a fabric quotation.'
                                )}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#D4AF72]/50 text-[#D4AF72] hover:bg-[#D4AF72] hover:text-[#110E0D] text-[11px] font-bold uppercase tracking-[0.16em] transition-colors"
                            >
                                <MessageCircle size={14} />
                                <span>WhatsApp Desk</span>
                            </a>
                        </div>
                    </div>

                    {/* NAVIGATION */}
                    <div>
                        <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D4AF72] mb-4">
                            Navigation
                        </h4>
                        <ul className="space-y-2.5 text-sm text-[#CFC5B8]">
                            <li>
                                <Link href="/" className="hover:text-[#FAF7F2] transition-colors">
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link href="/products" className="hover:text-[#FAF7F2] transition-colors">
                                    18 Fabric Archive
                                </Link>
                            </li>
                            <li>
                                <Link href="/practical-lab" className="hover:text-[#FAF7F2] transition-colors">
                                    Practical Lab
                                </Link>
                            </li>
                            <li>
                                <Link href="/about" className="hover:text-[#FAF7F2] transition-colors">
                                    About Us
                                </Link>
                            </li>
                            <li>
                                <Link href="/contact" className="hover:text-[#FAF7F2] transition-colors">
                                    Request a Quote
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* COLLECTIONS */}
                    <div>
                        <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D4AF72] mb-4">
                            Collections
                        </h4>
                        <ul className="space-y-2 text-xs sm:text-sm text-[#CFC5B8]">
                            <li>
                                <Link href="/products?category=Natural" className="hover:text-[#FAF7F2] transition-colors">
                                    Natural (Cotton, Khadi, Linen)
                                </Link>
                            </li>
                            <li>
                                <Link href="/products?category=Luxury" className="hover:text-[#FAF7F2] transition-colors">
                                    Luxury (Silk, Velvet, Makhmal)
                                </Link>
                            </li>
                            <li>
                                <Link href="/products?category=Sheer" className="hover:text-[#FAF7F2] transition-colors">
                                    Sheer (Chiffon, Organza)
                                </Link>
                            </li>
                            <li>
                                <Link href="/products?category=Everyday" className="hover:text-[#FAF7F2] transition-colors">
                                    Everyday (Check, Crepe, Denim)
                                </Link>
                            </li>
                            <li>
                                <Link href="/#bulk-enquiry" className="hover:text-[#D4AF72] transition-colors">
                                    Bulk Thaan Enquiries
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* SHOWROOMS & CONTACT */}
                    <div>
                        <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D4AF72] mb-4">
                            Showrooms
                        </h4>
                        <ul className="space-y-3 text-xs sm:text-sm text-[#CFC5B8]">
                            <li className="flex items-start gap-2.5">
                                <MapPin size={15} className="text-[#D4AF72] shrink-0 mt-0.5" />
                                <div className="leading-snug">
                                    <span className="block text-[10px] uppercase tracking-[0.14em] text-[#E6C992] font-semibold">
                                        Main — Srinagar
                                    </span>
                                    <span>{BUSINESS_CONTACT.mainAddress}</span>
                                </div>
                            </li>
                            <li className="flex items-start gap-2.5">
                                <MapPin size={15} className="text-[#D4AF72] shrink-0 mt-0.5" />
                                <div className="leading-snug">
                                    <span className="block text-[10px] uppercase tracking-[0.14em] text-[#E6C992] font-semibold">
                                        Branch — Lolab
                                    </span>
                                    <span>{BUSINESS_CONTACT.secondaryAddress}</span>
                                </div>
                            </li>
                            <li className="flex items-center gap-2.5">
                                <Phone size={14} className="text-[#D4AF72] shrink-0" />
                                <a href={`tel:+${BUSINESS_CONTACT.phoneRaw}`} className="hover:text-white transition-colors">
                                    {BUSINESS_CONTACT.phoneDisplay}
                                </a>
                            </li>
                            <li className="flex items-center gap-2.5">
                                <Mail size={14} className="text-[#D4AF72] shrink-0" />
                                <a href={`mailto:${BUSINESS_CONTACT.email}`} className="hover:text-white transition-colors break-all">
                                    {BUSINESS_CONTACT.email}
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            <div className="border-t border-white/10 bg-[#120F0E]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-5 pb-20 sm:pb-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#9C9082] text-center sm:text-left">
                    <p>© 2026 Magray Textiles. All rights reserved.</p>
                    <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5">
                        <Link href="/about" className="hover:text-[#FAF7F2] transition-colors">
                            Our Heritage
                        </Link>
                        <span>•</span>
                        <Link href="/products" className="hover:text-[#FAF7F2] transition-colors">
                            Catalogue
                        </Link>
                        <span>•</span>
                        <Link href="/contact" className="hover:text-[#FAF7F2] transition-colors">
                            Bespoke Quotations
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
