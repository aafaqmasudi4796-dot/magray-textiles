'use client';

import React, { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
    Sparkles,
    ArrowUpRight,
    MessageCircle,
    Search,
    Tag,
    ChevronDown,
} from 'lucide-react';
import {
    allFabrics,
    FABRIC_CATEGORIES,
    BUSINESS_CONTACT,
    type ProductFabric,
    type FabricCategory,
} from '../lib/catalog';
import QuoteDrawer from './QuoteDrawer';

export { allFabrics, type ProductFabric };

const VALID_CATEGORIES = new Set<string>(['ALL', 'Natural', 'Luxury', 'Sheer', 'Everyday']);

export default function ProductsSection({
    compactHeading = false,
}: {
    compactHeading?: boolean;
}) {
    const [selectedCategory, setSelectedCategory] = useState<'ALL' | FabricCategory>('ALL');
    const [searchQuery, setSearchQuery] = useState<string>('');
    const [expandedSpecs, setExpandedSpecs] = useState<Record<string, boolean>>({});
    const [quoteProduct, setQuoteProduct] = useState<string | null>(null);

    // Support /products?category=Luxury links cleanly without blocking Next.js 16 static prerender
    useEffect(() => {
        if (typeof window === 'undefined') return;
        const cat = new URLSearchParams(window.location.search).get('category');
        if (cat && VALID_CATEGORIES.has(cat)) {
            const timer = window.setTimeout(() => {
                setSelectedCategory(cat as 'ALL' | FabricCategory);
            }, 0);
            return () => window.clearTimeout(timer);
        }
    }, []);

    const toggleSpecs = (id: string) => {
        setExpandedSpecs((prev) => ({ ...prev, [id]: !prev[id] }));
    };

    const filteredFabrics = useMemo(() => {
        const q = searchQuery.toLowerCase().trim();
        return allFabrics.filter((fabric) => {
            const matchesCat =
                selectedCategory === 'ALL' || fabric.category === selectedCategory;
            const matchesSearch =
                !q ||
                fabric.name.toLowerCase().includes(q) ||
                fabric.description.toLowerCase().includes(q) ||
                fabric.tag.toLowerCase().includes(q) ||
                fabric.uses.toLowerCase().includes(q) ||
                fabric.composition.toLowerCase().includes(q);
            return matchesCat && matchesSearch;
        });
    }, [selectedCategory, searchQuery]);

    return (
        <section
            id="products"
            className="py-16 sm:py-24 bg-[#FAF7F2] dark:bg-[#110E0D] border-t border-[#E6DDD0] dark:border-[#D4AF72]/15 transition-colors duration-300"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
                {/* SECTION HEADER */}
                {!compactHeading && (
                    <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
                        <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#A67C37] dark:text-[#D4AF72] mb-2.5">
                            Complete Fabric Archive
                        </p>
                        <h2 className="font-serif text-3xl sm:text-5xl font-medium text-[#1C1917] dark:text-[#F5EFE6] tracking-tight">
                            Our 18 Signature Textiles
                        </h2>
                        <div className="w-16 h-px bg-[#A67C37] mx-auto mt-4 mb-4" />
                        <p className="text-xs sm:text-sm text-[#5C534A] dark:text-[#BFB4A6] leading-relaxed max-w-2xl mx-auto">
                            Explore verified specifications, GSM, composition, and care instructions for all 18 fabrics. No online prices are displayed — click any textile for full details or request a tailored quotation.
                        </p>
                    </div>
                )}

                {/* FILTER TABS & SEARCH BAR */}
                <div className="mb-8 sm:mb-12 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 border-b border-[#E6DDD0] dark:border-[#D4AF72]/15 pb-5">
                    <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar w-full md:w-auto pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap">
                        {FABRIC_CATEGORIES.map((tab) => {
                            const isActive = selectedCategory === tab.value;
                            return (
                                <button
                                    key={tab.value}
                                    type="button"
                                    onClick={() => setSelectedCategory(tab.value)}
                                    className={`px-3.5 sm:px-4 py-2 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.12em] transition-all duration-200 flex items-center gap-1.5 shrink-0 cursor-pointer border ${
                                        isActive
                                            ? 'bg-[#5A1424] text-[#FAF7F2] border-[#5A1424] dark:bg-[#D4AF72] dark:text-[#110E0D] dark:border-[#D4AF72]'
                                            : 'bg-transparent text-[#5C534A] border-[#D9CBB6] hover:border-[#A67C37] hover:text-[#1C1917] dark:text-[#BFB4A6] dark:border-[#D4AF72]/20 dark:hover:border-[#D4AF72]/60 dark:hover:text-[#F5EFE6]'
                                    }`}
                                >
                                    <span>{tab.label}</span>
                                    <span
                                        className={`text-[10px] font-mono ${
                                            isActive
                                                ? 'text-[#E6C992] dark:text-[#110E0D]/80'
                                                : 'text-[#8A7E70] dark:text-[#BFB4A6]/70'
                                        }`}
                                    >
                                        ({tab.count})
                                    </span>
                                </button>
                            );
                        })}
                    </div>

                    <div className="relative w-full md:w-80">
                        <Search
                            size={15}
                            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8A7E70]"
                        />
                        <input
                            type="text"
                            placeholder="Search fabric, GSM, composition, or use..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-10 pr-4 py-2.5 border border-[#D9CBB6] bg-white text-base sm:text-xs text-[#1C1917] placeholder-[#8A7E70] dark:border-[#D4AF72]/25 dark:bg-[#181312] dark:text-[#F5EFE6] dark:placeholder-[#7C7165] focus:outline-none focus:border-[#A67C37] dark:focus:border-[#D4AF72] transition-colors"
                        />
                    </div>
                </div>

                {/* PRODUCT GRID */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                    {filteredFabrics.map((fabric) => {
                        const isExpanded = !!expandedSpecs[fabric.id];
                        const whatsappUrl = `https://wa.me/${BUSINESS_CONTACT.phoneRaw}?text=${encodeURIComponent(
                            `Hello Magray Textiles, I am interested in inquiring about ${fabric.name} fabric (${fabric.cuts}).`
                        )}`;

                        return (
                            <article
                                key={fabric.id}
                                id={fabric.id}
                                className="group bg-white dark:bg-[#181312] border border-[#E6DDD0] dark:border-[#D4AF72]/15 hover:border-[#A67C37] dark:hover:border-[#D4AF72]/60 transition-all duration-300 flex flex-col justify-between overflow-hidden"
                            >
                                {/* IMAGE LINKING TO DETAIL PAGE */}
                                <Link
                                    href={`/products/${fabric.id}`}
                                    className="block relative h-56 sm:h-64 w-full overflow-hidden bg-[#1C1917]"
                                >
                                    <Image
                                        src={fabric.image}
                                        alt={fabric.alt}
                                        fill
                                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                        className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                                    />
                                    <div
                                        className={`absolute inset-0 bg-gradient-to-t ${fabric.gradient} opacity-45`}
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#110E0D]/85 via-transparent to-transparent" />

                                    <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                                        <span
                                            className={`text-[10px] font-bold uppercase tracking-[0.12em] px-2.5 py-1 border backdrop-blur-sm ${fabric.badgeColor}`}
                                        >
                                            {fabric.category}
                                        </span>
                                        <span className="text-[10px] font-mono px-2 py-0.5 bg-[#110E0D]/70 text-[#E6C992] border border-[#D4AF72]/35 backdrop-blur-sm">
                                            GSM {fabric.typicalGsm}
                                        </span>
                                    </div>

                                    <div className="absolute bottom-3.5 left-4 right-4">
                                        <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#FAF7F2] tracking-tight drop-shadow-md">
                                            {fabric.name}
                                        </h3>
                                        <div className="flex items-center gap-1.5 text-[11px] text-[#E6C992] mt-0.5">
                                            <Tag size={11} />
                                            <span>{fabric.cuts}</span>
                                        </div>
                                    </div>
                                </Link>

                                {/* CARD BODY */}
                                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                                    <div>
                                        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#A67C37] dark:text-[#D4AF72] mb-2">
                                            {fabric.tag}
                                        </p>
                                        <p className="text-[#5C534A] dark:text-[#CFC5B8] text-xs sm:text-sm leading-relaxed mb-4">
                                            {fabric.description}
                                        </p>

                                        {/* Quick Specs Ledger */}
                                        <div className="border-t border-b border-[#E6DDD0] dark:border-[#D4AF72]/15 py-3 text-xs space-y-1.5 mb-4">
                                            <div className="flex justify-between gap-3">
                                                <span className="text-[#8A7E70] dark:text-[#BFB4A6] shrink-0">Composition</span>
                                                <span className="text-[#1C1917] dark:text-[#F5EFE6] text-right font-medium">
                                                    {fabric.composition}
                                                </span>
                                            </div>
                                            <div className="flex justify-between gap-3">
                                                <span className="text-[#8A7E70] dark:text-[#BFB4A6] shrink-0">Texture</span>
                                                <span className="text-[#1C1917] dark:text-[#F5EFE6] text-right font-medium">
                                                    {fabric.texture}
                                                </span>
                                            </div>
                                        </div>

                                        {isExpanded && (
                                            <div className="bg-[#F2ECE1]/80 dark:bg-[#14100F] p-3.5 border border-[#E6DDD0] dark:border-[#D4AF72]/20 text-xs space-y-2 mb-4">
                                                <div>
                                                    <span className="font-bold text-[#5A1424] dark:text-[#D4AF72]">Uses: </span>
                                                    <span className="text-[#1C1917] dark:text-[#F5EFE6]">{fabric.uses}</span>
                                                </div>
                                                <div>
                                                    <span className="font-bold text-[#5A1424] dark:text-[#D4AF72]">Care: </span>
                                                    <span className="text-[#1C1917] dark:text-[#F5EFE6]">{fabric.care}</span>
                                                </div>
                                                {fabric.note && (
                                                    <p className="pt-1 text-[11px] italic text-[#5C534A] dark:text-[#BFB4A6] border-t border-[#E6DDD0] dark:border-[#D4AF72]/15">
                                                        Note: {fabric.note}
                                                    </p>
                                                )}
                                            </div>
                                        )}

                                        <button
                                            type="button"
                                            onClick={() => toggleSpecs(fabric.id)}
                                            className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#5C534A] hover:text-[#5A1424] dark:text-[#BFB4A6] dark:hover:text-[#D4AF72] flex items-center gap-1 mb-5 cursor-pointer"
                                        >
                                            <span>{isExpanded ? 'Hide Specs' : 'Uses & Care Specs'}</span>
                                            <ChevronDown
                                                size={13}
                                                className={`transition-transform duration-200 ${
                                                    isExpanded ? 'rotate-180' : ''
                                                }`}
                                            />
                                        </button>
                                    </div>

                                    {/* BOTTOM ACTIONS (NO PRICES — QUOTATION ONLY) */}
                                    <div className="pt-4 border-t border-[#E6DDD0] dark:border-[#D4AF72]/15 flex flex-wrap items-center justify-between gap-2">
                                        <button
                                            type="button"
                                            onClick={() => setQuoteProduct(fabric.name)}
                                            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#5A1424] hover:bg-[#3F0D18] text-[#FAF7F2] dark:bg-[#D4AF72] dark:hover:bg-[#E2C28E] dark:text-[#110E0D] text-[10px] font-bold uppercase tracking-[0.14em] transition-colors cursor-pointer"
                                        >
                                            <span>Request Quote</span>
                                        </button>

                                        <div className="flex items-center gap-3">
                                            <a
                                                href={whatsappUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                aria-label={`WhatsApp enquiry for ${fabric.name}`}
                                                className="text-[#5C534A] hover:text-[#25D366] dark:text-[#BFB4A6] dark:hover:text-[#25D366] transition-colors"
                                            >
                                                <MessageCircle size={16} />
                                            </a>
                                            <Link
                                                href={`/products/${fabric.id}`}
                                                className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#1C1917] hover:text-[#5A1424] dark:text-[#F5EFE6] dark:hover:text-[#D4AF72] transition-colors"
                                            >
                                                <span>Details</span>
                                                <ArrowUpRight size={13} />
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </article>
                        );
                    })}
                </div>

                {/* NO RESULTS FALLBACK */}
                {filteredFabrics.length === 0 && (
                    <div className="text-center py-16 bg-white dark:bg-[#181312] border border-[#E6DDD0] dark:border-[#D4AF72]/20">
                        <p className="font-serif text-2xl text-[#1C1917] dark:text-[#F5EFE6]">
                            No fabrics found matching &quot;{searchQuery}&quot;
                        </p>
                        <p className="text-xs text-[#5C534A] dark:text-[#BFB4A6] mt-1.5">
                            Try searching for Silk, Cotton, Check, Organza, Crepe, Denim, Khadi, or Velvet.
                        </p>
                        <button
                            type="button"
                            onClick={() => {
                                setSelectedCategory('ALL');
                                setSearchQuery('');
                            }}
                            className="mt-5 px-5 py-2.5 bg-[#5A1424] text-[#FAF7F2] dark:bg-[#D4AF72] dark:text-[#110E0D] text-xs font-bold uppercase tracking-[0.16em] cursor-pointer"
                        >
                            Reset Filter
                        </button>
                    </div>
                )}

                {/* UNSTITCHED & THAAN ROLL BANNER */}
                <div className="mt-14 sm:mt-20 border border-[#D9CBB6] dark:border-[#D4AF72]/20 bg-[#F2ECE1] dark:bg-[#181312] p-6 sm:p-10 flex flex-col lg:flex-row items-center justify-between gap-8 transition-colors duration-300">
                    <div className="flex-1">
                        <p className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-[#A67C37] dark:text-[#D4AF72] mb-2.5">
                            <Sparkles size={12} />
                            Unstitched Collection • Wholesale Thaan Rolls
                        </p>
                        <h3 className="font-serif text-2xl sm:text-4xl font-medium text-[#1C1917] dark:text-[#F5EFE6] leading-tight">
                            Custom Cuts &amp; Bulk Running Meterage
                        </h3>
                        <p className="text-[#5C534A] dark:text-[#BFB4A6] text-xs sm:text-sm mt-3 max-w-xl leading-relaxed">
                            Every textile in our archive is available across retail suits, tailored All Over cuts, and bulk Thaan rolls for boutiques, fashion houses, and stockists.
                        </p>

                        <div className="mt-6 flex flex-wrap items-center gap-3">
                            <button
                                type="button"
                                onClick={() => setQuoteProduct('Multiple Fabrics / Mixed Order')}
                                className="inline-flex items-center gap-2 px-6 py-3 bg-[#5A1424] hover:bg-[#3F0D18] text-[#FAF7F2] dark:bg-[#D4AF72] dark:hover:bg-[#E2C28E] dark:text-[#110E0D] text-xs font-bold uppercase tracking-[0.16em] transition-colors cursor-pointer"
                            >
                                <span>Request Bulk Quote</span>
                            </button>
                            <Link
                                href="/contact"
                                className="inline-flex items-center gap-2 px-6 py-3 border border-[#1C1917] text-[#1C1917] hover:bg-[#1C1917] hover:text-[#FAF7F2] dark:border-[#F5EFE6]/40 dark:text-[#F5EFE6] dark:hover:bg-[#F5EFE6] dark:hover:text-[#110E0D] text-xs font-bold uppercase tracking-[0.16em] transition-colors"
                            >
                                <span>Contact Specialists</span>
                            </Link>
                        </div>
                    </div>

                    <div className="w-full lg:w-96 h-48 sm:h-64 relative overflow-hidden border border-[#D9CBB6] dark:border-[#D4AF72]/20 shrink-0 bg-[#1C1917]">
                        <Image
                            src="/images/wholesale-thaan.webp"
                            alt="Master artisan hand-embroidering intricate gold zari motifs on rich plum and olive silk fabric"
                            fill
                            sizes="(max-width: 1024px) 100vw, 384px"
                            className="object-cover object-center hover:scale-105 transition-transform duration-700"
                        />
                    </div>
                </div>
            </div>

            <QuoteDrawer
                isOpen={quoteProduct !== null}
                onClose={() => setQuoteProduct(null)}
                productName={quoteProduct ?? 'Cotton'}
                enquiryType={
                    quoteProduct === 'Multiple Fabrics / Mixed Order'
                        ? 'Bulk / Wholesale Enquiry'
                        : 'Single Order Quote'
                }
            />
        </section>
    );
}
