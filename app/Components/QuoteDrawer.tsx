'use client';

import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import EnquiryForm, { type EnquiryType } from './EnquiryForm';

interface QuoteDrawerProps {
    isOpen: boolean;
    onClose: () => void;
    productName?: string;
    enquiryType?: EnquiryType;
}

export default function QuoteDrawer({
    isOpen,
    onClose,
    productName = 'Cotton',
    enquiryType = 'Single Order Quote',
}: QuoteDrawerProps) {
    useEffect(() => {
        if (!isOpen) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };
        document.body.style.overflow = 'hidden';
        window.addEventListener('keydown', onKey);
        return () => {
            document.body.style.overflow = '';
            window.removeEventListener('keydown', onKey);
        };
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 z-[70] flex justify-end"
            role="dialog"
            aria-modal="true"
            aria-label="Request a Quotation"
        >
            <div
                className="fixed inset-0 bg-black/55 backdrop-blur-xs transition-opacity"
                onClick={onClose}
            />
            <div className="relative z-10 w-full max-w-lg h-full bg-[#FAF7F2] dark:bg-[#14100F] border-l border-[#D9CBB6] dark:border-[#D4AF72]/20 shadow-2xl overflow-y-auto p-6 sm:p-8 flex flex-col">
                <div className="flex items-start justify-between gap-4 pb-5 mb-6 border-b border-[#E6DDD0] dark:border-[#D4AF72]/15">
                    <div>
                        <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#A67C37] dark:text-[#D4AF72]">
                            Magray Textiles • Private Quotation
                        </p>
                        <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#1C1917] dark:text-[#F5EFE6] mt-1">
                            Request a Quote
                        </h2>
                        <p className="text-xs text-[#5C534A] dark:text-[#BFB4A6] mt-1">
                            No prices are listed online. Receive tailored availability and meterage pricing directly from Srinagar.
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close quotation panel"
                        className="w-9 h-9 border border-[#D9CBB6] dark:border-[#D4AF72]/30 flex items-center justify-center text-[#1C1917] dark:text-[#F5EFE6] hover:bg-[#5A1424] hover:text-white hover:border-[#5A1424] transition-colors shrink-0 cursor-pointer"
                    >
                        <X size={18} />
                    </button>
                </div>

                <EnquiryForm
                    key={`${productName}-${enquiryType}`}
                    compact
                    defaultProduct={productName}
                    defaultEnquiryType={enquiryType}
                />
            </div>
        </div>
    );
}
