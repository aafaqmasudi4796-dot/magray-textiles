import type { Metadata } from 'next';
import React from 'react';
import Navbar from '../Components/Navbar';
import ProductsSection from '../Components/products';
import Footer from '../Components/Footer';
import { absoluteUrl } from '../lib/siteConfig';

export const metadata: Metadata = {
    title: 'Fabric Archive (18 Textiles) | Magray Textiles',
    description:
        'Explore our complete archive of 18 curated fabrics — Cotton, Linen, Silk, Wool, Check, Organza, Crepe, Denim, Khadi, Velvet, Makhmal, and more. Quotation upon request.',
    alternates: { canonical: absoluteUrl('/products') },
    openGraph: {
        title: 'Fabric Archive (18 Textiles) | Magray Textiles',
        description:
            'Explore 18 curated natural, sheer, tailored, and festive textiles from Srinagar, Kashmir. Quotation upon request.',
        url: absoluteUrl('/products'),
    },
};

export default function ProductsPage() {
    return (
        <main className="min-h-screen bg-[#FAF7F2] text-[#1C1917] dark:bg-[#110E0D] dark:text-[#F5EFE6] flex flex-col justify-between transition-colors duration-300">
            <div>
                <Navbar />
                <div className="bg-[#F2ECE1] dark:bg-[#181312] border-b border-[#E6DDD0] dark:border-[#D4AF72]/15 pt-28 sm:pt-32 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-10 text-center transition-colors duration-300">
                    <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#A67C37] dark:text-[#D4AF72]">
                        Suits • Thaan • All Over
                    </p>
                    <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight mt-2 text-[#1C1917] dark:text-[#F5EFE6]">
                        The Fabric Archive
                    </h1>
                    <div className="w-16 h-px bg-[#A67C37] mx-auto mt-4 mb-4" />
                    <p className="text-[#5C534A] dark:text-[#BFB4A6] text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
                        18 curated textiles — from breathable Cotton, Linen, and Khadi to classic Checks, Denim, Organza, Crepe, bridal Silk, and Kashmiri Makhmal. No prices displayed; request a personal quotation on any fabric.
                    </p>
                </div>
                <ProductsSection compactHeading />
            </div>
            <Footer />
        </main>
    );
}
