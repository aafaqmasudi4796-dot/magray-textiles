'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
    CheckCircle2,
    ChevronLeft,
    ChevronRight,
    Sparkles,
    Clock,
    Compass,
    Hammer,
} from 'lucide-react';
import { KASHMIRI_EMBROIDERIES } from './labData';

interface KashmiriEmbroideryLabProps {
    completedEmbroideries: string[];
    onCompleteEmbroidery: (id: string) => void;
}

export default function KashmiriEmbroideryLab({
    completedEmbroideries,
    onCompleteEmbroidery,
}: KashmiriEmbroideryLabProps) {
    const [selectedId, setSelectedId] = useState<string>(KASHMIRI_EMBROIDERIES[0].id);
    const [stepIdx, setStepIdx] = useState<number>(0);

    const active =
        KASHMIRI_EMBROIDERIES.find((m) => m.id === selectedId) ?? KASHMIRI_EMBROIDERIES[0];
    const currentStep = active.steps[stepIdx] ?? active.steps[0];
    const isCompleted = completedEmbroideries.includes(active.id);

    const handleSelectModule = (id: string) => {
        setSelectedId(id);
        setStepIdx(0);
    };

    const pct = Math.round(
        (completedEmbroideries.length / KASHMIRI_EMBROIDERIES.length) * 100
    );

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-white/10 dark:bg-[#0D1323] flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
                <div>
                    <p className="text-[11px] font-black uppercase tracking-[0.2em] text-amber-600 dark:text-amber-400">
                        Interactive Module 04 • Cultural Heritage Studio
                    </p>
                    <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mt-1">
                        Kashmiri Traditional Embroidery Lab
                    </h2>
                    <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                        Step through authentic Sozni, Aari, Tilla, Kashida, and classic Kashmiri visual motifs with documentary photography and artisan techniques.
                    </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-300 shrink-0">
                    <CheckCircle2 size={14} />
                    Practiced: {completedEmbroideries.length}/{KASHMIRI_EMBROIDERIES.length} ({pct}%)
                </span>
            </div>

            {/* Technique Selector Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 sm:gap-3">
                {KASHMIRI_EMBROIDERIES.map((mod) => {
                    const isActive = mod.id === active.id;
                    const done = completedEmbroideries.includes(mod.id);
                    return (
                        <button
                            key={mod.id}
                            type="button"
                            onClick={() => handleSelectModule(mod.id)}
                            className={`group overflow-hidden rounded-2xl border text-left transition-all ${
                                isActive
                                    ? 'border-amber-500 ring-2 ring-amber-500/30 bg-white dark:bg-[#0D1323]'
                                    : 'border-slate-200 bg-white hover:border-amber-400/50 dark:border-white/10 dark:bg-[#0D1323]'
                            }`}
                        >
                            <div className="relative aspect-[3/2] w-full overflow-hidden bg-slate-800">
                                <Image
                                    src={mod.image}
                                    alt={mod.alt}
                                    fill
                                    sizes="(max-width: 640px) 50vw, 20vw"
                                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                                {done && (
                                    <span className="absolute top-2 right-2 w-6 h-6 rounded-full bg-emerald-500 text-slate-950 flex items-center justify-center shadow">
                                        <CheckCircle2 size={13} />
                                    </span>
                                )}
                            </div>
                            <div className="p-2.5">
                                <p className="text-xs font-black text-slate-900 dark:text-white line-clamp-1">
                                    {mod.name.replace('Kashmiri ', '').replace(' Embroidery', '')}
                                </p>
                                <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                                    {mod.originLabel.split('•')[0]}
                                </p>
                            </div>
                        </button>
                    );
                })}
            </div>

            {/* Active Module Detail */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                {/* Authentic Photographic Reference */}
                <div className="lg:col-span-5 relative min-h-[250px] sm:min-h-[300px] rounded-2xl overflow-hidden border border-slate-200 dark:border-white/10 bg-slate-900 shadow-sm">
                    <Image
                        src={active.image}
                        alt={active.alt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 42vw"
                        className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                    <div className="absolute bottom-5 left-5 right-5 text-white space-y-2">
                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/90 px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-slate-950">
                            <Sparkles size={11} />
                            {active.originLabel}
                        </span>
                        <h3 className="text-2xl sm:text-3xl font-black leading-tight">{active.name}</h3>
                        <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">{active.summary}</p>
                    </div>
                </div>

                {/* Specs + Interactive Step-by-Step Artisan Demonstration */}
                <div className="lg:col-span-7 flex flex-col gap-4">
                    {/* Craft Specs */}
                    <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-white/10 dark:bg-[#0D1323] space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-white/10 dark:bg-white/5">
                                <p className="font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1">
                                    <Hammer size={12} className="text-amber-500" /> Primary Tool
                                </p>
                                <p className="font-bold text-slate-900 dark:text-white mt-1">{active.primaryTool}</p>
                            </div>
                            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-white/10 dark:bg-white/5">
                                <p className="font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1">
                                    <Clock size={12} className="text-amber-500" /> Artisan Time
                                </p>
                                <p className="font-bold text-slate-900 dark:text-white mt-1">{active.typicalTime}</p>
                            </div>
                            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-white/10 dark:bg-white/5">
                                <p className="font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1">
                                    <Compass size={12} className="text-amber-500" /> Fabric Pairing
                                </p>
                                <p className="font-bold text-slate-900 dark:text-white mt-1">{active.fabricPairing}</p>
                            </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                            <div className="flex flex-wrap gap-1.5">
                                {active.signatureMotifs.map((m) => (
                                    <span
                                        key={m}
                                        className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-[11px] font-bold text-amber-800 dark:text-amber-300"
                                    >
                                        {m}
                                    </span>
                                ))}
                            </div>
                            <span className="text-[11px] text-slate-500 dark:text-slate-400">
                                {active.stitchAnatomy}
                            </span>
                        </div>
                    </div>

                    {/* Step-by-Step Demonstration Stepper */}
                    <div className="flex-1 rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 dark:border-white/10 dark:bg-[#0D1323] flex flex-col justify-between space-y-4 sm:space-y-5">
                        <div className="space-y-4">
                            <div className="flex items-center justify-between gap-3">
                                <p className="text-xs font-black uppercase tracking-[0.18em] text-amber-600 dark:text-amber-400">
                                    Step-by-Step Demonstration ({stepIdx + 1} / {active.steps.length})
                                </p>
                                <div className="flex gap-1.5">
                                    {active.steps.map((_, i) => (
                                        <button
                                            key={i}
                                            type="button"
                                            onClick={() => setStepIdx(i)}
                                            aria-label={`Jump to step ${i + 1}`}
                                            className={`h-2 rounded-full transition-all ${
                                                i === stepIdx
                                                    ? 'w-7 bg-amber-500'
                                                    : i < stepIdx
                                                    ? 'w-2.5 bg-emerald-500'
                                                    : 'w-2.5 bg-slate-300 dark:bg-white/20'
                                            }`}
                                        />
                                    ))}
                                </div>
                            </div>

                            <div className="rounded-2xl border border-amber-500/25 bg-gradient-to-br from-amber-500/10 via-transparent to-sky-500/5 p-5 space-y-2.5">
                                <h4 className="text-lg font-black text-slate-900 dark:text-white">
                                    {currentStep.title}
                                </h4>
                                <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                                    {currentStep.detail}
                                </p>
                                <p className="text-xs font-bold text-amber-800 dark:text-amber-300 pt-1">
                                    Tool Used: <span className="font-semibold text-slate-700 dark:text-slate-300">{currentStep.tool}</span>
                                </p>
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-2.5 pt-2 border-t border-slate-200 dark:border-white/10">
                            <div className="flex items-center gap-2 w-full sm:w-auto">
                                <button
                                    type="button"
                                    onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
                                    disabled={stepIdx === 0}
                                    className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-bold text-slate-700 disabled:opacity-40 dark:border-white/15 dark:bg-white/5 dark:text-white touch-manipulation"
                                >
                                    <ChevronLeft size={14} /> Prev
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        const next = Math.min(active.steps.length - 1, stepIdx + 1);
                                        setStepIdx(next);
                                        if (next === active.steps.length - 1) {
                                            onCompleteEmbroidery(active.id);
                                        }
                                    }}
                                    disabled={stepIdx === active.steps.length - 1}
                                    className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1 rounded-xl bg-slate-900 px-3.5 py-2.5 text-xs font-bold text-white disabled:opacity-40 dark:bg-white dark:text-slate-950 touch-manipulation"
                                >
                                    Next Step <ChevronRight size={14} />
                                </button>
                            </div>

                            <button
                                type="button"
                                onClick={() => onCompleteEmbroidery(active.id)}
                                className={`w-full sm:w-auto inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-black uppercase tracking-wider transition-colors touch-manipulation ${
                                    isCompleted
                                        ? 'bg-emerald-500/15 text-emerald-700 border border-emerald-500/40 dark:text-emerald-300'
                                        : 'bg-amber-500 hover:bg-amber-400 text-slate-950'
                                }`}
                            >
                                <CheckCircle2 size={14} />
                                <span>{isCompleted ? 'Technique Practiced' : 'Mark Practiced'}</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
