'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
    ArrowLeft,
    ArrowUpRight,
    MessageCircle,
    Scissors,
    Sparkles,
    Layers,
    Package,
} from 'lucide-react';
import { BUSINESS_CONTACT, type ProductFabric } from '../lib/catalog';
import EnquiryForm from './EnquiryForm';
import QuoteDrawer from './QuoteDrawer';

interface ProductDetailClientProps {
    fabric: ProductFabric;
    related: ProductFabric[];
}

export default function ProductDetailClient({ fabric, related }: ProductDetailClientProps) {
    const gallery =
        fabric.gallery && fabric.gallery.length > 0
            ? fabric.gallery
            : [{ src: fabric.image, alt: fabric.alt, caption: `${fabric.name} macro view` }];

    const [activeImgIdx, setActiveImgIdx] = useState(0);
    const [drawerOpen, setDrawerOpen] = useState(false);
    const [drawerType, setDrawerType] = useState<'Single Order Quote' | 'Bulk / Wholesale Enquiry'>(
        'Single Order Quote'
    );

    const activeMedia = gallery[activeImgIdx] ?? gallery[0];

    const whatsappUrl = `https://wa.me/${BUSINESS_CONTACT.phoneRaw}?text=${encodeURIComponent(
        `Hello Magray Textiles, I would like a quotation for ${fabric.name} (${fabric.cuts}, typical GSM: ${fabric.typicalGsm}). Please share available colours and rates.`
    )}`;

    const openQuote = (type: 'Single Order Quote' | 'Bulk / Wholesale Enquiry') => {
        setDrawerType(type);
        setDrawerOpen(true);
    };

    const specs = [
        { label: 'Category', value: `${fabric.category} Collection` },
        { label: 'Composition', value: fabric.composition },
        { label: 'Typical Weight (GSM)', value: fabric.typicalGsm },
        { label: 'Surface Texture', value: fabric.texture },
        { label: 'Key Properties', value: fabric.properties },
        { label: 'Available Cuts', value: fabric.cuts },
        { label: 'Recommended Uses', value: fabric.uses },
        { label: 'Care Instructions', value: fabric.care },
    ];

    return (
        <div className="bg-[#FAF7F2] dark:bg-[#110E0D] text-[#1C1917] dark:text-[#F5EFE6] transition-colors duration-300">
            {/* Breadcrumb Bar */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-28 sm:pt-32 pb-6">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E6DDD0] dark:border-[#D4AF72]/15 pb-4 text-xs">
                    <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[#5C534A] dark:text-[#BFB4A6]">
                        <Link href="/" className="hover:text-[#5A1424] dark:hover:text-[#D4AF72] transition-colors">
                            Home
                        </Link>
                        <span>/</span>
                        <Link href="/products" className="hover:text-[#5A1424] dark:hover:text-[#D4AF72] transition-colors">
                            Collection
                        </Link>
                        <span>/</span>
                        <span className="font-semibold text-[#1C1917] dark:text-[#F5EFE6]">
                            {fabric.name}
                        </span>
                    </nav>

                    <Link
                        href="/products"
                        className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#5A1424] dark:text-[#D4AF72] hover:underline"
                    >
                        <ArrowLeft size={13} />
                        <span>All 18 Fabrics</span>
                    </Link>
                </div>
            </div>

            {/* Product Hero Split */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pb-16 sm:pb-24">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                    {/* Image Gallery */}
                    <div className="lg:col-span-6 space-y-3">
                        <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#D9CBB6] dark:border-[#D4AF72]/20 bg-[#1C1917]">
                            <Image
                                src={activeMedia.src}
                                alt={activeMedia.alt}
                                fill
                                priority
                                sizes="(max-width: 1024px) 100vw, 50vw"
                                className="object-cover"
                            />
                            <span className="absolute bottom-3 left-3 bg-[#110E0D]/75 backdrop-blur-sm text-[#FAF7F2] px-3 py-1 text-[11px] tracking-wide">
                                {activeMedia.caption}
                            </span>
                        </div>

                        {gallery.length > 1 && (
                            <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                                {gallery.map((item, idx) => (
                                    <button
                                        key={item.src}
                                        type="button"
                                        onClick={() => setActiveImgIdx(idx)}
                                        className={`relative aspect-[3/2] overflow-hidden border-2 transition-all cursor-pointer ${
                                            idx === activeImgIdx
                                                ? 'border-[#5A1424] dark:border-[#D4AF72]'
                                                : 'border-[#E6DDD0] dark:border-[#D4AF72]/15 opacity-75 hover:opacity-100'
                                        }`}
                                        aria-label={`View image ${idx + 1}: ${item.caption}`}
                                    >
                                        <Image
                                            src={item.src}
                                            alt={item.alt}
                                            fill
                                            sizes="160px"
                                            className="object-cover"
                                        />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Product Editorial Info & Quotation CTAs */}
                    <div className="lg:col-span-6 space-y-6">
                        <div>
                            <div className="flex flex-wrap items-center gap-2.5 mb-3">
                                <span className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#A67C37] dark:text-[#D4AF72]">
                                    {fabric.category} Fabric
                                </span>
                                <span className="text-[#D9CBB6] dark:text-[#D4AF72]/30">•</span>
                                <span className="text-[11px] font-medium text-[#5C534A] dark:text-[#BFB4A6]">
                                    {fabric.tag}
                                </span>
                            </div>

                            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-[#1C1917] dark:text-[#F5EFE6] leading-[1.05]">
                                {fabric.name}
                            </h1>

                            <p className="mt-4 text-sm sm:text-base text-[#5C534A] dark:text-[#CFC5B8] leading-relaxed">
                                {fabric.description}
                            </p>
                        </div>

                        {/* Available Cuts Pills */}
                        <div className="flex flex-wrap gap-2">
                            {['Suits', 'Thaan Rolls', 'All Over Cuts'].map((cut) => (
                                <span
                                    key={cut}
                                    className="inline-flex items-center gap-1.5 border border-[#D9CBB6] dark:border-[#D4AF72]/25 bg-[#F2ECE1] dark:bg-[#181312] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#1C1917] dark:text-[#F5EFE6]"
                                >
                                    <Scissors size={12} className="text-[#A67C37] dark:text-[#D4AF72]" />
                                    {cut}
                                </span>
                            ))}
                        </div>

                        {/* Price Policy Note */}
                        <div className="p-4 border-l-2 border-[#A67C37] bg-[#F2ECE1]/70 dark:bg-[#181312] text-xs text-[#5C534A] dark:text-[#BFB4A6] leading-relaxed">
                            <span className="font-bold text-[#1C1917] dark:text-[#F5EFE6]">
                                Pricing Upon Quotation:{' '}
                            </span>
                            We do not display fixed online prices. Contact our Srinagar specialists for live availability, shade options, and cut or bulk roll quotations.
                        </div>

                        {/* Action CTAs */}
                        <div className="flex flex-col sm:flex-row flex-wrap gap-3 pt-1">
                            <button
                                type="button"
                                onClick={() => openQuote('Single Order Quote')}
                                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#5A1424] hover:bg-[#3F0D18] text-[#FAF7F2] dark:bg-[#D4AF72] dark:hover:bg-[#E2C28E] dark:text-[#110E0D] text-xs font-bold uppercase tracking-[0.18em] transition-colors cursor-pointer touch-manipulation"
                            >
                                <Sparkles size={14} />
                                <span>Request a Quote</span>
                            </button>

                            <button
                                type="button"
                                onClick={() => openQuote('Bulk / Wholesale Enquiry')}
                                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-[#1C1917] text-[#1C1917] hover:bg-[#1C1917] hover:text-[#FAF7F2] dark:border-[#F5EFE6]/40 dark:text-[#F5EFE6] dark:hover:bg-[#F5EFE6] dark:hover:text-[#110E0D] text-xs font-bold uppercase tracking-[0.16em] transition-colors cursor-pointer touch-manipulation"
                            >
                                <Package size={14} />
                                <span>Bulk Order Enquiry</span>
                            </button>

                            <a
                                href={whatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 border border-[#25D366]/60 bg-[#25D366]/10 hover:bg-[#25D366] text-[#1C1917] dark:text-[#F5EFE6] hover:text-[#110E0D] text-xs font-bold uppercase tracking-[0.15em] transition-colors touch-manipulation"
                            >
                                <MessageCircle size={15} />
                                <span>WhatsApp</span>
                            </a>
                        </div>

                        {/* Specification Ledger */}
                        <div className="pt-6 border-t border-[#E6DDD0] dark:border-[#D4AF72]/15">
                            <h2 className="font-serif text-2xl font-medium text-[#1C1917] dark:text-[#F5EFE6] mb-4 flex items-center gap-2">
                                <Layers size={18} className="text-[#A67C37] dark:text-[#D4AF72]" strokeWidth={1.5} />
                                Verified Fabric Specifications
                            </h2>
                            <dl className="divide-y divide-[#E6DDD0] dark:divide-[#D4AF72]/15 border-t border-b border-[#E6DDD0] dark:border-[#D4AF72]/15">
                                {specs.map((row) => (
                                    <div
                                        key={row.label}
                                        className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 py-3 text-xs sm:text-sm"
                                    >
                                        <dt className="sm:col-span-4 font-semibold uppercase tracking-[0.1em] text-[11px] text-[#5C534A] dark:text-[#BFB4A6] self-center">
                                            {row.label}
                                        </dt>
                                        <dd className="sm:col-span-8 text-[#1C1917] dark:text-[#F5EFE6] font-medium">
                                            {row.value}
                                        </dd>
                                    </div>
                                ))}
                            </dl>
                            {fabric.note && (
                                <p className="mt-3 text-xs italic text-[#5C534A] dark:text-[#BFB4A6]">
                                    Note: {fabric.note}
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {/* Direct Enquiry Form Section */}
            <section className="py-16 sm:py-20 bg-[#F2ECE1] dark:bg-[#181312] border-t border-[#E6DDD0] dark:border-[#D4AF72]/15 transition-colors duration-300">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-10">
                    <EnquiryForm
                        defaultProduct={fabric.name}
                        defaultEnquiryType="Single Order Quote"
                        heading={`Enquire About ${fabric.name}`}
                        subheading="Ask for current shade cards, exact cut lengths, sample availability, or wholesale thaan roll quotations."
                    />
                </div>
            </section>

            {/* Related Fabrics */}
            <section className="py-16 sm:py-24 bg-[#FAF7F2] dark:bg-[#110E0D] border-t border-[#E6DDD0] dark:border-[#D4AF72]/15 transition-colors duration-300">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                        <div>
                            <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#A67C37] dark:text-[#D4AF72] mb-2">
                                Explore Further
                            </p>
                            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1C1917] dark:text-[#F5EFE6]">
                                Related Fabrics
                            </h2>
                        </div>
                        <Link
                            href="/products"
                            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#5A1424] dark:text-[#D4AF72] hover:underline"
                        >
                            <span>Browse All 18</span>
                            <ArrowUpRight size={14} />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                        {related.map((item) => (
                            <Link
                                key={item.id}
                                href={`/products/${item.id}`}
                                className="group border border-[#E6DDD0] dark:border-[#D4AF72]/15 bg-white dark:bg-[#181312] overflow-hidden hover:border-[#A67C37] dark:hover:border-[#D4AF72]/60 transition-all"
                            >
                                <div className="relative aspect-[3/2] overflow-hidden bg-[#1C1917]">
                                    <Image
                                        src={item.image}
                                        alt={item.alt}
                                        fill
                                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                </div>
                                <div className="p-4">
                                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#A67C37] dark:text-[#D4AF72]">
                                        {item.category} • {item.typicalGsm} GSM
                                    </p>
                                    <h3 className="font-serif text-xl font-medium text-[#1C1917] dark:text-[#F5EFE6] mt-1 group-hover:text-[#5A1424] dark:group-hover:text-[#D4AF72] transition-colors">
                                        {item.name}
                                    </h3>
                                    <p className="text-[11px] text-[#5C534A] dark:text-[#BFB4A6] mt-1 line-clamp-1">
                                        {item.tag}
                                    </p>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            <QuoteDrawer
                isOpen={drawerOpen}
                onClose={() => setDrawerOpen(false)}
                productName={fabric.name}
                enquiryType={drawerType}
            />
        </div>
    );
}
