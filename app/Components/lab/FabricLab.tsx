'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
    CheckCircle2,
    AlertTriangle,
    Sparkles,
    Scissors,
    Droplets,
    ArrowLeftRight,
} from 'lucide-react';
import { LAB_FABRICS, type LabFabric } from './labData';

const GROUPS: ('All' | LabFabric['group'])[] = ['All', 'Natural', 'Heritage', 'Synthetic', 'Heavyweight'];

interface FabricLabProps {
    studiedFabrics: string[];
    onStudyFabric: (fabricId: string) => void;
}

export default function FabricLab({ studiedFabrics, onStudyFabric }: FabricLabProps) {
    const [activeGroup, setActiveGroup] = useState<'All' | LabFabric['group']>('All');
    const [selectedId, setSelectedId] = useState<string>(LAB_FABRICS[0].id);
    const [compareMode, setCompareMode] = useState<boolean>(false);
    const [compareBId, setCompareBId] = useState<string>('pashmina');

    const filtered =
        activeGroup === 'All'
            ? LAB_FABRICS
            : LAB_FABRICS.filter((f) => f.group === activeGroup);

    const activeFabric = LAB_FABRICS.find((f) => f.id === selectedId) ?? LAB_FABRICS[0];
    const compareFabric = LAB_FABRICS.find((f) => f.id === compareBId) ?? LAB_FABRICS[7];

    const handleSelect = (id: string) => {
        setSelectedId(id);
        onStudyFabric(id);
    };

    const pct = Math.round((studiedFabrics.length / LAB_FABRICS.length) * 100);

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-white/10 dark:bg-[#0D1323] flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
                <div>
                    <p className="text-[11px] font-black uppercase tracking-[0.2em] text-amber-600 dark:text-amber-400">
                        Interactive Module 03 • Fiber & Weave Identification
                    </p>
                    <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mt-1">
                        Fabric Learning Lab (8 Core Textiles)
                    </h2>
                    <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                        Inspect real macro photography, GSM weight, needle selection, seam allowances, and care guides—or compare any two textiles side by side.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={() => setCompareMode((v) => !v)}
                    className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-black uppercase tracking-wider shrink-0 transition-colors ${
                        compareMode
                            ? 'border-amber-500 bg-amber-500 text-slate-950'
                            : 'border-slate-200 bg-slate-50 text-slate-800 hover:border-amber-500/60 dark:border-white/15 dark:bg-white/5 dark:text-white'
                    }`}
                >
                    <ArrowLeftRight size={14} />
                    <span>{compareMode ? 'Exit Compare' : 'Compare 2 Fabrics'}</span>
                </button>
            </div>

            {/* Filter Tabs + Progress */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 -mx-3.5 px-3.5 sm:mx-0 sm:px-0">
                    {GROUPS.map((g) => (
                        <button
                            key={g}
                            type="button"
                            onClick={() => setActiveGroup(g)}
                            className={`rounded-full px-3.5 py-1.5 text-xs font-bold whitespace-nowrap transition-colors border ${
                                activeGroup === g
                                    ? 'border-amber-500 bg-amber-500/15 text-amber-800 dark:text-amber-300'
                                    : 'border-slate-200 bg-white text-slate-600 hover:text-slate-900 dark:border-white/10 dark:bg-white/5 dark:text-slate-300'
                            }`}
                        >
                            {g}
                        </button>
                    ))}
                </div>
                <div className="flex items-center gap-2 text-xs font-bold text-slate-600 dark:text-slate-300 shrink-0">
                    <span>Studied: {studiedFabrics.length}/{LAB_FABRICS.length}</span>
                    <span className="text-amber-600 dark:text-amber-400">({pct}%)</span>
                </div>
            </div>

            {/* Fabric Swatch Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {filtered.map((fab) => {
                    const isActive = fab.id === activeFabric.id;
                    const isStudied = studiedFabrics.includes(fab.id);
                    return (
                        <button
                            key={fab.id}
                            type="button"
                            onClick={() => handleSelect(fab.id)}
                            className={`group overflow-hidden rounded-2xl border text-left transition-all ${
                                isActive
                                    ? 'border-amber-500 ring-2 ring-amber-500/35 shadow-md bg-white dark:bg-[#0D1323]'
                                    : 'border-slate-200 bg-white hover:border-amber-400/60 dark:border-white/10 dark:bg-[#0D1323]'
                            }`}
                        >
                            <div className="relative aspect-[3/2] w-full overflow-hidden bg-slate-200 dark:bg-slate-800">
                                <Image
                                    src={fab.image}
                                    alt={fab.alt}
                                    fill
                                    sizes="(max-width: 640px) 50vw, 25vw"
                                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                                {isStudied && (
                                    <span className="absolute top-2 right-2 inline-flex items-center justify-center w-6 h-6 rounded-full bg-emerald-500 text-slate-950 shadow">
                                        <CheckCircle2 size={14} />
                                    </span>
                                )}
                                <span className="absolute bottom-2 left-2 rounded-full bg-black/70 px-2 py-0.5 text-[10px] font-bold text-amber-300 backdrop-blur-sm">
                                    {fab.group}
                                </span>
                            </div>
                            <div className="p-3">
                                <p className="text-sm font-black text-slate-900 dark:text-white">{fab.name}</p>
                                <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">{fab.gsm}</p>
                            </div>
                        </button>
                    );
                })}
            </div>

            {/* Side-by-Side Compare View */}
            {compareMode ? (
                <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 dark:border-white/10 dark:bg-[#0D1323] space-y-4 sm:space-y-5">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <h3 className="text-lg font-black text-slate-900 dark:text-white">
                            Side-by-Side Textile Comparison
                        </h3>
                        <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-xs w-full sm:w-auto">
                            <select
                                value={selectedId}
                                onChange={(e) => handleSelect(e.target.value)}
                                className="w-full sm:w-auto rounded-lg border border-slate-300 bg-white px-3 py-2 font-bold text-slate-800 dark:border-white/20 dark:bg-slate-900 dark:text-white text-base sm:text-xs"
                            >
                                {LAB_FABRICS.map((f) => (
                                    <option key={f.id} value={f.id}>{f.name}</option>
                                ))}
                            </select>
                            <span className="font-black text-amber-500 text-center">VS</span>
                            <select
                                value={compareBId}
                                onChange={(e) => {
                                    setCompareBId(e.target.value);
                                    onStudyFabric(e.target.value);
                                }}
                                className="w-full sm:w-auto rounded-lg border border-slate-300 bg-white px-3 py-2 font-bold text-slate-800 dark:border-white/20 dark:bg-slate-900 dark:text-white text-base sm:text-xs"
                            >
                                {LAB_FABRICS.map((f) => (
                                    <option key={f.id} value={f.id}>{f.name}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 sm:hidden">
                        Swipe table sideways to compare all properties →
                    </p>
                    <div className="overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0">
                        <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[540px]">
                            <thead>
                                <tr className="border-b border-slate-200 dark:border-white/10">
                                    <th className="py-3 pr-4 font-black uppercase text-[11px] tracking-wider text-slate-500 dark:text-slate-400 w-36">
                                        Property
                                    </th>
                                    <th className="py-3 px-4 font-black text-amber-700 dark:text-amber-400">{activeFabric.name}</th>
                                    <th className="py-3 pl-4 font-black text-sky-700 dark:text-sky-400">{compareFabric.name}</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-200 dark:divide-white/10">
                                {[
                                    ['Weight (GSM)', activeFabric.gsm, compareFabric.gsm],
                                    ['Weave Structure', activeFabric.weave, compareFabric.weave],
                                    ['Surface Texture', activeFabric.texture, compareFabric.texture],
                                    ['Recommended Needle', activeFabric.needleSize, compareFabric.needleSize],
                                    ['Best Stitch', activeFabric.stitchType, compareFabric.stitchType],
                                    ['Stitch Length', activeFabric.stitchLength, compareFabric.stitchLength],
                                    ['Seam Allowance', activeFabric.seamAllowance, compareFabric.seamAllowance],
                                    ['Thread Choice', activeFabric.threadType, compareFabric.threadType],
                                    ['Care Method', activeFabric.care, compareFabric.care],
                                ].map(([label, a, b]) => (
                                    <tr key={label}>
                                        <td className="py-3 pr-4 font-bold text-slate-700 dark:text-slate-300">{label}</td>
                                        <td className="py-3 px-4 text-slate-600 dark:text-slate-200">{a}</td>
                                        <td className="py-3 pl-4 text-slate-600 dark:text-slate-200">{b}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            ) : (
                /* Detailed Single Fabric Workshop Panel */
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 rounded-2xl border border-slate-200 bg-white overflow-hidden dark:border-white/10 dark:bg-[#0D1323]">
                    <div className="lg:col-span-5 relative min-h-[220px] sm:min-h-[300px] lg:min-h-[380px] bg-slate-900">
                        <Image
                            src={activeFabric.image}
                            alt={activeFabric.alt}
                            fill
                            sizes="(max-width: 1024px) 100vw, 42vw"
                            className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                        <div className="absolute bottom-4 left-4 right-4 text-white">
                            <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/90 px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-slate-950">
                                <Sparkles size={11} />
                                {activeFabric.group} Textile
                            </span>
                            <h3 className="text-3xl font-black mt-2">{activeFabric.name}</h3>
                            <p className="text-xs text-slate-200 mt-1">{activeFabric.weave} • {activeFabric.gsm}</p>
                        </div>
                    </div>

                    <div className="lg:col-span-7 p-4 sm:p-6 space-y-4 sm:space-y-5">
                        <div className="space-y-2">
                            <p className="text-xs font-black uppercase tracking-wider text-amber-600 dark:text-amber-400">
                                Characteristics & Texture
                            </p>
                            <p className="text-sm font-semibold text-slate-900 dark:text-white">{activeFabric.texture}</p>
                            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{activeFabric.characteristics}</p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {[
                                { label: 'Needle Size', value: activeFabric.needleSize },
                                { label: 'Recommended Stitch', value: activeFabric.stitchType },
                                { label: 'Stitch Length', value: activeFabric.stitchLength },
                                { label: 'Seam Allowance', value: activeFabric.seamAllowance },
                                { label: 'Thread Choice', value: activeFabric.threadType },
                                { label: 'Common Applications', value: activeFabric.applications },
                            ].map((spec) => (
                                <div
                                    key={spec.label}
                                    className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-white/10 dark:bg-white/5"
                                >
                                    <p className="text-[10px] font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1">
                                        <Scissors size={11} className="text-amber-500" />
                                        {spec.label}
                                    </p>
                                    <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white mt-1">
                                        {spec.value}
                                    </p>
                                </div>
                            ))}
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div className="rounded-xl border border-sky-500/25 bg-sky-500/5 p-3.5 space-y-1">
                                <p className="text-xs font-black text-sky-700 dark:text-sky-300 flex items-center gap-1.5">
                                    <Droplets size={14} /> Care Instructions
                                </p>
                                <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed">{activeFabric.care}</p>
                            </div>
                            <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-3.5 space-y-1">
                                <p className="text-xs font-black text-amber-800 dark:text-amber-300 flex items-center gap-1.5">
                                    <AlertTriangle size={14} /> Common Pitfall
                                </p>
                                <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed">{activeFabric.pitfall}</p>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
