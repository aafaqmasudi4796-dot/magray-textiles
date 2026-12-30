'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';

export default function AboutSection() {
    return (
        <section
            id="about"
            className="py-16 sm:py-24 bg-[#F2ECE1] dark:bg-[#181312] border-t border-[#E6DDD0] dark:border-[#D4AF72]/15 relative overflow-hidden transition-colors duration-300"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
                    {/* LEFT: Editorial Photographic Frame */}
                    <div className="lg:col-span-5">
                        <div className="relative">
                            <div className="relative aspect-[4/5] w-full overflow-hidden border border-[#D9CBB6] dark:border-[#D4AF72]/25 bg-[#1C1917]">
                                <Image
                                    src="/images/hero/hero-needlework.webp"
                                    alt="Master Kashmiri weaver in Srinagar crafting fine Pashmina cloth on a traditional wooden handloom in natural daylight"
                                    fill
                                    sizes="(max-width: 1024px) 100vw, 42vw"
                                    className="object-cover object-top"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#110E0D]/75 via-transparent to-transparent" />
                                <div className="absolute bottom-5 left-5 right-5 text-[#FAF7F2]">
                                    <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#E6C992]">
                                        Srinagar • Jammu &amp; Kashmir
                                    </p>
                                    <p className="font-serif text-xl sm:text-2xl italic mt-1">
                                        &ldquo;Fabric is more than material — it is a lasting expression of grace and craft.&rdquo;
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT: Brand Introduction Copy */}
                    <div className="lg:col-span-7 space-y-6">
                        <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#A67C37] dark:text-[#D4AF72]">
                            Maison &amp; Philosophy
                        </p>

                        <h2 className="font-serif text-3xl sm:text-5xl font-medium text-[#1C1917] dark:text-[#F5EFE6] tracking-tight leading-[1.08]">
                            Redefining Style.{' '}
                            <span className="italic text-[#5A1424] dark:text-[#D4AF72]">
                                Celebrating Comfort.
                            </span>
                        </h2>

                        <div className="w-16 h-px bg-[#A67C37]" />

                        <p className="text-base sm:text-lg text-[#1C1917]/90 dark:text-[#F5EFE6]/90 leading-relaxed font-medium">
                            At Magray Textiles, we believe clothing is more than fabric — it is a reflection of individuality, heritage, and enduring comfort.
                        </p>

                        <p className="text-sm sm:text-base text-[#5C534A] dark:text-[#BFB4A6] leading-relaxed">
                            From our showroom in Barbar Shah, Srinagar and secondary branch in Lolab, Kupwara, we curate 18 natural, sheer, tailored, and festive textiles — available in unstitched <strong>Suits</strong>, <strong>Thaan</strong> running rolls, and <strong>All Over</strong> cuts for private patrons, boutiques, and fashion houses.
                        </p>

                        <div className="grid grid-cols-3 gap-4 sm:gap-6 pt-5 border-t border-[#D9CBB6] dark:border-[#D4AF72]/20">
                            <div>
                                <p className="font-serif text-3xl sm:text-4xl font-medium text-[#5A1424] dark:text-[#D4AF72]">
                                    18
                                </p>
                                <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.14em] text-[#5C534A] dark:text-[#BFB4A6] mt-1">
                                    Curated Fabrics
                                </p>
                            </div>
                            <div>
                                <p className="font-serif text-3xl sm:text-4xl font-medium text-[#5A1424] dark:text-[#D4AF72]">
                                    3
                                </p>
                                <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.14em] text-[#5C534A] dark:text-[#BFB4A6] mt-1">
                                    Cut Formats
                                </p>
                            </div>
                            <div>
                                <p className="font-serif text-3xl sm:text-4xl font-medium text-[#5A1424] dark:text-[#D4AF72]">
                                    2
                                </p>
                                <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.14em] text-[#5C534A] dark:text-[#BFB4A6] mt-1">
                                    Kashmir Locations
                                </p>
                            </div>
                        </div>

                        <div className="pt-3 flex flex-wrap items-center gap-3">
                            <Link
                                href="/about"
                                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#5A1424] hover:bg-[#3F0D18] text-[#FAF7F2] dark:bg-[#D4AF72] dark:hover:bg-[#E2C28E] dark:text-[#110E0D] text-xs font-bold uppercase tracking-[0.16em] transition-colors"
                            >
                                <span>Our Heritage Story</span>
                                <ArrowUpRight size={14} />
                            </Link>
                            <Link
                                href="/contact"
                                className="inline-flex items-center gap-2 px-6 py-3.5 border border-[#1C1917] text-[#1C1917] hover:bg-[#1C1917] hover:text-[#FAF7F2] dark:border-[#F5EFE6]/40 dark:text-[#F5EFE6] dark:hover:bg-[#F5EFE6] dark:hover:text-[#110E0D] text-xs font-bold uppercase tracking-[0.16em] transition-colors"
                            >
                                <span>Visit Showrooms</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
