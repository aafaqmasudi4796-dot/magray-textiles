import type { Metadata } from 'next';
import React from 'react';
import Navbar from '../Components/Navbar';
import AboutSection from '../Components/About';
import Footer from '../Components/Footer';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, Award, HeartHandshake, ShieldCheck } from 'lucide-react';
import { absoluteUrl } from '../lib/siteConfig';

export const metadata: Metadata = {
    title: 'About Us | Magray Textiles',
    description:
        'Redefining Style. Celebrating Comfort. Discover Magray Textiles heritage roots in Srinagar and Lolab, Kashmir.',
    alternates: { canonical: absoluteUrl('/about') },
    openGraph: {
        title: 'About Us | Magray Textiles',
        description:
            'Heritage textile craftsmanship and curated natural, sheer, and festive fabrics from Srinagar, Kashmir.',
        url: absoluteUrl('/about'),
    },
};

export default function AboutPage() {
    return (
        <main className="min-h-screen bg-[#FAF7F2] text-[#1C1917] dark:bg-[#110E0D] dark:text-[#F5EFE6] flex flex-col justify-between transition-colors duration-300">
            <div className="relative">
                <Navbar overDarkHero />

                {/* FULL-SCREEN HERITAGE HERO */}
                <section className="relative w-full min-h-[82vh] lg:min-h-[90vh] flex items-center pt-28 sm:pt-36 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-12 overflow-hidden text-[#FAF7F2]">
                    <div className="absolute inset-0 z-0">
                        <Image
                            src="/images/about-hero.webp"
                            alt="Golden sunset over Dal Lake in Srinagar, Kashmir framed by the Zabarwan mountains and a traditional shikara boat"
                            fill
                            priority
                            sizes="100vw"
                            className="object-cover object-center"
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-[#110E0D]/75 via-[#110E0D]/35 to-transparent pointer-events-none" />
                    </div>

                    <div className="max-w-7xl mx-auto w-full relative z-10">
                        <div className="max-w-2xl text-left">
                            <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#E6C992] mb-3">
                                Our Story &amp; Philosophy • Srinagar, Kashmir
                            </p>

                            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight mb-5 text-[#FAF7F2] leading-[1.06]">
                                About Magray Textiles
                            </h1>

                            <p className="text-[#EDE2D4] text-sm sm:text-base leading-relaxed mb-8">
                                Clothing that looks refined, feels effortless, and honours real textile craft. At Magray Textiles, fabric is more than material — it is a timeless expression of elegance, comfort, and Kashmiri heritage.
                            </p>

                            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                                <Link
                                    href="/products"
                                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#D4AF72] hover:bg-[#E2C28E] text-[#110E0D] text-xs font-bold uppercase tracking-[0.16em] transition-colors"
                                >
                                    <span>Explore 18 Fabrics</span>
                                    <ArrowUpRight size={14} />
                                </Link>
                                <Link
                                    href="/contact"
                                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 border border-[#FAF7F2]/40 bg-[#110E0D]/35 hover:bg-[#110E0D]/60 text-[#FAF7F2] text-xs font-bold uppercase tracking-[0.16em] backdrop-blur-sm transition-colors"
                                >
                                    <span>Contact Specialists</span>
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>

                <AboutSection />

                <section className="py-16 sm:py-24 bg-[#FAF7F2] dark:bg-[#110E0D] border-t border-[#E6DDD0] dark:border-[#D4AF72]/15 px-4 sm:px-6 lg:px-10 transition-colors duration-300">
                    <div className="max-w-6xl mx-auto">
                        <div className="text-center max-w-2xl mx-auto mb-12">
                            <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#A67C37] dark:text-[#D4AF72] mb-2">
                                Principles
                            </p>
                            <h3 className="font-serif text-3xl sm:text-4xl font-medium text-[#1C1917] dark:text-[#F5EFE6]">
                                What Sets Us Apart
                            </h3>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
                            {[
                                {
                                    icon: Award,
                                    title: 'Curated Fabric Selection',
                                    desc: 'Every bolt in our 18-fabric archive is chosen for natural comfort, drape integrity, and dependable everyday wear.',
                                },
                                {
                                    icon: ShieldCheck,
                                    title: 'Transparent Specifications',
                                    desc: 'Clear GSM ranges, fibre compositions, textures, and care notes help designers and tailors choose with confidence.',
                                },
                                {
                                    icon: HeartHandshake,
                                    title: 'Direct Personal Service',
                                    desc: 'Every retail suit or bulk thaan enquiry is answered personally by our specialists in Srinagar and Lolab.',
                                },
                            ].map((item) => {
                                const Icon = item.icon;
                                return (
                                    <div
                                        key={item.title}
                                        className="bg-white dark:bg-[#181312] p-7 border border-[#E6DDD0] dark:border-[#D4AF72]/20 transition-colors duration-300"
                                    >
                                        <Icon
                                            className="text-[#5A1424] dark:text-[#D4AF72] mb-4"
                                            size={24}
                                            strokeWidth={1.5}
                                        />
                                        <h4 className="font-serif text-2xl font-medium text-[#1C1917] dark:text-[#F5EFE6] mb-2">
                                            {item.title}
                                        </h4>
                                        <p className="text-xs sm:text-sm text-[#5C534A] dark:text-[#BFB4A6] leading-relaxed">
                                            {item.desc}
                                        </p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </section>
            </div>
            <Footer />
        </main>
    );
}
