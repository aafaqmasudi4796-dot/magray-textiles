'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronLeft, ArrowUpRight, MessageCircle } from 'lucide-react';
import { BUSINESS_CONTACT } from '../lib/catalog';

interface ShowcaseSlide {
    id: number;
    productId: string;
    eyebrow: string;
    title: string;
    highlight: string;
    category: 'Suits' | 'Thaan' | 'All Over';
    description: string;
    image: string;
    alt: string;
    objectPosition?: string;
    gsm: string;
    feel: string;
}

const slides: ShowcaseSlide[] = [
    {
        id: 0,
        productId: 'silk',
        eyebrow: 'Srinagar Handloom • Thaan Archive',
        title: 'Heritage Weaves,',
        highlight: 'Timeless Silk',
        category: 'Thaan',
        description:
            'Sunlit mulberry silk warps and unstitched running thaan rolls curated for couture tailoring, bridal ensembles, and wholesale supply.',
        image: '/images/hero/hero-thaan.webp',
        alt: 'Traditional wooden handloom strung with sunlit amber silk warp threads',
        gsm: '30–100 GSM',
        feel: 'Lustrous & Fluid',
    },
    {
        id: 1,
        productId: 'wool',
        eyebrow: 'Kashmiri Floral Craft • Wool Archive',
        title: 'Kashmiri Floral',
        highlight: 'Handloom Wool',
        category: 'Suits',
        description:
            'Vibrant hand-embroidered chain-stitch florals on naturally insulating wool — crafted for refined winter pherans and tailored suits.',
        image: '/images/hero/hero-needlework.webp',
        alt: 'Full HD macro photograph of traditional Kashmiri floral chain-stitch embroidery on turquoise wool shawl',
        gsm: '150–400 GSM',
        feel: 'Warm & Breathable',
    },
    {
        id: 2,
        productId: 'silk',
        eyebrow: 'Master Craftsmanship • Zari Edit',
        title: 'Artisan Zari',
        highlight: '& Festive Silk',
        category: 'All Over',
        description:
            'Rich plum and olive silk meticulously hand-worked with shimmering antique gold zari motifs for bridal and ceremonial ensembles.',
        image: '/images/hero/hero-gold.webp',
        alt: 'Master artisan hand-embroidering antique gold zari motifs onto rich plum and olive silk fabric',
        gsm: '80–200 GSM',
        feel: 'Refined Sheen',
    },
    {
        id: 3,
        productId: 'makhmal',
        eyebrow: 'Heritage Embroidery • Evening Edit',
        title: 'Royal Kashmiri',
        highlight: 'Makhmal & Twill',
        category: 'Suits',
        description:
            'Jewel-toned botanical embroidery laid over deep obsidian twill and plush velvet bases for unmistakable heirloom depth.',
        image: '/images/hero/hero-bridal.webp',
        alt: 'Full HD close-up of jewel-toned Kashmiri floral embroidery motifs on deep dark twill fabric',
        gsm: '180–350 GSM',
        feel: 'Rich Royal Drape',
    },
    {
        id: 4,
        productId: 'satin',
        eyebrow: 'Classic Archive • Woven Jacquard',
        title: 'Crimson Damask',
        highlight: 'Silk Brocade',
        category: 'All Over',
        description:
            'Regal burgundy damask woven with antique gold floral sprigs — delivering structured luster for couture gowns and festive jackets.',
        image: '/images/hero/hero-brocade.webp',
        alt: 'Full HD photograph of crimson burgundy silk damask woven with antique gold floral sprigs',
        gsm: '80–200 GSM',
        feel: 'Lustrous & Crisp',
    },
    {
        id: 5,
        productId: 'wool',
        eyebrow: 'Artisan Handloom • Vertical Warp',
        title: 'Hand-Knotted',
        highlight: 'Loom Craftsmanship',
        category: 'Thaan',
        description:
            'Indigo, crimson, and ivory threads knotted directly onto taut vertical warps — honouring centuries of disciplined handloom artistry.',
        image: '/images/hero/hero-loom.webp',
        alt: 'Full HD macro photograph of indigo, terracotta, and ivory hand-knotted weaving emerging on taut vertical loom warp threads',
        gsm: '150–400 GSM',
        feel: 'Handloom Heritage',
    },
];

export default function Hero() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const [progress, setProgress] = useState(0);
    const [isMobile, setIsMobile] = useState(false);

    const touchStartX = useRef<number | null>(null);
    const touchStartY = useRef<number | null>(null);
    const touchMoved = useRef(false);
    const pauseTimeoutRef = useRef<NodeJS.Timeout | null>(null);

    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 768);
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    const handleNext = useCallback(() => {
        setCurrentIndex((prev) => (prev + 1) % slides.length);
        setProgress(0);
    }, []);

    const handlePrev = useCallback(() => {
        setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
        setProgress(0);
    }, []);

    const handleUserInteraction = useCallback(() => {
        setIsPaused(true);
        if (pauseTimeoutRef.current) clearTimeout(pauseTimeoutRef.current);
        pauseTimeoutRef.current = setTimeout(() => {
            setIsPaused(false);
        }, 4500);
    }, []);

    const handleTouchStart = (e: React.TouchEvent) => {
        if (e.touches.length > 0) {
            touchStartX.current = e.touches[0].clientX;
            touchStartY.current = e.touches[0].clientY;
            touchMoved.current = false;
        }
    };

    const handleTouchMove = (e: React.TouchEvent) => {
        if (touchStartX.current === null || touchStartY.current === null || e.touches.length === 0) return;
        const diffX = touchStartX.current - e.touches[0].clientX;
        const diffY = touchStartY.current - e.touches[0].clientY;
        if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 10) {
            touchMoved.current = true;
        }
    };

    const handleTouchEnd = (e: React.TouchEvent) => {
        if (touchStartX.current === null || !touchMoved.current || e.changedTouches.length === 0) {
            touchStartX.current = null;
            touchStartY.current = null;
            touchMoved.current = false;
            return;
        }
        const diffX = touchStartX.current - e.changedTouches[0].clientX;
        if (diffX > 35) {
            handleNext();
            handleUserInteraction();
        } else if (diffX < -35) {
            handlePrev();
            handleUserInteraction();
        }
        touchStartX.current = null;
        touchStartY.current = null;
        touchMoved.current = false;
    };

    const handleTouchCancel = () => {
        touchStartX.current = null;
        touchStartY.current = null;
        touchMoved.current = false;
    };

    useEffect(() => {
        if (isPaused) return;
        const intervalMs = 30;
        const durationMs = 3000;
        const step = 100 / (durationMs / intervalMs);
        const timer = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 100) {
                    handleNext();
                    return 0;
                }
                return prev + step;
            });
        }, intervalMs);
        return () => clearInterval(timer);
    }, [isPaused, handleNext]);

    const activeSlide = slides[currentIndex];

    return (
        <section
            aria-label="Magray Textiles Full-Screen Showcase"
            onMouseEnter={() => {
                if (!isMobile) setIsPaused(true);
            }}
            onMouseLeave={() => {
                if (!isMobile) setIsPaused(false);
            }}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onTouchCancel={handleTouchCancel}
            className="relative w-full h-[100svh] min-h-[600px] max-h-[1080px] overflow-hidden bg-[#110E0D] text-[#FAF7F2] select-none touch-pan-y"
        >
            {/* FULL-BLEED BACKGROUND SLIDE IMAGES */}
            <AnimatePresence mode="sync">
                <motion.div
                    key={activeSlide.id}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ opacity: { duration: 0.9, ease: 'easeInOut' }, scale: { duration: 5.5, ease: 'easeOut' } }}
                    className="absolute inset-0 z-0"
                >
                    <Image
                        src={activeSlide.image}
                        alt={activeSlide.alt}
                        fill
                        priority
                        quality={90}
                        sizes="100vw"
                        className={`object-cover ${activeSlide.objectPosition || 'object-center'}`}
                    />
                    {/* Refined dark gradient scrim so overlay copy & transparent navbar stay razor sharp */}
                    <div className="absolute inset-0 bg-gradient-to-r from-[#110E0D]/85 via-[#110E0D]/45 to-[#110E0D]/15" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#110E0D]/80 via-transparent to-[#110E0D]/45" />
                </motion.div>
            </AnimatePresence>

            {/* SIDE ARROWS */}
            <button
                type="button"
                onClick={() => {
                    handlePrev();
                    handleUserInteraction();
                }}
                aria-label="Previous slide"
                className="absolute left-3 sm:left-6 lg:left-8 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-12 sm:h-12 border border-[#FAF7F2]/30 bg-[#110E0D]/40 hover:bg-[#D4AF72] hover:border-[#D4AF72] hover:text-[#110E0D] text-[#FAF7F2] backdrop-blur-md flex items-center justify-center transition-colors cursor-pointer touch-manipulation"
            >
                <ChevronLeft size={20} />
            </button>

            <button
                type="button"
                onClick={() => {
                    handleNext();
                    handleUserInteraction();
                }}
                aria-label="Next slide"
                className="absolute right-3 sm:right-6 lg:right-8 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-12 sm:h-12 border border-[#FAF7F2]/30 bg-[#110E0D]/40 hover:bg-[#D4AF72] hover:border-[#D4AF72] hover:text-[#110E0D] text-[#FAF7F2] backdrop-blur-md flex items-center justify-center transition-colors cursor-pointer touch-manipulation"
            >
                <ChevronRight size={20} />
            </button>

            {/* FULL-HERO OVERLAID EDITORIAL CONTENT */}
            <div className="relative z-20 h-full max-w-7xl mx-auto px-14 sm:px-20 lg:px-24 flex flex-col justify-between pt-28 pb-8 sm:pt-36 sm:pb-12">
                <div className="my-auto max-w-2xl">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeSlide.id}
                            initial={{ opacity: 0, y: 18 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -12 }}
                            transition={{ duration: 0.45, ease: 'easeOut' }}
                            className="space-y-4 sm:space-y-5"
                        >
                            <div className="inline-flex flex-wrap items-center gap-2 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.26em] text-[#E6C992]">
                                <span>{activeSlide.eyebrow}</span>
                                <span className="opacity-50">•</span>
                                <span className="font-mono">{activeSlide.gsm}</span>
                            </div>

                            <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl xl:text-[80px] font-medium tracking-tight leading-[1.03] text-[#FAF7F2] drop-shadow-[0_2px_18px_rgba(0,0,0,0.45)]">
                                {activeSlide.title}
                                <br />
                                <span className="italic text-[#E6C992]">{activeSlide.highlight}</span>
                            </h1>

                            <p className="text-xs sm:text-sm md:text-base text-[#EDE2D4] max-w-xl leading-relaxed drop-shadow-[0_1px_8px_rgba(0,0,0,0.5)]">
                                {activeSlide.description}
                            </p>

                            <div className="pt-2 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3">
                                <Link
                                    href={`/products/${activeSlide.productId}`}
                                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#D4AF72] hover:bg-[#E2C28E] text-[#110E0D] text-[11px] font-bold uppercase tracking-[0.18em] transition-colors touch-manipulation"
                                >
                                    <span>View Fabric Details</span>
                                    <ArrowUpRight size={14} />
                                </Link>

                                <a
                                    href="#bulk-enquiry"
                                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-[#FAF7F2]/45 bg-[#110E0D]/35 hover:bg-[#FAF7F2] hover:text-[#110E0D] text-[#FAF7F2] text-[11px] font-bold uppercase tracking-[0.18em] backdrop-blur-sm transition-colors touch-manipulation"
                                >
                                    <span>Request a Quote</span>
                                </a>

                                <a
                                    href={`https://wa.me/${BUSINESS_CONTACT.phoneRaw}?text=${encodeURIComponent(
                                        `Hello Magray Textiles, I am interested in ${activeSlide.title} ${activeSlide.highlight} (${activeSlide.category}).`
                                    )}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hidden sm:inline-flex items-center justify-center gap-1.5 px-4 py-3.5 text-[#FAF7F2]/90 hover:text-[#E6C992] text-[11px] font-bold uppercase tracking-[0.16em] transition-colors"
                                >
                                    <MessageCircle size={14} />
                                    <span>WhatsApp</span>
                                </a>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* BOTTOM SLIDE PROGRESS & NAVIGATION */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#FAF7F2]/20 pt-4 sm:pt-5">
                    <div className="flex items-center justify-between sm:justify-start gap-4">
                        <div className="flex items-center gap-2.5">
                            <span className="text-xs font-mono font-bold text-[#E6C992]">
                                0{currentIndex + 1}
                            </span>
                            <div className="w-24 sm:w-40 h-[2px] bg-[#FAF7F2]/25 overflow-hidden">
                                <motion.div
                                    className="h-full bg-[#D4AF72]"
                                    style={{ width: `${progress}%` }}
                                    transition={{ ease: 'linear' }}
                                />
                            </div>
                            <span className="text-xs font-mono text-[#FAF7F2]/65">
                                0{slides.length}
                            </span>
                        </div>

                        <div className="flex items-center gap-1">
                            {slides.map((s, idx) => (
                                <button
                                    key={s.id}
                                    type="button"
                                    onClick={() => {
                                        setCurrentIndex(idx);
                                        setProgress(0);
                                        handleUserInteraction();
                                    }}
                                    aria-label={`Jump to slide ${idx + 1}: ${s.highlight}`}
                                    className="p-1 cursor-pointer touch-manipulation"
                                >
                                    <span
                                        className={`block h-1.5 transition-all duration-300 ${
                                            currentIndex === idx
                                                ? 'w-7 bg-[#D4AF72]'
                                                : 'w-2 bg-[#FAF7F2]/40 hover:bg-[#FAF7F2]/75'
                                        }`}
                                    />
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="hidden sm:flex items-center gap-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#EDE2D4]/85">
                        <span>{activeSlide.category} • {activeSlide.feel}</span>
                        <Link
                            href="/products"
                            className="inline-flex items-center gap-1 text-[#E6C992] hover:text-white transition-colors"
                        >
                            <span>All 18 Fabrics</span>
                            <ArrowUpRight size={13} />
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
