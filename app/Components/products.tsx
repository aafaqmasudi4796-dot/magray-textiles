'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
    Sparkles,
    CheckCircle2,
    ArrowUpRight,
    MessageCircle,
    Search,
    Tag,
    ChevronDown,
    Info,
    Shield,
    Sparkle,
} from 'lucide-react';

export interface ProductFabric {
    id: string;
    name: string;
    tag: string;
    category: 'Natural' | 'Luxury' | 'Sheer' | 'Everyday';
    image: string;
    alt: string;
    description: string;
    composition: string;
    typicalGsm: string;
    texture: string;
    properties: string;
    uses: string;
    care: string;
    note?: string;
    cuts: string;
    badgeColor: string;
    gradient: string;
}

export const allFabrics: ProductFabric[] = [
    {
        id: 'cotton',
        name: 'Cotton',
        tag: 'Everyday Breathability',
        category: 'Natural',
        image: '/images/fabrics/cotton.webp',
        alt: 'Close-up photograph of colorful handwoven Indian cotton check fabric showing fine interlacing threads',
        description:
            'Cotton is a natural fibre obtained from the cotton plant. It is soft, breathable, lightweight and highly comfortable, making it suitable for everyday clothing and all-season wear.',
        composition: '100% natural cotton (or blended)',
        typicalGsm: '100–250',
        texture: 'Soft, smooth and breathable',
        properties: 'Absorbent, durable and skin-friendly',
        uses: 'Shirts, T-shirts, dresses, kurtas and bedsheets.',
        care: 'Machine wash; moderate ironing.',
        cuts: 'Suits • Thaan • All Over',
        badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
        gradient: 'from-emerald-950/80 to-teal-950/90',
    },
    {
        id: 'linen',
        name: 'Linen',
        tag: 'Crisp Natural Flax',
        category: 'Natural',
        image: '/images/fabrics/linen.webp',
        alt: 'Macro photograph of natural unbleached flax linen fabric weave in soft daylight',
        description:
            'Linen is a premium natural fabric made from flax plant fibres. It is known for its excellent breathability, cooling properties and elegant natural texture.',
        composition: '100% flax linen (or blended)',
        typicalGsm: '120–250',
        texture: 'Crisp, slightly coarse and textured',
        properties: 'Highly breathable, moisture-absorbent and strong',
        uses: 'Summer shirts, trousers, dresses and suits.',
        care: 'Gentle washing; iron while slightly damp.',
        cuts: 'Suits • Thaan • All Over',
        badgeColor: 'bg-amber-100 text-amber-800 border-amber-300',
        gradient: 'from-amber-950/80 to-stone-900/90',
    },
    {
        id: 'silk',
        name: 'Silk',
        tag: 'Royal Protein Luster',
        category: 'Luxury',
        image: '/images/fabrics/silk.webp',
        alt: 'Lustrous amber silk warp threads wound onto a traditional wooden Indian handloom',
        description:
            'Silk is a luxurious natural protein fibre produced by silkworms. It is admired for its smooth surface, natural shine, elegant drape and premium appearance.',
        composition: '100% natural silk (or blended)',
        typicalGsm: '30–100',
        texture: 'Exceptionally smooth and soft',
        properties: 'Lustrous, lightweight and temperature-regulating',
        uses: 'Sarees, gowns, scarves, dresses and luxury garments.',
        care: 'Prefer professional dry cleaning.',
        cuts: 'Suits • Thaan • All Over',
        badgeColor: 'bg-purple-100 text-purple-800 border-purple-300',
        gradient: 'from-purple-950/80 to-indigo-950/90',
    },
    {
        id: 'wool',
        name: 'Wool',
        tag: 'Insulating Natural Warmth',
        category: 'Natural',
        image: '/images/fabrics/wool.webp',
        alt: 'Macro photograph of traditional Kashmiri floral chain-stitch wool embroidery on a vibrant teal shawl',
        description:
            'Wool is a natural animal fibre commonly obtained from sheep. It provides excellent insulation and warmth while remaining breathable and comfortable.',
        composition: '100% wool (or blended)',
        typicalGsm: '150–400',
        texture: 'Soft, warm and slightly fuzzy',
        properties: 'Insulating, elastic and moisture-regulating',
        uses: 'Sweaters, coats, jackets, suits and winter wear.',
        care: 'Gentle hand wash or dry clean, depending on the garment.',
        cuts: 'Suits • Thaan • All Over',
        badgeColor: 'bg-blue-100 text-blue-800 border-blue-300',
        gradient: 'from-blue-950/80 to-slate-900/90',
    },
    {
        id: 'polyester',
        name: 'Polyester',
        tag: 'Durable & Quick-Drying',
        category: 'Everyday',
        image: '/images/fabrics/polyester.webp',
        alt: 'Close-up photograph of water droplet beading on tightly woven water-resistant polyester fabric',
        description:
            'Polyester is a synthetic fabric made from polymer-based fibres. It is popular for its durability, wrinkle resistance, quick-drying properties and easy maintenance.',
        composition: '100% polyester (or blended)',
        typicalGsm: '50–250',
        texture: 'Smooth, soft or slightly textured',
        properties: 'Durable, wrinkle-resistant and quick-drying',
        uses: 'Sportswear, uniforms, dresses, jackets and casual clothing.',
        care: 'Machine wash; low-temperature ironing.',
        cuts: 'Suits • Thaan • All Over',
        badgeColor: 'bg-cyan-100 text-cyan-800 border-cyan-300',
        gradient: 'from-cyan-950/80 to-slate-900/90',
    },
    {
        id: 'rayon-viscose',
        name: 'Rayon / Viscose',
        tag: 'Fluid Regenerated Cellulose',
        category: 'Everyday',
        image: '/images/fabrics/rayon.webp',
        alt: 'Detailed view of a golden and indigo cashmere-silk-viscose paisley shawl with hand-knotted fringe',
        description:
            'Rayon, commonly sold as viscose, is a regenerated cellulose fibre generally made from wood pulp. It offers a soft feel, fluid drape and appearance similar to natural fibres.',
        composition: 'Regenerated cellulose',
        typicalGsm: '80–180',
        texture: 'Smooth, soft and silky',
        properties: 'Breathable, absorbent and beautifully draped',
        uses: 'Dresses, kurtis, shirts, skirts and scarves.',
        care: 'Gentle washing; avoid excessive wringing.',
        cuts: 'Suits • Thaan • All Over',
        badgeColor: 'bg-teal-100 text-teal-800 border-teal-300',
        gradient: 'from-teal-950/80 to-emerald-950/90',
    },
    {
        id: 'velvet',
        name: 'Velvet',
        tag: 'Plush Dense Pile',
        category: 'Luxury',
        image: '/images/fabrics/velvet.webp',
        alt: 'Macro photograph of deep crimson plush velvet fabric folds catching natural sheen',
        description:
            'Velvet is a luxurious fabric characterised by a dense, short pile that gives it a soft touch and rich appearance. It can be produced using silk, cotton, polyester or blended fibres.',
        composition: 'Silk, cotton, polyester or blends',
        typicalGsm: '180–350',
        texture: 'Plush, soft and dense',
        properties: 'Rich appearance, smooth pile and warmth',
        uses: 'Evening gowns, blazers, jackets, ethnic wear and upholstery.',
        care: 'Professional dry cleaning is generally recommended.',
        cuts: 'Suits • Thaan • All Over',
        badgeColor: 'bg-rose-100 text-rose-800 border-rose-300',
        gradient: 'from-rose-950/80 to-neutral-900/90',
    },
    {
        id: 'chiffon',
        name: 'Chiffon',
        tag: 'Delicate Sheer Twist',
        category: 'Sheer',
        image: '/images/fabrics/chiffon.webp',
        alt: 'Row of sheer flowing chiffon dupattas with delicate lace edging in crimson, saffron, peach, and indigo',
        description:
            'Chiffon is a lightweight, sheer fabric made with fine, tightly twisted yarns. It has a delicate appearance and flowing drape, making it popular for elegant garments.',
        composition: 'Silk, polyester or nylon',
        typicalGsm: '20–60',
        texture: 'Lightweight, airy and slightly grainy',
        properties: 'Transparent, fluid and delicate',
        uses: 'Sarees, dupattas, scarves, gowns and overlays.',
        care: 'Gentle hand washing or dry cleaning.',
        cuts: 'Suits • Thaan • All Over',
        badgeColor: 'bg-sky-100 text-sky-800 border-sky-300',
        gradient: 'from-sky-950/80 to-indigo-950/90',
    },
    {
        id: 'makhmal',
        name: 'Makhmal',
        tag: 'Traditional Kashmiri Velvet',
        category: 'Luxury',
        image: '/images/fabrics/makhmal.webp',
        alt: 'Close-up of traditional hand-embroidered floral Kashmiri motifs on rich dark Pashmina twill',
        description:
            'Makhmal is the traditional Urdu/Hindi name for velvet. It is a rich, soft and plush fabric with a raised pile surface, traditionally associated with luxury and traditional clothing.',
        composition: 'Silk, cotton, polyester or blends',
        typicalGsm: '180–350',
        texture: 'Thick, soft and velvety',
        properties: 'Luxurious finish, warmth and rich colour depth',
        uses: 'Traditional suits, sherwanis, bridal wear, shawls and decorative garments.',
        care: 'Prefer professional dry cleaning.',
        note: 'Makhmal and velvet refer to the same fabric category, so their specifications are generally identical.',
        cuts: 'Suits • Thaan • All Over',
        badgeColor: 'bg-amber-100 text-amber-900 border-amber-300',
        gradient: 'from-amber-950/90 to-red-950/90',
    },
    {
        id: 'georgette',
        name: 'Georgette',
        tag: 'Grainy Crêpe Fall',
        category: 'Sheer',
        image: '/images/fabrics/georgette.webp',
        alt: 'Macro photograph of lightweight fine ivory georgette fabric showing soft crinkled weave texture',
        description:
            'Georgette is a lightweight, flowing fabric traditionally made from silk and also available in synthetic fibres. Its slightly crinkled texture gives garments an elegant and graceful appearance.',
        composition: 'Silk, polyester or viscose',
        typicalGsm: '40–100',
        texture: 'Grainy, slightly rough and flowing',
        properties: 'Lightweight, semi-sheer and drapable',
        uses: 'Sarees, dresses, gowns, kurtis and dupattas.',
        care: 'Gentle washing or dry cleaning.',
        cuts: 'Suits • Thaan • All Over',
        badgeColor: 'bg-indigo-100 text-indigo-800 border-indigo-300',
        gradient: 'from-indigo-950/80 to-blue-950/90',
    },
    {
        id: 'satin',
        name: 'Satin',
        tag: 'Glossy Front & Liquid Shine',
        category: 'Luxury',
        image: '/images/fabrics/satin.webp',
        alt: 'Macro photograph of lustrous ivory satin drapery showcasing smooth glossy sheen',
        description:
            'Satin is a fabric characterised by a glossy front surface and a relatively dull back. Its smooth finish and elegant shine make it popular for premium fashion and occasion wear.',
        composition: 'Silk, polyester, nylon or viscose',
        typicalGsm: '80–200',
        texture: 'Smooth, glossy and slippery',
        properties: 'Lustrous, soft and fluid',
        uses: 'Nightwear, gowns, bridal dresses, blouses and linings.',
        care: 'Gentle washing; low-temperature ironing.',
        cuts: 'Suits • Thaan • All Over',
        badgeColor: 'bg-yellow-100 text-yellow-900 border-yellow-300',
        gradient: 'from-yellow-950/80 to-neutral-900/90',
    },
    {
        id: 'lace',
        name: 'Lace',
        tag: 'Openwork Pattern & Filigree',
        category: 'Luxury',
        image: '/images/fabrics/lace.webp',
        alt: 'Rolls of delicate floral openwork lace fabric in ivory, cream, and black inside a textile workshop',
        description:
            'Lace is a decorative openwork textile created through intricate loops, knots or embroidery patterns. It is widely used to add elegance and delicate detailing to garments.',
        composition: 'Cotton, silk, nylon or polyester',
        typicalGsm: '30–150',
        texture: 'Delicate, patterned and sometimes raised',
        properties: 'Decorative, lightweight and often transparent',
        uses: 'Bridal gowns, dresses, sleeves, dupattas and garment borders.',
        care: 'Gentle hand washing; avoid snagging.',
        cuts: 'Suits • Thaan • All Over',
        badgeColor: 'bg-pink-100 text-pink-800 border-pink-300',
        gradient: 'from-pink-950/80 to-slate-900/90',
    },
    {
        id: 'muslin',
        name: 'Muslin',
        tag: 'Gossamer Plain-Weave Cotton',
        category: 'Natural',
        image: '/images/fabrics/muslin.webp',
        alt: 'Macro photograph of soft unbleached plain-weave muslin cotton cloth in natural light',
        description:
            'Muslin is a lightweight, plain-weave fabric traditionally made from cotton. It is valued for its softness, breathability and versatility in clothing and textile applications.',
        composition: 'Usually 100% cotton',
        typicalGsm: '40–120',
        texture: 'Soft, lightweight and finely woven',
        properties: 'Breathable, absorbent and comfortable',
        uses: 'Baby clothing, summer dresses, kurtas, scarves and garment samples.',
        care: 'Machine wash or gentle hand wash.',
        cuts: 'Suits • Thaan • All Over',
        badgeColor: 'bg-slate-100 text-slate-800 border-slate-300',
        gradient: 'from-slate-900/80 to-zinc-900/90',
    },
];

const categoryTabs = [
    { label: 'All Fabrics', value: 'ALL', count: 13 },
    { label: 'Natural Fibers', value: 'Natural', count: 5 },
    { label: 'Luxury & Festive', value: 'Luxury', count: 5 },
    { label: 'Sheer & Flowing', value: 'Sheer', count: 2 },
    { label: 'Everyday & Blends', value: 'Everyday', count: 2 },
];

export default function ProductsSection() {
    const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
    const [searchQuery, setSearchQuery] = useState<string>('');
    const [expandedSpecs, setExpandedSpecs] = useState<Record<string, boolean>>({});

    const toggleSpecs = (id: string) => {
        setExpandedSpecs((prev) => ({ ...prev, [id]: !prev[id] }));
    };

    const filteredFabrics = useMemo(() => {
        return allFabrics.filter((fabric) => {
            const matchesCat =
                selectedCategory === 'ALL' || fabric.category === selectedCategory;
            const matchesSearch =
                fabric.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                fabric.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                fabric.tag.toLowerCase().includes(searchQuery.toLowerCase()) ||
                fabric.uses.toLowerCase().includes(searchQuery.toLowerCase()) ||
                fabric.composition.toLowerCase().includes(searchQuery.toLowerCase());
            return matchesCat && matchesSearch;
        });
    }, [selectedCategory, searchQuery]);

    return (
        <section id="products" className="py-14 sm:py-24 bg-slate-50 dark:bg-[#07060D] border-t border-slate-200/80 dark:border-white/10 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">

                {/* SECTION HEADER */}
                <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-14">
                    <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-300/80 dark:bg-amber-400/15 dark:text-amber-300 dark:border-amber-400/30 text-xs font-bold uppercase tracking-wider mb-4 shadow-sm">
                        <Sparkles size={13} className="text-amber-700 dark:text-amber-300" />
                        Complete Fabric Catalog
                    </span>
                    <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-[#071B35] dark:text-white tracking-tight transition-colors duration-300">
                        Our Signature Textile Collection
                    </h2>
                    <p className="mt-3 sm:mt-4 text-xs sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl mx-auto">
                        Detailed specifications, composition, GSM, textures, and care instructions for all 13 authentic fabrics. Available in <strong>Suits</strong>, <strong>Thaan</strong>, and <strong>All Over</strong> cuts.
                    </p>
                </div>

                {/* FILTER TABS & SEARCH BAR */}
                <div className="mb-8 sm:mb-12 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
                    {/* Category Tabs with horizontal scroll on mobile */}
                    <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar w-full md:w-auto pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap">
                        {categoryTabs.map((tab) => {
                            const isActive = selectedCategory === tab.value;
                            return (
                                <button
                                    key={tab.value}
                                    onClick={() => setSelectedCategory(tab.value)}
                                    className={`px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 flex items-center gap-1.5 shrink-0 cursor-pointer ${isActive
                                        ? 'bg-[#071B35] text-white shadow-md shadow-blue-950/20 dark:bg-amber-500 dark:text-slate-950 dark:shadow-amber-500/20'
                                        : 'bg-white text-slate-700 border border-slate-200 hover:border-slate-300 hover:bg-slate-100 dark:bg-white/5 dark:text-slate-200 dark:border-white/10 dark:hover:border-white/25 dark:hover:bg-white/10'
                                        }`}
                                >
                                    <span>{tab.label}</span>
                                    <span
                                        className={`text-[10px] px-1.5 py-0.2 rounded-full font-semibold ${isActive
                                            ? 'bg-amber-400 text-slate-950 dark:bg-slate-950 dark:text-amber-300'
                                            : 'bg-slate-100 text-slate-500 dark:bg-white/10 dark:text-slate-300'
                                            }`}
                                    >
                                        {tab.count}
                                    </span>
                                </button>
                            );
                        })}
                    </div>

                    {/* Search Input */}
                    <div className="relative w-full md:w-80">
                        <Search
                            size={16}
                            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                        />
                        <input
                            type="text"
                            placeholder="Search fabric, GSM, composition, or use..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm text-slate-800 placeholder-slate-400 dark:border-white/15 dark:bg-white/5 dark:text-white dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 shadow-sm transition-colors duration-300"
                        />
                    </div>
                </div>

                {/* PRODUCT GRID */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8">
                    {filteredFabrics.map((fabric) => {
                        const isExpanded = !!expandedSpecs[fabric.id];
                        const whatsappMessage = `Hello Magray Textiles, I am interested in inquiring about ${fabric.name} fabric (${fabric.cuts}).`;
                        const whatsappUrl = `https://wa.me/917889330874?text=${encodeURIComponent(
                            whatsappMessage
                        )}`;

                        return (
                            <div
                                key={fabric.id}
                                id={fabric.id}
                                className="group relative bg-white dark:bg-[#11101C] rounded-3xl overflow-hidden border border-slate-200/90 dark:border-white/10 shadow-sm hover:shadow-2xl hover:border-amber-400/80 dark:hover:border-amber-400/60 transition-all duration-300 flex flex-col justify-between"
                            >
                                {/* IMAGE BANNER */}
                                <div className="relative h-52 sm:h-64 w-full overflow-hidden bg-slate-900">
                                    <Image
                                        src={fabric.image}
                                        alt={fabric.alt}
                                        fill
                                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                        className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                                    />
                                    {/* Gradient overlay */}
                                    <div
                                        className={`absolute inset-0 bg-gradient-to-t ${fabric.gradient} opacity-50`}
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />

                                    {/* Top Badges */}
                                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                                        <span
                                            className={`text-[11px] font-bold px-3 py-1 rounded-full shadow-sm border backdrop-blur-md ${fabric.badgeColor}`}
                                        >
                                            {fabric.tag}
                                        </span>
                                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-black/60 text-amber-300 border border-amber-400/30 backdrop-blur-md">
                                            GSM: {fabric.typicalGsm}
                                        </span>
                                    </div>

                                    {/* Bottom Title on Image */}
                                    <div className="absolute bottom-3.5 left-4 right-4 sm:bottom-4">
                                        <h3 className="text-xl sm:text-3xl font-black text-white tracking-tight drop-shadow-md">
                                            {fabric.name}
                                        </h3>
                                        <div className="flex items-center gap-1.5 text-[11px] font-semibold text-amber-300 mt-1">
                                            <Tag size={12} />
                                            <span>{fabric.cuts}</span>
                                        </div>
                                    </div>
                                </div>

                                {/* CARD BODY */}
                                <div className="p-4 sm:p-6 flex-1 flex flex-col justify-between">
                                    <div>
                                        {/* Description */}
                                        <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-4">
                                            {fabric.description}
                                        </p>

                                        {/* QUICK SPECS TABLE */}
                                        <div className="bg-slate-50 dark:bg-white/5 rounded-2xl p-3.5 border border-slate-100 dark:border-white/10 text-xs space-y-2 mb-4 transition-colors duration-300">
                                            <div className="flex justify-between items-start">
                                                <span className="font-bold text-slate-500 dark:text-slate-400 shrink-0">Composition:</span>
                                                <span className="text-slate-900 dark:text-white text-right font-semibold ml-2">
                                                    {fabric.composition}
                                                </span>
                                            </div>
                                            <div className="flex justify-between items-start">
                                                <span className="font-bold text-slate-500 dark:text-slate-400 shrink-0">Texture:</span>
                                                <span className="text-slate-900 dark:text-white text-right font-semibold ml-2">
                                                    {fabric.texture}
                                                </span>
                                            </div>
                                            <div className="flex justify-between items-start">
                                                <span className="font-bold text-slate-500 dark:text-slate-400 shrink-0">Properties:</span>
                                                <span className="text-slate-900 dark:text-white text-right font-semibold ml-2">
                                                    {fabric.properties}
                                                </span>
                                            </div>
                                        </div>

                                        {/* EXPANDABLE EXTENDED DETAILS */}
                                        {isExpanded && (
                                            <div className="bg-amber-50/60 dark:bg-amber-500/10 rounded-2xl p-3.5 border border-amber-200/60 dark:border-amber-400/25 text-xs space-y-2 mb-4 animate-in fade-in duration-200">
                                                <div>
                                                    <span className="font-bold text-amber-900 dark:text-amber-300">Recommended Uses: </span>
                                                    <span className="text-slate-700 dark:text-slate-200">{fabric.uses}</span>
                                                </div>
                                                <div>
                                                    <span className="font-bold text-amber-900 dark:text-amber-300">Care Instructions: </span>
                                                    <span className="text-slate-700 dark:text-slate-200">{fabric.care}</span>
                                                </div>
                                                {fabric.note && (
                                                    <div className="pt-1 text-[11px] text-amber-800 dark:text-amber-200 font-medium italic border-t border-amber-200/60 dark:border-amber-400/20">
                                                        Note: {fabric.note}
                                                    </div>
                                                )}
                                            </div>
                                        )}

                                        {/* Toggle button */}
                                        <button
                                            type="button"
                                            onClick={() => toggleSpecs(fabric.id)}
                                            className="text-xs font-bold text-amber-700 hover:text-amber-900 dark:text-amber-400 dark:hover:text-amber-300 flex items-center gap-1 mb-5 cursor-pointer"
                                        >
                                            <span>{isExpanded ? 'Hide Full Specs' : 'View Uses & Care Specs'}</span>
                                            <ChevronDown
                                                size={14}
                                                className={`transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''
                                                    }`}
                                            />
                                        </button>
                                    </div>

                                    {/* BOTTOM ACTIONS */}
                                    <div className="pt-4 border-t border-slate-100 dark:border-white/10 flex flex-wrap items-center justify-between gap-2">
                                        <a
                                            href={whatsappUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#25D366] hover:bg-[#20BD5A] text-slate-950 font-bold text-xs uppercase tracking-wider shadow-sm transition-colors"
                                        >
                                            <MessageCircle size={14} className="fill-current" />
                                            <span>WhatsApp</span>
                                        </a>

                                        <Link
                                            href="/contact"
                                            className="inline-flex items-center gap-1 text-xs font-bold text-[#071B35] hover:text-[#155EEF] dark:text-amber-300 dark:hover:text-amber-200 group-hover:translate-x-1 transition-all"
                                        >
                                            <span>Inquire Cut</span>
                                            <ArrowUpRight size={14} />
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* NO RESULTS FALLBACK */}
                {filteredFabrics.length === 0 && (
                    <div className="text-center py-16 bg-white dark:bg-[#11101C] rounded-3xl border border-slate-200 dark:border-white/10">
                        <p className="text-base font-bold text-slate-700 dark:text-slate-100">No fabrics found matching &quot;{searchQuery}&quot;</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Try searching for Silk, Cotton, Velvet, Muslin, or Linen.</p>
                        <button
                            onClick={() => {
                                setSelectedCategory('ALL');
                                setSearchQuery('');
                            }}
                            className="mt-4 px-4 py-2 rounded-xl bg-[#071B35] dark:bg-amber-500 text-white dark:text-slate-950 text-xs font-bold cursor-pointer"
                        >
                            Reset Filter
                        </button>
                    </div>
                )}

                {/* WHOLESALE & UNSTITCHED THAAN BANNER FEATURING IMAGE 5 */}
                <div className="mt-12 sm:mt-16 rounded-3xl bg-gradient-to-r from-amber-50 via-white to-slate-100 text-slate-900 border border-amber-200/80 dark:from-[#030C16] dark:via-[#071B35] dark:to-[#0A2540] dark:text-white dark:border-white/10 p-5 sm:p-10 shadow-xl dark:shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-6 sm:gap-8 overflow-hidden relative transition-colors duration-300">
                    <div className="flex-1 z-10">
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 text-amber-800 border border-amber-500/30 dark:bg-amber-400/20 dark:text-amber-300 dark:border-amber-400/30 text-xs font-bold uppercase tracking-wider mb-3">
                            <Sparkles size={13} />
                            Unstitched Cloth Collection • Thaan Rolls
                        </div>
                        <h3 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight text-[#071B35] dark:text-white">
                            Premium Unstitched Fabrics & Custom Cuts
                        </h3>
                        <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm mt-3 max-w-xl leading-relaxed">
                            100% Natural Fabrics • Ultra Soft Feel • Long Lasting Quality • Breathable & Comfortable.
                            Available for retail suits, unstitched thaan meterage, and wholesale supply across India.
                        </p>

                        <div className="mt-6 flex flex-wrap items-center gap-3">
                            <a
                                href="https://wa.me/917889330874?text=Hello%20Magray%20Textiles,%20I%20am%20interested%20in%20the%20Unstitched%20Cloth%20Collection%20and%20Thaan%20Rolls."
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#20BD5A] text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg transition-transform hover:scale-105"
                            >
                                <MessageCircle size={16} className="fill-current" />
                                <span>WhatsApp Orders</span>
                            </a>

                            <Link
                                href="/contact"
                                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-slate-300 hover:border-slate-500 text-slate-900 dark:border-white/20 dark:hover:border-white/50 dark:text-white font-bold text-xs uppercase tracking-wider transition-colors"
                            >
                                <span>Inquire Cuts</span>
                            </Link>
                        </div>
                    </div>

                    <div className="w-full lg:w-96 h-48 sm:h-64 relative rounded-2xl overflow-hidden border-2 border-slate-200 dark:border-white/15 shadow-xl shrink-0">
                        <Image
                            src="/images/wholesale-thaan.webp"
                            alt="Master artisan hand-embroidering intricate gold zari motifs on rich plum and olive silk fabric"
                            fill
                            sizes="(max-width: 1024px) 100vw, 384px"
                            className="object-cover object-center hover:scale-105 transition-transform duration-500"
                        />
                    </div>
                </div>

            </div>
        </section>
    );
}
