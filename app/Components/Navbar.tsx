'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
    Menu,
    X,
    ChevronDown,
    ArrowUpRight,
    Phone,
    Mail,
    Layers,
    ShieldCheck,
    Package,
    Sparkles,
    MessageCircle,
} from 'lucide-react';
import { ThemeToggle } from './ThemeProvider';
import { BUSINESS_CONTACT } from '../lib/catalog';

interface NavItem {
    name: string;
    href: string;
    dropdown?: boolean;
}

const navLinks: NavItem[] = [
    { name: 'Home', href: '/' },
    { name: 'Collection', href: '/products', dropdown: true },
    { name: 'Practical Lab', href: '/practical-lab' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
];

const featuredCollections = [
    {
        name: 'Natural Heritage',
        desc: 'Cotton, Linen, Wool, Muslin & handspun Khadi',
        icon: Package,
        href: '/products?category=Natural',
    },
    {
        name: 'Bridal & Festive Luxury',
        desc: 'Silk, Velvet, Makhmal, Satin & Lace filigree',
        icon: Layers,
        href: '/products?category=Luxury',
    },
    {
        name: 'Sheer & Draping',
        desc: 'Chiffon, Georgette & luminous Organza sheers',
        icon: Sparkles,
        href: '/products?category=Sheer',
    },
    {
        name: 'Everyday & Tailored',
        desc: 'Check plaid, Crepe, Indigo Denim & Rayon',
        icon: ShieldCheck,
        href: '/products?category=Everyday',
    },
];

export default function Navbar({ overDarkHero = false }: { overDarkHero?: boolean }) {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY =
                window.scrollY ||
                document.documentElement.scrollTop ||
                document.body.scrollTop ||
                0;
            setIsScrolled(currentScrollY > 10);
        };

        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        window.addEventListener('touchmove', handleScroll, { passive: true });
        document.addEventListener('scroll', handleScroll, { passive: true });

        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('touchmove', handleScroll);
            document.removeEventListener('scroll', handleScroll);
        };
    }, []);

    const isSolid = isScrolled || mobileMenuOpen;
    const useLightTextOnTop = overDarkHero && !isSolid;

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 pointer-events-auto ${
                isSolid
                    ? 'bg-[#FAF7F2]/98 border-b border-[#D9CBB6] shadow-[0_8px_28px_rgba(28,25,23,0.08)] dark:bg-[#0D0A0A] dark:border-b dark:border-[#D4AF72]/35 dark:shadow-[0_10px_30px_rgba(0,0,0,0.8)]'
                    : 'bg-transparent border-b border-transparent shadow-none'
            }`}
        >
            {/* TOP ANNOUNCEMENT BAR */}
            <div
                className={`transition-colors duration-300 ${
                    isSolid
                        ? 'bg-[#F2ECE1] border-b border-[#E6DDD0] text-[#5C534A] dark:bg-[#080606] dark:border-b dark:border-white/10 dark:text-[#BFB4A6]'
                        : useLightTextOnTop
                        ? 'bg-transparent text-[#F5EFE6]/90'
                        : 'bg-transparent text-[#5C534A] dark:text-[#BFB4A6]'
                }`}
            >
                <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-10 h-8 sm:h-9 flex items-center justify-between text-[10px] sm:text-[11px]">
                    <div className="flex items-center gap-2 tracking-[0.14em] uppercase font-semibold truncate">
                        <span
                            className={
                                useLightTextOnTop
                                    ? 'text-[#E6C992]'
                                    : 'text-[#A67C37] dark:text-[#D4AF72]'
                            }
                        >
                            Magray Originals
                        </span>
                        <span className="hidden md:inline opacity-60">•</span>
                        <span className="hidden md:inline normal-case tracking-normal font-normal">
                            Heritage Textiles from Srinagar, Kashmir — Suits, Thaan &amp; All Over
                        </span>
                    </div>

                    <div className="flex items-center gap-2.5 sm:gap-4 shrink-0">
                        <a
                            href={`tel:+${BUSINESS_CONTACT.phoneRaw}`}
                            className={`flex items-center gap-1 transition-colors ${
                                useLightTextOnTop
                                    ? 'hover:text-[#E6C992]'
                                    : 'hover:text-[#5A1424] dark:hover:text-[#D4AF72]'
                            }`}
                            title={`Call ${BUSINESS_CONTACT.phoneDisplay}`}
                        >
                            <Phone size={11} className="shrink-0" />
                            <span className="hidden sm:inline">{BUSINESS_CONTACT.phoneDisplay}</span>
                            <span className="sm:hidden font-semibold">Call</span>
                        </a>
                        <span className="opacity-35">|</span>
                        <a
                            href={`mailto:${BUSINESS_CONTACT.email}`}
                            className={`flex items-center gap-1 transition-colors ${
                                useLightTextOnTop
                                    ? 'hover:text-[#E6C992]'
                                    : 'hover:text-[#5A1424] dark:hover:text-[#D4AF72]'
                            }`}
                            title={`Email ${BUSINESS_CONTACT.email}`}
                        >
                            <Mail size={11} className="shrink-0" />
                            <span className="hidden sm:inline">{BUSINESS_CONTACT.email}</span>
                            <span className="sm:hidden font-semibold">Email</span>
                        </a>
                    </div>
                </div>
            </div>

            {/* MAIN NAVBAR */}
            <nav
                className={`bg-transparent transition-all duration-300 ${
                    isScrolled ? 'py-2 sm:py-2.5' : 'py-2.5 sm:py-3.5'
                }`}
            >
                <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-10 flex items-center justify-between gap-2">
                    {/* LOGO */}
                    <Link href="/" className="flex items-center gap-2.5 sm:gap-3 group min-w-0">
                        <div className="relative w-9 h-9 sm:w-11 sm:h-11 rounded-full overflow-hidden border border-[#A67C37]/80 shadow-sm bg-[#110E0D] shrink-0">
                            <Image
                                src="/images/logo.jpg"
                                alt="Magray Textiles Logo"
                                fill
                                sizes="44px"
                                priority
                                className="object-cover object-center"
                            />
                        </div>

                        <div className="flex flex-col min-w-0">
                            <span
                                className={`font-serif text-lg sm:text-2xl font-semibold tracking-[0.06em] uppercase leading-none truncate ${
                                    useLightTextOnTop
                                        ? 'text-[#FAF7F2] drop-shadow-[0_1px_4px_rgba(0,0,0,0.7)]'
                                        : 'text-[#1C1917] dark:text-[#F5EFE6]'
                                }`}
                            >
                                Magray{' '}
                                <span
                                    className={
                                        useLightTextOnTop
                                            ? 'text-[#E6C992]'
                                            : 'text-[#5A1424] dark:text-[#D4AF72]'
                                    }
                                >
                                    Textiles
                                </span>
                            </span>
                            <span
                                className={`text-[8px] sm:text-[9px] font-semibold tracking-[0.22em] uppercase mt-0.5 truncate ${
                                    useLightTextOnTop
                                        ? 'text-[#E6D5C3]'
                                        : 'text-[#8A7E70] dark:text-[#BFB4A6]'
                                }`}
                            >
                                Srinagar • Heritage Weaves
                            </span>
                        </div>
                    </Link>

                    {/* DESKTOP NAVIGATION */}
                    <div className="hidden lg:flex items-center gap-1">
                        {navLinks.map((link) => (
                            <div key={link.name} className="relative group">
                                <Link
                                    href={link.href}
                                    className={`relative flex items-center gap-1 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                                        useLightTextOnTop
                                            ? 'text-[#FAF7F2] hover:text-[#E6C992] drop-shadow-[0_1px_3px_rgba(0,0,0,0.7)]'
                                            : 'text-[#1C1917] hover:text-[#5A1424] dark:text-[#F5EFE6] dark:hover:text-[#D4AF72]'
                                    }`}
                                >
                                    <span>{link.name}</span>
                                    {link.dropdown && <ChevronDown size={13} className="opacity-70 group-hover:rotate-180 transition-transform" />}
                                    <span className="absolute bottom-0 left-4 right-4 h-px bg-[#A67C37] dark:bg-[#D4AF72] scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
                                </Link>

                                {link.dropdown && (
                                    <div className="absolute top-full left-0 pt-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible translate-y-2 group-hover:translate-y-0 transition-all duration-200 w-[390px]">
                                        <div className="bg-[#FAF7F2] dark:bg-[#181312] border border-[#D9CBB6] dark:border-[#D4AF72]/25 shadow-2xl p-3">
                                            <div className="p-3 bg-[#F2ECE1] dark:bg-[#14100F] border border-[#E6DDD0] dark:border-[#D4AF72]/15 mb-2 flex items-center justify-between">
                                                <div>
                                                    <p className="font-serif text-lg font-medium text-[#1C1917] dark:text-[#F5EFE6]">
                                                        Fabric Archive
                                                    </p>
                                                    <p className="text-[11px] text-[#5C534A] dark:text-[#BFB4A6]">
                                                        Suits, Thaan &amp; All Over cuts
                                                    </p>
                                                </div>
                                                <span className="text-[10px] font-bold uppercase tracking-[0.14em] bg-[#5A1424] text-[#FAF7F2] dark:bg-[#D4AF72] dark:text-[#110E0D] px-2.5 py-1">
                                                    18 Fabrics
                                                </span>
                                            </div>

                                            <div className="space-y-0.5">
                                                {featuredCollections.map((item) => {
                                                    const Icon = item.icon;
                                                    return (
                                                        <Link
                                                            key={item.name}
                                                            href={item.href}
                                                            className="flex items-start gap-3 p-2.5 hover:bg-[#F2ECE1] dark:hover:bg-[#1E1816] transition-colors group/item"
                                                        >
                                                            <div className="w-8 h-8 border border-[#D9CBB6] dark:border-[#D4AF72]/25 text-[#5A1424] dark:text-[#D4AF72] flex items-center justify-center shrink-0">
                                                                <Icon size={15} strokeWidth={1.5} />
                                                            </div>
                                                            <div className="flex-1 min-w-0">
                                                                <p className="text-xs font-bold text-[#1C1917] dark:text-[#F5EFE6] group-hover/item:text-[#5A1424] dark:group-hover/item:text-[#D4AF72]">
                                                                    {item.name}
                                                                </p>
                                                                <p className="text-[11px] text-[#5C534A] dark:text-[#BFB4A6] truncate">
                                                                    {item.desc}
                                                                </p>
                                                            </div>
                                                            <ArrowUpRight size={13} className="text-[#8A7E70] mt-0.5" />
                                                        </Link>
                                                    );
                                                })}
                                            </div>

                                            <div className="mt-2 pt-2 border-t border-[#E6DDD0] dark:border-[#D4AF72]/15">
                                                <Link
                                                    href="/products"
                                                    className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.14em] text-[#5A1424] dark:text-[#D4AF72] py-2 px-2 hover:bg-[#F2ECE1] dark:hover:bg-[#1E1816]"
                                                >
                                                    <span>Explore All 18 Fabrics</span>
                                                    <ArrowUpRight size={14} />
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>

                    {/* RIGHT ACTIONS */}
                    <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
                        <div className="hidden lg:flex items-center gap-2.5">
                            <a
                                href={`https://wa.me/${BUSINESS_CONTACT.phoneRaw}?text=${encodeURIComponent(
                                    'Hello Magray Textiles, I would like a fabric quotation.'
                                )}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="WhatsApp Magray Textiles"
                                className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 border text-[11px] font-bold uppercase tracking-[0.14em] transition-colors ${
                                    useLightTextOnTop
                                        ? 'border-white/30 bg-white/10 text-[#FAF7F2] hover:bg-white/20'
                                        : 'border-[#D9CBB6] text-[#1C1917] hover:border-[#25D366] hover:text-[#25D366] dark:border-[#D4AF72]/30 dark:text-[#F5EFE6]'
                                }`}
                            >
                                <MessageCircle size={14} />
                                <span>WhatsApp</span>
                            </a>

                            <Link
                                href="/contact"
                                className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#5A1424] hover:bg-[#3F0D18] text-[#FAF7F2] dark:bg-[#D4AF72] dark:hover:bg-[#E2C28E] dark:text-[#110E0D] text-[11px] font-bold uppercase tracking-[0.14em] transition-colors"
                            >
                                <span>Request Quote</span>
                                <ArrowUpRight size={13} />
                            </Link>
                        </div>

                        <ThemeToggle onDarkSurface={useLightTextOnTop} />

                        <button
                            type="button"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className={`lg:hidden w-9 h-9 sm:w-10 sm:h-10 border flex items-center justify-center transition-colors cursor-pointer ${
                                useLightTextOnTop
                                    ? 'bg-white/10 border-white/25 text-[#FAF7F2]'
                                    : 'bg-[#F2ECE1] border-[#D9CBB6] text-[#1C1917] dark:bg-white/10 dark:border-[#D4AF72]/30 dark:text-[#F5EFE6]'
                            }`}
                            aria-label="Toggle navigation menu"
                        >
                            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
                        </button>
                    </div>
                </div>

                {/* MOBILE MENU */}
                <div
                    className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
                        mobileMenuOpen
                            ? 'max-h-[85vh] opacity-100 border-t border-[#E6DDD0] dark:border-[#D4AF72]/15 mt-2 pt-2 overflow-y-auto'
                            : 'max-h-0 opacity-0 pointer-events-none'
                    }`}
                >
                    <div className="px-3 sm:px-6 pb-6 space-y-1 bg-[#FAF7F2] dark:bg-[#14100F] mx-2 sm:mx-4 mt-2 border border-[#D9CBB6] dark:border-[#D4AF72]/20 shadow-2xl">
                        {navLinks.map((link) => (
                            <div key={link.name}>
                                {link.dropdown ? (
                                    <div>
                                        <button
                                            type="button"
                                            onClick={() => setMobileProductsOpen(!mobileProductsOpen)}
                                            className="w-full flex items-center justify-between px-4 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#1C1917] dark:text-[#F5EFE6] border-b border-[#E6DDD0]/60 dark:border-white/5"
                                        >
                                            <span>{link.name}</span>
                                            <ChevronDown
                                                size={15}
                                                className={`transition-transform ${
                                                    mobileProductsOpen ? 'rotate-180 text-[#A67C37]' : ''
                                                }`}
                                            />
                                        </button>

                                        {mobileProductsOpen && (
                                            <div className="ml-4 pl-3 border-l border-[#A67C37]/50 space-y-1 my-2">
                                                {featuredCollections.map((item) => (
                                                    <Link
                                                        key={item.name}
                                                        href={item.href}
                                                        onClick={() => setMobileMenuOpen(false)}
                                                        className="block px-3 py-2 text-xs text-[#5C534A] dark:text-[#BFB4A6] hover:text-[#5A1424] dark:hover:text-[#D4AF72]"
                                                    >
                                                        {item.name}
                                                    </Link>
                                                ))}
                                                <Link
                                                    href="/products"
                                                    onClick={() => setMobileMenuOpen(false)}
                                                    className="block px-3 py-2 text-xs font-bold text-[#5A1424] dark:text-[#D4AF72]"
                                                >
                                                    All 18 Fabrics Archive →
                                                </Link>
                                            </div>
                                        )}
                                    </div>
                                ) : (
                                    <Link
                                        href={link.href}
                                        onClick={() => setMobileMenuOpen(false)}
                                        className="flex items-center justify-between px-4 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#1C1917] dark:text-[#F5EFE6] border-b border-[#E6DDD0]/60 dark:border-white/5"
                                    >
                                        <span>{link.name}</span>
                                        <ArrowUpRight size={14} className="text-[#A67C37]" />
                                    </Link>
                                )}
                            </div>
                        ))}

                        <div className="pt-4 grid grid-cols-2 gap-2">
                            <a
                                href={`https://wa.me/${BUSINESS_CONTACT.phoneRaw}?text=${encodeURIComponent(
                                    'Hello Magray Textiles, I am interested in your fabrics.'
                                )}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-center gap-1.5 py-3 border border-[#D9CBB6] dark:border-[#D4AF72]/30 text-[#1C1917] dark:text-[#F5EFE6] text-[11px] font-bold uppercase tracking-[0.14em]"
                            >
                                <MessageCircle size={14} />
                                <span>WhatsApp</span>
                            </a>
                            <Link
                                href="/contact"
                                onClick={() => setMobileMenuOpen(false)}
                                className="flex items-center justify-center gap-1.5 py-3 bg-[#5A1424] text-[#FAF7F2] dark:bg-[#D4AF72] dark:text-[#110E0D] text-[11px] font-bold uppercase tracking-[0.14em]"
                            >
                                <span>Quote</span>
                                <ArrowUpRight size={13} />
                            </Link>
                        </div>
                    </div>
                </div>
            </nav>
        </header>
    );
}
