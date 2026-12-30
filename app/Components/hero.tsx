'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, PanInfo } from 'framer-motion';
import { ChevronRight, ChevronLeft, ArrowUpRight, MessageCircle } from 'lucide-react';
import { BUSINESS_CONTACT } from '../lib/catalog';

interface ShowcaseItem {
    id: number;
    productId: string;
    title: string;
    badge: string;
    category: 'Suits' | 'Thaan' | 'All Over';
    image: string;
    alt: string;
    objectPosition?: string;
    gsm: string;
    feel: string;
}

const items: ShowcaseItem[] = [
    {
        id: 0,
        productId: 'silk',
        title: 'Unstitched Silk & Thaan',
        badge: 'Archive I',
        category: 'Thaan',
        image: '/images/hero/hero-thaan.webp',
        alt: 'Traditional wooden handloom strung with sunlit amber silk warp threads',
        gsm: '30–100 GSM',
        feel: 'Lustrous & Fluid',
    },
    {
        id: 1,
        productId: 'wool',
        title: 'Kashmiri Handloom Wool',
        badge: 'Srinagar Loom',
        category: 'Suits',
        image: '/images/hero/hero-needlework.webp',
        alt: 'Master Kashmiri weaver crafting fine cloth on a traditional wooden handloom in Srinagar',
        objectPosition: 'object-top',
        gsm: '150–400 GSM',
        feel: 'Warm & Breathable',
    },
    {
        id: 2,
        productId: 'silk',
        title: 'Heritage Zari Silk',
        badge: 'Festive Edit',
        category: 'All Over',
        image: '/images/hero/hero-gold.webp',
        alt: 'Dark silk textile embellished with intricate antique gold zari paisley motifs',
        gsm: '80–200 GSM',
        feel: 'Refined Sheen',
    },
    {
        id: 3,
        productId: 'makhmal',
        title: 'Amlikar Heritage Needlework',
        badge: 'Bridal Craft',
        category: 'Suits',
        image: '/images/hero/hero-bridal.webp',
        alt: 'Antique Kashmiri Amlikar paisley needlework detail in crimson and indigo',
        objectPosition: 'object-top',
        gsm: '180–350 GSM',
        feel: 'Rich Royal Drape',
    },
    {
        id: 4,
        productId: 'velvet',
        title: 'Emerald Plush Velvet',
        badge: 'Winter Couture',
        category: 'Suits',
        image: '/images/hero/hero-velvet.webp',
        alt: 'Deep forest emerald plush velvet fabric with dense raised pile',
        gsm: '180–350 GSM',
        feel: 'Dense Soft Pile',
    },
    {
        id: 5,
        productId: 'check',
        title: 'Classic Woven Checks',
        badge: 'Tailored Classic',
        category: 'Thaan',
        image: '/images/fabrics/check.webp',
        alt: 'Rolls of woven check, buffalo plaid, and tartan textile fabrics',
        gsm: '120–280 GSM',
        feel: 'Yarn-Dyed Twill',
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
        setCurrentIndex((prev) => (prev + 1) % items.length);
        setProgress(0);
    }, []);

    const handlePrev = useCallback(() => {
        setCurrentIndex((prev) => (prev - 1 + items.length) % items.length);
        setProgress(0);
    }, []);

    const handleUserInteraction = useCallback(() => {
        setIsPaused(true);
        if (pauseTimeoutRef.current) clearTimeout(pauseTimeoutRef.current);
        pauseTimeoutRef.current = setTimeout(() => {
            setIsPaused(false);
        }, 4200);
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
        if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 8) {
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
        if (diffX > 30) {
            handleNext();
            handleUserInteraction();
        } else if (diffX < -30) {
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
        const intervalMs = 50;
        const durationMs = 4200;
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

    return (
        <section
            aria-label="Magray Textiles Editorial Showcase"
            onMouseEnter={() => {
                if (!isMobile) setIsPaused(true);
            }}
            onMouseLeave={() => {
                if (!isMobile) setIsPaused(false);
            }}
            className="relative w-full min-h-[640px] sm:min-h-[760px] lg:min-h-[840px] bg-[#FAF7F2] text-[#1C1917] dark:bg-[#110E0D] dark:text-[#F5EFE6] overflow-hidden select-none flex flex-col justify-between transition-colors duration-300"
        >
            {/* Subtle warm heritage atmospheric glow */}
            <div
                className="pointer-events-none absolute inset-0 opacity-60 dark:opacity-50"
                style={{
                    background:
                        'radial-gradient(ellipse at 50% 0%, rgba(166,124,55,0.14) 0%, transparent 55%), radial-gradient(ellipse at 18% 85%, rgba(90,20,36,0.12) 0%, transparent 50%), radial-gradient(ellipse at 85% 25%, rgba(90,20,36,0.08) 0%, transparent 45%)',
                }}
            />

            {/* TOP EDITORIAL HEADER */}
            <div className="relative z-20 max-w-5xl mx-auto w-full px-4 sm:px-6 lg:px-10 pt-24 sm:pt-28 lg:pt-32 flex flex-col items-center text-center">
                <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.28em] text-[#A67C37] dark:text-[#D4AF72] mb-3">
                    Srinagar, Kashmir • Suits • Thaan • All Over
                </p>

                <h1 className="font-serif text-4xl sm:text-6xl lg:text-[68px] font-medium tracking-tight leading-[1.03] text-[#1C1917] dark:text-[#F5EFE6]">
                    Heritage Weaves,{' '}
                    <span className="italic text-[#5A1424] dark:text-[#D4AF72]">
                        Timeless Craft
                    </span>
                </h1>

                <p className="mt-3 sm:mt-4 text-xs sm:text-sm md:text-base text-[#5C534A] dark:text-[#BFB4A6] max-w-xl leading-relaxed">
                    An international textile archive of 18 curated fabrics — from handspun Khadi and fine Wool to bridal Silk, Velvet, Organza, and Classic Checks.
                </p>

                <div className="mt-5 sm:mt-6 flex flex-wrap items-center justify-center gap-3">
                    <Link
                        href="/products"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-[#5A1424] hover:bg-[#3F0D18] text-[#FAF7F2] dark:bg-[#D4AF72] dark:hover:bg-[#E2C28E] dark:text-[#110E0D] text-[11px] font-bold uppercase tracking-[0.18em] transition-colors"
                    >
                        <span>Explore 18 Fabrics</span>
                        <ArrowUpRight size={14} />
                    </Link>
                    <a
                        href="#bulk-enquiry"
                        className="inline-flex items-center gap-2 px-6 py-3 border border-[#1C1917]/35 text-[#1C1917] hover:border-[#5A1424] hover:text-[#5A1424] dark:border-[#D4AF72]/40 dark:text-[#F5EFE6] dark:hover:border-[#D4AF72] dark:hover:text-[#D4AF72] text-[11px] font-bold uppercase tracking-[0.18em] transition-colors"
                    >
                        <span>Request a Quote</span>
                    </a>
                </div>
            </div>

            {/* 3D CURVED LOOKBOOK CAROUSEL */}
            <div
                className="relative z-10 w-full flex-1 flex items-center justify-center my-4 sm:my-6 px-2 sm:px-6 touch-pan-y"
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
                onTouchCancel={handleTouchCancel}
            >
                <button
                    type="button"
                    onClick={() => {
                        handlePrev();
                        handleUserInteraction();
                    }}
                    aria-label="Previous slide"
                    className="absolute left-1.5 sm:left-4 lg:left-8 top-1/2 -translate-y-1/2 z-50 w-10 h-10 sm:w-12 sm:h-12 border border-[#D9CBB6] bg-[#FAF7F2]/90 hover:bg-[#5A1424] hover:text-[#FAF7F2] hover:border-[#5A1424] dark:border-[#D4AF72]/35 dark:bg-[#14100F]/85 dark:text-[#F5EFE6] dark:hover:bg-[#D4AF72] dark:hover:text-[#110E0D] backdrop-blur-md flex items-center justify-center transition-colors shadow-lg cursor-pointer touch-manipulation"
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
                    className="absolute right-1.5 sm:right-4 lg:right-8 top-1/2 -translate-y-1/2 z-50 w-10 h-10 sm:w-12 sm:h-12 border border-[#D9CBB6] bg-[#FAF7F2]/90 hover:bg-[#5A1424] hover:text-[#FAF7F2] hover:border-[#5A1424] dark:border-[#D4AF72]/35 dark:bg-[#14100F]/85 dark:text-[#F5EFE6] dark:hover:bg-[#D4AF72] dark:hover:text-[#110E0D] backdrop-blur-md flex items-center justify-center transition-colors shadow-lg cursor-pointer touch-manipulation"
                >
                    <ChevronRight size={20} />
                </button>

                <div
                    className="relative w-full max-w-6xl h-[350px] sm:h-[430px] lg:h-[460px] flex items-center justify-center"
                    style={{
                        perspective: isMobile ? '900px' : '1400px',
                        transformStyle: 'preserve-3d',
                    }}
                >
                    {items.map((item, idx) => {
                        const n = items.length;
                        let offset = (idx - currentIndex + n) % n;
                        if (offset > n / 2) offset -= n;
                        if (Math.abs(offset) > 2) return null;

                        const isCenter = offset === 0;
                        const spacing = isMobile ? 105 : 285;
                        const xOffset = offset * spacing;
                        const zOffset = -Math.abs(offset) * (isMobile ? 55 : 115) + (isCenter ? 30 : 0);
                        const rotateY = -offset * (isMobile ? 18 : 24);
                        const scale = isCenter ? 1 : (isMobile ? 0.72 : 0.84) - Math.abs(offset) * 0.05;
                        const opacity = isCenter ? 1 : Math.max(0.24, 0.85 - Math.abs(offset) * 0.35);

                        return (
                            <motion.div
                                key={item.id}
                                onClick={() => {
                                    if (!isCenter) {
                                        setCurrentIndex(idx);
                                        setProgress(0);
                                        handleUserInteraction();
                                    }
                                }}
                                onPanEnd={
                                    isCenter
                                        ? (_e: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
                                              if (info.offset.x < -30 || info.velocity.x < -200) {
                                                  handleNext();
                                                  handleUserInteraction();
                                              } else if (info.offset.x > 30 || info.velocity.x > 200) {
                                                  handlePrev();
                                                  handleUserInteraction();
                                              }
                                          }
                                        : undefined
                                }
                                className={`absolute transition-all duration-700 ease-out ${
                                    isCenter
                                        ? 'cursor-grab active:cursor-grabbing z-30 pointer-events-auto'
                                        : 'cursor-pointer hover:opacity-100 z-10 sm:pointer-events-auto pointer-events-none'
                                }`}
                                animate={{ x: xOffset, z: zOffset, rotateY, scale, opacity }}
                                transition={{ type: 'spring', stiffness: 140, damping: 22, mass: 0.8 }}
                                style={{
                                    transformStyle: 'preserve-3d',
                                    width: isMobile ? 'min(276px, calc(100vw - 98px))' : 'min(325px, 78vw)',
                                    height: isMobile ? 'clamp(330px, 88vw, 350px)' : 'min(420px, 84vw)',
                                }}
                            >
                                <div
                                    className={`relative w-full h-full flex flex-col justify-between p-3 sm:p-4 bg-white dark:bg-[#181312] transition-all duration-500 ${
                                        isCenter
                                            ? 'border border-[#A67C37]/70 dark:border-[#D4AF72]/60 shadow-[0_24px_60px_-15px_rgba(28,25,23,0.22)] dark:shadow-[0_24px_60px_-15px_rgba(0,0,0,0.8)]'
                                            : 'border border-[#E6DDD0] dark:border-[#D4AF72]/15 shadow-md'
                                    }`}
                                >
                                    <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.16em] text-[#5C534A] dark:text-[#BFB4A6] mb-2">
                                        <span>{item.badge}</span>
                                        <span className="font-mono text-[#A67C37] dark:text-[#D4AF72]">
                                            0{item.id + 1}
                                        </span>
                                    </div>

                                    <Link
                                        href={`/products/${item.productId}`}
                                        className="relative flex-1 w-full overflow-hidden bg-[#1C1917] group block"
                                    >
                                        <Image
                                            src={item.image}
                                            alt={item.alt}
                                            fill
                                            priority={isCenter}
                                            sizes="(max-width: 768px) 280px, 340px"
                                            className={`object-cover ${item.objectPosition || 'object-center'} transition-transform duration-700 ${
                                                isCenter ? 'group-hover:scale-105' : 'brightness-90'
                                            }`}
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-[#110E0D]/80 via-transparent to-transparent" />
                                        <div className="absolute bottom-3 left-3 right-3 text-left text-[#FAF7F2]">
                                            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#E6C992]">
                                                {item.category}
                                            </p>
                                            <h3 className="font-serif text-lg sm:text-xl font-medium leading-tight mt-0.5">
                                                {item.title}
                                            </h3>
                                        </div>
                                    </Link>

                                    <div className="pt-2.5 flex items-center justify-between gap-2 text-[10px]">
                                        <span className="font-mono text-[#5C534A] dark:text-[#BFB4A6] truncate">
                                            {item.gsm} • {item.feel}
                                        </span>
                                        {isCenter && (
                                            <a
                                                href={`https://wa.me/${BUSINESS_CONTACT.phoneRaw}?text=${encodeURIComponent(
                                                    `Hello Magray Textiles, I would like a quotation for ${item.title}.`
                                                )}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                aria-label={`WhatsApp enquiry for ${item.title}`}
                                                className="inline-flex items-center gap-1 font-bold uppercase tracking-[0.12em] text-[#5A1424] dark:text-[#D4AF72] shrink-0"
                                            >
                                                <MessageCircle size={12} />
                                                <span>Enquire</span>
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>

            {/* BOTTOM PROGRESS STRIP */}
            <div className="relative z-20 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-10 pb-6 sm:pb-8 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-[#E6DDD0] dark:border-[#D4AF72]/15 pt-4">
                <div className="flex items-center justify-between w-full sm:w-auto gap-3">
                    <div className="flex items-center gap-2">
                        <span className="text-xs font-mono font-bold text-[#5A1424] dark:text-[#D4AF72]">
                            0{currentIndex + 1}
                        </span>
                        <div className="w-24 sm:w-36 h-[2px] bg-[#D9CBB6] dark:bg-white/15 overflow-hidden">
                            <motion.div
                                className="h-full bg-[#5A1424] dark:bg-[#D4AF72]"
                                style={{ width: `${progress}%` }}
                                transition={{ ease: 'linear' }}
                            />
                        </div>
                        <span className="text-xs font-mono text-[#8A7E70]">0{items.length}</span>
                    </div>

                    <div className="flex items-center gap-1">
                        {items.map((it, idx) => (
                            <button
                                key={it.id}
                                type="button"
                                onClick={() => {
                                    setCurrentIndex(idx);
                                    setProgress(0);
                                    handleUserInteraction();
                                }}
                                aria-label={`View slide ${it.title}`}
                                className="p-1 cursor-pointer touch-manipulation"
                            >
                                <span
                                    className={`block h-1.5 transition-all duration-300 ${
                                        currentIndex === idx
                                            ? 'w-6 bg-[#5A1424] dark:bg-[#D4AF72]'
                                            : 'w-1.5 bg-[#C8BA9F] dark:bg-white/25'
                                    }`}
                                />
                            </button>
                        ))}
                    </div>
                </div>

                <Link
                    href="/products"
                    className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#5A1424] dark:text-[#D4AF72] hover:underline"
                >
                    <span>View 18 Fabrics Collection</span>
                    <ArrowUpRight size={14} />
                </Link>
            </div>
        </section>
    );
}
