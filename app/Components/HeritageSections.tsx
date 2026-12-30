import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
    ArrowUpRight,
    Compass,
    Layers,
    ShieldCheck,
    Sparkles,
    Scissors,
    Building2,
    Package,
    MessageCircle,
    MapPin,
    Phone,
    Mail,
} from 'lucide-react';
import { CURATED_COLLECTIONS, BUSINESS_CONTACT } from '../lib/catalog';
import EnquiryForm from './EnquiryForm';

export function FeaturedCollections() {
    return (
        <section className="py-16 sm:py-24 bg-[#FAF7F2] dark:bg-[#110E0D] border-t border-[#E6DDD0] dark:border-[#D4AF72]/15 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                    <div className="max-w-2xl">
                        <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#A67C37] dark:text-[#D4AF72] mb-2.5">
                            Curated Chapters
                        </p>
                        <h2 className="font-serif text-3xl sm:text-5xl font-medium tracking-tight text-[#1C1917] dark:text-[#F5EFE6] leading-[1.08]">
                            Featured Fabric Collections
                        </h2>
                    </div>
                    <Link
                        href="/products"
                        className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#5A1424] dark:text-[#D4AF72] border-b border-[#5A1424]/40 dark:border-[#D4AF72]/40 pb-1 hover:border-[#5A1424] dark:hover:border-[#D4AF72] transition-colors self-start md:self-auto"
                    >
                        <span>View Full Archive (18)</span>
                        <ArrowUpRight size={14} />
                    </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
                    {CURATED_COLLECTIONS.map((col, idx) => (
                        <Link
                            key={col.id}
                            href={`/products?category=${col.category}`}
                            className="group flex flex-col border border-[#E6DDD0] dark:border-[#D4AF72]/15 bg-white dark:bg-[#181312] overflow-hidden hover:border-[#A67C37] dark:hover:border-[#D4AF72]/60 transition-all duration-300"
                        >
                            <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#1C1917]">
                                <Image
                                    src={col.image}
                                    alt={col.alt}
                                    fill
                                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#110E0D]/80 via-[#110E0D]/15 to-transparent" />
                                <span className="absolute top-4 left-4 text-[10px] font-mono tracking-[0.2em] text-[#F5EFE6]/90 bg-[#110E0D]/55 px-2.5 py-1 backdrop-blur-sm">
                                    0{idx + 1}
                                </span>
                                <div className="absolute bottom-4 left-4 right-4 text-[#FAF7F2]">
                                    <h3 className="font-serif text-2xl font-medium leading-tight">
                                        {col.title}
                                    </h3>
                                    <p className="text-[11px] text-[#E6D5B8] mt-1 tracking-wide">
                                        {col.subtitle}
                                    </p>
                                </div>
                            </div>
                            <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                                <p className="text-xs text-[#5C534A] dark:text-[#BFB4A6] leading-relaxed">
                                    {col.description}
                                </p>
                                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#5A1424] dark:text-[#D4AF72] group-hover:translate-x-1 transition-transform">
                                    <span>Explore Collection</span>
                                    <ArrowUpRight size={13} />
                                </span>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}

export function WhyChooseUs() {
    const pillars = [
        {
            number: 'I',
            title: 'Rooted in Srinagar',
            icon: Compass,
            text: 'Operating directly from Barbar Shah in Srinagar with a secondary branch in Lolab, Kupwara — bringing authentic Kashmiri sourcing straight to you.',
        },
        {
            number: 'II',
            title: '18 Curated Weaves',
            icon: Layers,
            text: 'From breathable Cotton, Linen, and Khadi to bridal Silk, Velvet, Makhmal, Organza, Crepe, Check, and Indigo Denim — selected for hand feel and longevity.',
        },
        {
            number: 'III',
            title: 'Suits, Thaan & All Over',
            icon: Scissors,
            text: 'Flexible cutting formats for individual garments, tailored 3-piece ensembles, boutique sampling, and full wholesale thaan running meterage.',
        },
        {
            number: 'IV',
            title: 'Direct Specialist Quotations',
            icon: ShieldCheck,
            text: 'No generic automated pricing. Every order receives personal consultation on GSM, colour matching, cut format, and availability from our team.',
        },
    ];

    return (
        <section className="py-16 sm:py-24 bg-[#F2ECE1] dark:bg-[#181312] border-t border-[#E6DDD0] dark:border-[#D4AF72]/15 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
                <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
                    <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#A67C37] dark:text-[#D4AF72] mb-2.5">
                        The Magray Standard
                    </p>
                    <h2 className="font-serif text-3xl sm:text-5xl font-medium text-[#1C1917] dark:text-[#F5EFE6] tracking-tight">
                        Why Choose Magray Textiles
                    </h2>
                    <div className="w-16 h-px bg-[#A67C37] mx-auto mt-5" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#D9CBB6] dark:border-[#D4AF72]/20">
                    {pillars.map((p) => {
                        const Icon = p.icon;
                        return (
                            <div
                                key={p.title}
                                className="p-7 sm:p-8 border-r border-b border-[#D9CBB6] dark:border-[#D4AF72]/20 bg-[#FAF7F2]/60 dark:bg-[#14100F]/60 flex flex-col justify-between gap-6"
                            >
                                <div className="flex items-center justify-between">
                                    <span className="font-serif text-xl italic text-[#A67C37] dark:text-[#D4AF72]">
                                        {p.number}
                                    </span>
                                    <Icon size={20} className="text-[#5A1424] dark:text-[#D4AF72]" strokeWidth={1.5} />
                                </div>
                                <div>
                                    <h3 className="font-serif text-2xl font-medium text-[#1C1917] dark:text-[#F5EFE6] mb-2.5">
                                        {p.title}
                                    </h3>
                                    <p className="text-xs sm:text-sm text-[#5C534A] dark:text-[#BFB4A6] leading-relaxed">
                                        {p.text}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

export function QualityManufacturing() {
    const stages = [
        {
            step: '01',
            title: 'Fibre & Weave Selection',
            image: '/images/hero/hero-thaan.webp',
            alt: 'Sunlit amber silk warp threads mounted on a traditional wooden handloom',
            description:
                'Every bolt begins with honest fibre character — evaluating natural cotton, flax linen, handspun khadi, mulberry silk, wool, and cut-pile velvets for breathability, drape, and surface finish.',
        },
        {
            step: '02',
            title: 'Craftsmanship & Surface Detail',
            image: '/images/wholesale-thaan.webp',
            alt: 'Master artisan hand-embroidering fine gold zari motifs onto dark silk',
            description:
                'Traditional Kashmiri embroidery sensibilities guide our collection — from smooth Sozni-ready twill and chain-stitch wool bases to rich Makhmal suited for bridal tilla handwork.',
        },
        {
            step: '03',
            title: 'Inspection & Custom Cutting',
            image: '/images/lab/kashmiri-sozni.webp',
            alt: 'Macro view of intricate Kashmiri floral Sozni embroidery stitching',
            description:
                'Orders are checked for weave uniformity, texture consistency, and clean cut lengths — prepared carefully whether you order a single unstitched suit or multiple thaan rolls.',
        },
    ];

    return (
        <section className="py-16 sm:py-24 bg-[#1C1917] text-[#FAF7F2] dark:bg-[#0D0A0A] border-t border-[#3A302B] relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-16">
                    <div className="max-w-2xl">
                        <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#D4AF72] mb-2.5">
                            Heritage &amp; Process
                        </p>
                        <h2 className="font-serif text-3xl sm:text-5xl font-medium tracking-tight leading-[1.08]">
                            Textile Quality &amp; Craftsmanship
                        </h2>
                    </div>
                    <Link
                        href="/practical-lab"
                        className="inline-flex items-center gap-2 px-5 py-3 border border-[#D4AF72]/50 text-[#D4AF72] hover:bg-[#D4AF72] hover:text-[#110E0D] text-[11px] font-bold uppercase tracking-[0.18em] transition-colors self-start lg:self-auto"
                    >
                        <Sparkles size={14} />
                        <span>Explore Practical Lab</span>
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
                    {stages.map((st) => (
                        <article key={st.step} className="group flex flex-col">
                            <div className="relative aspect-[4/3] w-full overflow-hidden border border-white/10 bg-[#110E0D] mb-5">
                                <Image
                                    src={st.image}
                                    alt={st.alt}
                                    fill
                                    sizes="(max-width: 768px) 100vw, 33vw"
                                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                            </div>
                            <div className="flex items-baseline gap-3 mb-2">
                                <span className="font-serif text-2xl italic text-[#D4AF72]">
                                    {st.step}
                                </span>
                                <h3 className="font-serif text-2xl font-medium text-[#FAF7F2]">
                                    {st.title}
                                </h3>
                            </div>
                            <p className="text-xs sm:text-sm text-[#CFC5B8] leading-relaxed">
                                {st.description}
                            </p>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}

export function BusinessCapabilities() {
    const capabilities = [
        {
            icon: Building2,
            title: 'Fashion Houses & Labels',
            desc: 'Coordinated fabric sourcing across natural, sheer, and festive categories for seasonal collections.',
        },
        {
            icon: Package,
            title: 'Wholesale Thaan Supply',
            desc: 'Running meter rolls and unstitched bundles tailored for retailers, regional stockists, and distributors.',
        },
        {
            icon: Sparkles,
            title: 'Bridal & Bespoke Ateliers',
            desc: 'Velvet, Makhmal, Silk, Lace, and Organza cuts paired with direct specialist consultation.',
        },
        {
            icon: MessageCircle,
            title: 'Direct Sample Support',
            desc: 'Request fabric previews, GSM guidance, and live photo checks over WhatsApp before confirming volume.',
        },
    ];

    return (
        <section className="py-16 sm:py-24 bg-[#FAF7F2] dark:bg-[#110E0D] border-t border-[#E6DDD0] dark:border-[#D4AF72]/15 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
                    <div className="lg:col-span-5 lg:sticky lg:top-32 space-y-4">
                        <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#A67C37] dark:text-[#D4AF72]">
                            Trade &amp; Partnership
                        </p>
                        <h2 className="font-serif text-3xl sm:text-5xl font-medium text-[#1C1917] dark:text-[#F5EFE6] leading-[1.08]">
                            Business Capabilities Built for Scale
                        </h2>
                        <p className="text-sm text-[#5C534A] dark:text-[#BFB4A6] leading-relaxed">
                            Whether you are tailoring a single heirloom ensemble or stocking a multi-city boutique, Magray Textiles supports orders with clear specifications, honest fibre descriptions, and attentive Srinagar coordination.
                        </p>
                        <div className="pt-2">
                            <a
                                href="#bulk-enquiry"
                                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#5A1424] hover:bg-[#3F0D18] text-[#FAF7F2] dark:bg-[#D4AF72] dark:hover:bg-[#E2C28E] dark:text-[#110E0D] text-xs font-bold uppercase tracking-[0.18em] transition-colors"
                            >
                                <span>Request Trade Quote</span>
                                <ArrowUpRight size={14} />
                            </a>
                        </div>
                    </div>

                    <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
                        {capabilities.map((cap) => {
                            const Icon = cap.icon;
                            return (
                                <div
                                    key={cap.title}
                                    className="p-6 sm:p-7 border border-[#E6DDD0] dark:border-[#D4AF72]/20 bg-white dark:bg-[#181312] space-y-4 transition-colors duration-300"
                                >
                                    <div className="w-11 h-11 border border-[#D9CBB6] dark:border-[#D4AF72]/30 flex items-center justify-center text-[#5A1424] dark:text-[#D4AF72]">
                                        <Icon size={20} strokeWidth={1.5} />
                                    </div>
                                    <h3 className="font-serif text-2xl font-medium text-[#1C1917] dark:text-[#F5EFE6]">
                                        {cap.title}
                                    </h3>
                                    <p className="text-xs sm:text-sm text-[#5C534A] dark:text-[#BFB4A6] leading-relaxed">
                                        {cap.desc}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}

export function BulkEnquirySection() {
    return (
        <section
            id="bulk-enquiry"
            className="py-16 sm:py-24 bg-[#5A1424] dark:bg-[#230B11] border-t border-[#7A1F35]/40 transition-colors duration-300"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                    <div className="lg:col-span-5 text-[#FAF7F2] space-y-6">
                        <div>
                            <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#E6C992] mb-2.5">
                                Bulk &amp; Wholesale Desk
                            </p>
                            <h2 className="font-serif text-3xl sm:text-5xl font-medium leading-[1.08]">
                                Request a Private Quotation
                            </h2>
                        </div>
                        <p className="text-sm text-[#EDE2D4]/90 leading-relaxed">
                            Share your required fabric, cut format (Suits, Thaan, or All Over), and approximate meterage. Our specialists respond directly via WhatsApp or email with current availability and tailored quotations.
                        </p>

                        <div className="space-y-4 pt-4 border-t border-[#FAF7F2]/15 text-xs sm:text-sm text-[#EDE2D4]">
                            <div className="flex items-start gap-3">
                                <MapPin size={16} className="text-[#E6C992] shrink-0 mt-1" />
                                <div>
                                    <p className="font-semibold text-[#FAF7F2]">Main Showroom — Srinagar</p>
                                    <p className="text-[#E6D5C3]/85 mt-0.5">{BUSINESS_CONTACT.mainAddress}</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <MapPin size={16} className="text-[#E6C992] shrink-0 mt-1" />
                                <div>
                                    <p className="font-semibold text-[#FAF7F2]">Secondary Branch — Lolab, Kupwara</p>
                                    <p className="text-[#E6D5C3]/85 mt-0.5">{BUSINESS_CONTACT.secondaryAddress}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <Phone size={15} className="text-[#E6C992] shrink-0" />
                                <a href={`tel:+${BUSINESS_CONTACT.phoneRaw}`} className="hover:text-white underline-offset-4 hover:underline">
                                    {BUSINESS_CONTACT.phoneDisplay}
                                </a>
                            </div>
                            <div className="flex items-center gap-3">
                                <Mail size={15} className="text-[#E6C992] shrink-0" />
                                <a href={`mailto:${BUSINESS_CONTACT.email}`} className="hover:text-white underline-offset-4 hover:underline break-all">
                                    {BUSINESS_CONTACT.email}
                                </a>
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-7">
                        <EnquiryForm
                            defaultProduct="Multiple Fabrics / Mixed Order"
                            defaultEnquiryType="Bulk / Wholesale Enquiry"
                            heading="Submit Bulk or Trade Enquiry"
                            subheading="All fields are validated locally and handed straight to WhatsApp or your email app — zero fake submissions."
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
