'use client';

import React, { useState } from 'react';
import {
    CheckCircle2,
    AlertTriangle,
    Sparkles,
    Eye,
    EyeOff,
    Wrench,
    Info,
    Layers,
} from 'lucide-react';
import { MACHINE_PARTS, type MachinePart } from './labData';

interface DiagramProps {
    activePartId?: string | null;
    inspectedIds?: string[];
    highlightCorrectId?: string | null;
    highlightWrongId?: string | null;
    showLabels?: boolean;
    showThreadPath?: boolean;
    quizMode?: boolean;
    onSelectPart: (partId: string) => void;
}

export function SewingMachineDiagram({
    activePartId,
    inspectedIds = [],
    highlightCorrectId = null,
    highlightWrongId = null,
    showLabels = true,
    showThreadPath = false,
    quizMode = false,
    onSelectPart,
}: DiagramProps) {
    return (
        <div className="relative w-full overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-b from-slate-50 to-slate-100/90 dark:border-white/10 dark:from-[#0B1222] dark:to-[#070C18]">
            <svg
                viewBox="0 0 760 480"
                className="w-full h-auto block select-none"
                role="img"
                aria-label="Interactive labeled sewing machine schematic diagram"
            >
                <defs>
                    <linearGradient id="smBodyGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#F8FAFC" />
                        <stop offset="55%" stopColor="#E2E8F0" />
                        <stop offset="100%" stopColor="#CBD5E1" />
                    </linearGradient>
                    <linearGradient id="smBodyDarkGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#1E293B" />
                        <stop offset="55%" stopColor="#162033" />
                        <stop offset="100%" stopColor="#0F172A" />
                    </linearGradient>
                    <linearGradient id="smMetalGrad" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#F1F5F9" />
                        <stop offset="50%" stopColor="#94A3B8" />
                        <stop offset="100%" stopColor="#475569" />
                    </linearGradient>
                    <linearGradient id="smGoldGrad" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#F59E0B" />
                        <stop offset="100%" stopColor="#D97706" />
                    </linearGradient>
                    <linearGradient id="smBedGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#334155" />
                        <stop offset="100%" stopColor="#0F172A" />
                    </linearGradient>
                    <pattern id="smGrid" width="24" height="24" patternUnits="userSpaceOnUse">
                        <path
                            d="M 24 0 L 0 0 0 24"
                            fill="none"
                            stroke="currentColor"
                            strokeOpacity="0.06"
                            strokeWidth="1"
                        />
                    </pattern>
                </defs>

                {/* Subtle Blueprint Grid */}
                <rect
                    x="0"
                    y="0"
                    width="760"
                    height="480"
                    fill="url(#smGrid)"
                    className="text-slate-600 dark:text-slate-400"
                />

                {/* Tabletop Baseline */}
                <line
                    x1="40"
                    y1="398"
                    x2="720"
                    y2="398"
                    stroke="currentColor"
                    strokeOpacity="0.2"
                    strokeWidth="2"
                    strokeDasharray="6 6"
                    className="text-slate-500 dark:text-slate-400"
                />

                {/* Power Cord to Foot Pedal */}
                <path
                    d="M 592 365 C 635 365, 622 418, 636 420"
                    fill="none"
                    stroke="#475569"
                    strokeWidth="4"
                    strokeLinecap="round"
                />

                {/* Foot Pedal Base */}
                <g>
                    <path
                        d="M 628 430 L 692 430 L 698 438 L 622 438 Z"
                        fill="#1E293B"
                        stroke="#475569"
                        strokeWidth="1.5"
                    />
                    <path
                        d="M 632 426 L 686 406 C 691 404, 696 408, 694 414 L 688 430 L 632 430 Z"
                        fill="#334155"
                        stroke="#94A3B8"
                        strokeWidth="1.5"
                    />
                    <line x1="646" y1="421" x2="679" y2="409" stroke="#64748B" strokeWidth="1.5" />
                    <line x1="650" y1="426" x2="682" y2="414" stroke="#64748B" strokeWidth="1.5" />
                </g>

                {/* Handwheel (Right Side) */}
                <g>
                    <rect x="572" y="158" width="24" height="34" rx="4" fill="url(#smMetalGrad)" />
                    <ellipse
                        cx="615"
                        cy="175"
                        rx="22"
                        ry="48"
                        fill="#0F172A"
                        stroke="#94A3B8"
                        strokeWidth="3"
                    />
                    <ellipse
                        cx="615"
                        cy="175"
                        rx="12"
                        ry="32"
                        fill="#1E293B"
                        stroke="#64748B"
                        strokeWidth="1.5"
                    />
                    <ellipse cx="615" cy="175" rx="6" ry="12" fill="url(#smGoldGrad)" />
                    {/* Rotation hint arrow */}
                    <path
                        d="M 642 152 A 28 42 0 0 1 642 198"
                        fill="none"
                        stroke="#F59E0B"
                        strokeWidth="2"
                        strokeDasharray="3 3"
                    />
                    <polygon points="638,198 646,193 644,203" fill="#F59E0B" />
                </g>

                {/* Spool Pin & Thread Spool */}
                <g>
                    <rect x="502" y="88" width="6" height="58" rx="3" fill="url(#smMetalGrad)" />
                    <rect x="488" y="96" width="34" height="38" rx="4" fill="#D97706" stroke="#92400E" strokeWidth="1.5" />
                    {[103, 109, 115, 121, 127].map((yy) => (
                        <line key={yy} x1="489" y1={yy} x2="521" y2={yy} stroke="#FCD34D" strokeWidth="1" strokeOpacity="0.65" />
                    ))}
                    <rect x="485" y="91" width="40" height="6" rx="2" fill="#334155" />
                    <rect x="485" y="133" width="40" height="6" rx="2" fill="#334155" />
                </g>

                {/* Main Sewing Machine Body (Arm + Pillar + Bed) */}
                <path
                    d="
                        M 162 142
                        C 162 126, 176 118, 198 118
                        L 280 118
                        C 302 118, 330 138, 390 138
                        L 556 138
                        C 574 138, 586 150, 586 168
                        L 586 332
                        C 596 334, 600 342, 600 352
                        L 600 388
                        C 600 395, 594 398, 586 398
                        L 152 398
                        C 142 398, 136 392, 136 382
                        L 136 352
                        C 136 344, 144 338, 156 338
                        L 432 338
                        C 452 338, 466 324, 466 302
                        L 466 238
                        C 466 218, 452 206, 430 206
                        L 292 206
                        C 272 206, 260 218, 260 242
                        L 260 266
                        C 260 278, 250 286, 236 286
                        L 172 286
                        C 162 286, 162 276, 162 264
                        Z
                    "
                    fill="url(#smBodyGrad)"
                    stroke="#64748B"
                    strokeWidth="2.5"
                    className="dark:hidden"
                />
                <path
                    d="
                        M 162 142
                        C 162 126, 176 118, 198 118
                        L 280 118
                        C 302 118, 330 138, 390 138
                        L 556 138
                        C 574 138, 586 150, 586 168
                        L 586 332
                        C 596 334, 600 342, 600 352
                        L 600 388
                        C 600 395, 594 398, 586 398
                        L 152 398
                        C 142 398, 136 392, 136 382
                        L 136 352
                        C 136 344, 144 338, 156 338
                        L 432 338
                        C 452 338, 466 324, 466 302
                        L 466 238
                        C 466 218, 452 206, 430 206
                        L 292 206
                        C 272 206, 260 218, 260 242
                        L 260 266
                        C 260 278, 250 286, 236 286
                        L 172 286
                        C 162 286, 162 276, 162 264
                        Z
                    "
                    fill="url(#smBodyDarkGrad)"
                    stroke="#475569"
                    strokeWidth="2.5"
                    className="hidden dark:block"
                />

                {/* Decorative Luxury Brand Stripe */}
                <path
                    d="M 284 166 L 560 166"
                    stroke="url(#smGoldGrad)"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeOpacity="0.85"
                />
                <text
                    x="375"
                    y="190"
                    textAnchor="middle"
                    className="fill-slate-600 dark:fill-amber-300/90 text-[11px] font-black tracking-[0.28em]"
                >
                    MAGRAY STUDIO
                </text>

                {/* Thread Take-Up Lever */}
                <path
                    d="M 205 144 L 222 104"
                    stroke="url(#smMetalGrad)"
                    strokeWidth="5"
                    strokeLinecap="round"
                />
                <circle cx="222" cy="104" r="5" fill="#F8FAFC" stroke="#475569" strokeWidth="1.5" />

                {/* Thread Tension Dial */}
                <g>
                    <circle cx="205" cy="192" r="21" fill="#1E293B" stroke="#94A3B8" strokeWidth="2" />
                    <circle cx="205" cy="192" r="14" fill="#334155" stroke="#F59E0B" strokeWidth="2" />
                    <line x1="205" y1="178" x2="205" y2="185" stroke="#FCD34D" strokeWidth="2" />
                    <text
                        x="205"
                        y="196"
                        textAnchor="middle"
                        className="fill-white text-[10px] font-bold"
                    >
                        4
                    </text>
                </g>

                {/* Stitch Selector Panel */}
                <g>
                    <rect
                        x="472"
                        y="206"
                        width="82"
                        height="58"
                        rx="10"
                        fill="#0F172A"
                        stroke="#475569"
                        strokeWidth="1.5"
                    />
                    <circle cx="513" cy="235" r="20" fill="#1E293B" stroke="#F59E0B" strokeWidth="2" />
                    <line x1="513" y1="217" x2="513" y2="226" stroke="#FCD34D" strokeWidth="2.5" strokeLinecap="round" />
                    {/* Tiny stitch icons around selector */}
                    <path d="M 479 220 L 486 220" stroke="#38BDF8" strokeWidth="1.5" strokeDasharray="2 1" />
                    <path d="M 478 238 L 482 232 L 486 238" fill="none" stroke="#38BDF8" strokeWidth="1.5" />
                    <path d="M 540 220 L 545 220 M 541 224 L 546 224" stroke="#38BDF8" strokeWidth="1.5" />
                    <path d="M 538 238 Q 542 231, 546 238" fill="none" stroke="#38BDF8" strokeWidth="1.5" />
                </g>

                {/* Reverse Lever */}
                <rect x="492" y="280" width="42" height="18" rx="6" fill="#D97706" stroke="#92400E" strokeWidth="1.5" />
                <text x="513" y="292" textAnchor="middle" className="fill-slate-950 text-[8px] font-black">
                    REV
                </text>

                {/* Needle Bar & Needle */}
                <rect x="188" y="264" width="8" height="32" rx="2" fill="url(#smMetalGrad)" />
                <polygon points="190,296 194,296 192,340" fill="#CBD5E1" stroke="#475569" strokeWidth="0.8" />

                {/* Presser Foot Bar & Presser Foot */}
                <rect x="201" y="264" width="6" height="62" rx="2" fill="url(#smMetalGrad)" />
                <path
                    d="M 178 334 L 222 334 L 226 326 L 218 326 L 214 330 L 182 330 Z"
                    fill="#E2E8F0"
                    stroke="#475569"
                    strokeWidth="1.5"
                />

                {/* Throat Plate & Fabric Strip under foot */}
                <rect x="148" y="338" width="175" height="7" rx="2" fill="url(#smMetalGrad)" />
                {/* Feed Dog Teeth */}
                {[178, 185, 192, 199, 206].map((tx) => (
                    <polygon key={tx} points={`${tx},345 ${tx + 4},345 ${tx + 2},339`} fill="#0F172A" />
                ))}

                {/* Cutaway Bobbin & Bobbin Case Window */}
                <rect
                    x="228"
                    y="347"
                    width="92"
                    height="42"
                    rx="8"
                    fill="url(#smBedGrad)"
                    stroke="#64748B"
                    strokeWidth="1.5"
                />
                {/* Bobbin Case Outer Ring */}
                <circle cx="274" cy="368" r="18" fill="#1E293B" stroke="#94A3B8" strokeWidth="2.5" />
                {/* Bobbin Spool */}
                <circle cx="274" cy="368" r="11" fill="#D97706" stroke="#FDE68A" strokeWidth="1.5" />
                <circle cx="274" cy="368" r="4" fill="#0F172A" />
                {/* Bobbin Case tension spring tab */}
                <path d="M 290 356 L 298 352 L 301 364" fill="none" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" />

                {/* Optional Animated Thread Path Overlay */}
                {showThreadPath && (
                    <g>
                        {/* Upper Thread Path */}
                        <path
                            d="M 505 112 L 330 112 L 222 104 L 205 144 L 205 192 L 192 264 L 192 336"
                            fill="none"
                            stroke="#F59E0B"
                            strokeWidth="3"
                            strokeDasharray="8 6"
                            strokeLinecap="round"
                        >
                            <animate
                                attributeName="stroke-dashoffset"
                                from="28"
                                to="0"
                                dur="1.1s"
                                repeatCount="indefinite"
                            />
                        </path>
                        {/* Lower Bobbin Thread Path */}
                        <path
                            d="M 274 368 L 294 356 L 250 342 L 192 340"
                            fill="none"
                            stroke="#38BDF8"
                            strokeWidth="3"
                            strokeDasharray="6 5"
                            strokeLinecap="round"
                        >
                            <animate
                                attributeName="stroke-dashoffset"
                                from="22"
                                to="0"
                                dur="1.1s"
                                repeatCount="indefinite"
                            />
                        </path>
                        {/* Legend */}
                        <g transform="translate(26, 20)">
                            <rect x="0" y="0" width="235" height="44" rx="10" fill="#0F172A" fillOpacity="0.88" stroke="#475569" />
                            <line x1="14" y1="16" x2="40" y2="16" stroke="#F59E0B" strokeWidth="3" strokeDasharray="5 3" />
                            <text x="48" y="20" className="fill-amber-300 text-[10px] font-bold">Upper Thread Path</text>
                            <line x1="14" y1="31" x2="40" y2="31" stroke="#38BDF8" strokeWidth="3" strokeDasharray="5 3" />
                            <text x="48" y="35" className="fill-sky-300 text-[10px] font-bold">Bobbin Lockstitch Path</text>
                        </g>
                    </g>
                )}

                {/* Interactive Hotspot Pins + Leader Lines */}
                {MACHINE_PARTS.map((part, idx) => {
                    const isActive = activePartId === part.id;
                    const isInspected = inspectedIds.includes(part.id);
                    const isCorrect = highlightCorrectId === part.id;
                    const isWrong = highlightWrongId === part.id;

                    const pinFill = isWrong
                        ? '#EF4444'
                        : isCorrect
                        ? '#10B981'
                        : isActive
                        ? '#F59E0B'
                        : isInspected
                        ? '#0284C7'
                        : '#0F172A';

                    const pinStroke = isWrong
                        ? '#FCA5A5'
                        : isCorrect
                        ? '#A7F3D0'
                        : isActive
                        ? '#FEF3C7'
                        : '#F8FAFC';

                    // Keep labels hidden in quiz mode so user identifies by sight
                    const showThisLabel = showLabels && !quizMode;

                    return (
                        <g
                            key={part.id}
                            className="cursor-pointer group"
                            onClick={() => onSelectPart(part.id)}
                            role="button"
                            tabIndex={0}
                            aria-label={quizMode ? `Machine component ${idx + 1}` : part.name}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                    e.preventDefault();
                                    onSelectPart(part.id);
                                }
                            }}
                        >
                            {showThisLabel && (
                                <>
                                    <line
                                        x1={part.x}
                                        y1={part.y}
                                        x2={part.labelX}
                                        y2={part.labelY}
                                        stroke={isActive ? '#F59E0B' : '#64748B'}
                                        strokeWidth={isActive ? 2 : 1.25}
                                        strokeDasharray={isActive ? 'none' : '3 3'}
                                    />
                                    <g transform={`translate(${part.labelX}, ${part.labelY})`}>
                                        <rect
                                            x="-54"
                                            y="-13"
                                            width="108"
                                            height="24"
                                            rx="12"
                                            fill={isActive ? '#F59E0B' : '#0F172A'}
                                            fillOpacity={isActive ? 1 : 0.88}
                                            stroke={isActive ? '#FEF3C7' : isInspected ? '#38BDF8' : '#64748B'}
                                            strokeWidth={isActive ? 2 : 1}
                                        />
                                        <text
                                            x="0"
                                            y="3"
                                            textAnchor="middle"
                                            className={`text-[10px] font-bold ${
                                                isActive ? 'fill-slate-950' : 'fill-white'
                                            }`}
                                        >
                                            {part.name.length > 15 ? part.name.replace('Thread ', '').replace(' Selector', ' Dial') : part.name}
                                        </text>
                                    </g>
                                </>
                            )}

                            {/* Pulsing Ring when active */}
                            {(isActive || isCorrect || isWrong) && (
                                <circle
                                    cx={part.x}
                                    cy={part.y}
                                    r="18"
                                    fill="none"
                                    stroke={isWrong ? '#EF4444' : isCorrect ? '#10B981' : '#F59E0B'}
                                    strokeWidth="2.5"
                                    opacity="0.65"
                                >
                                    <animate
                                        attributeName="r"
                                        values="12;23;12"
                                        dur="1.6s"
                                        repeatCount="indefinite"
                                    />
                                    <animate
                                        attributeName="opacity"
                                        values="0.85;0.1;0.85"
                                        dur="1.6s"
                                        repeatCount="indefinite"
                                    />
                                </circle>
                            )}

                            {/* Hotspot Pin */}
                            <circle
                                cx={part.x}
                                cy={part.y}
                                r={quizMode ? 17 : 14}
                                fill={pinFill}
                                stroke={pinStroke}
                                strokeWidth="2.4"
                                className="transition-transform duration-150 group-hover:scale-110"
                                style={{ transformOrigin: `${part.x}px ${part.y}px` }}
                            />
                            <text
                                x={part.x}
                                y={part.y + 4}
                                textAnchor="middle"
                                className="fill-white text-[12px] font-black pointer-events-none"
                            >
                                {idx + 1}
                            </text>
                        </g>
                    );
                })}
            </svg>
        </div>
    );
}

interface SewingMachineLabProps {
    inspectedParts: string[];
    onInspectPart: (partId: string) => void;
}

export default function SewingMachineLab({ inspectedParts, onInspectPart }: SewingMachineLabProps) {
    const [selectedId, setSelectedId] = useState<string>(MACHINE_PARTS[0].id);
    const [showLabels, setShowLabels] = useState<boolean>(true);
    const [showThreadPath, setShowThreadPath] = useState<boolean>(true);

    const activePart: MachinePart =
        MACHINE_PARTS.find((p) => p.id === selectedId) ?? MACHINE_PARTS[0];

    const handleSelect = (id: string) => {
        setSelectedId(id);
        onInspectPart(id);
    };

    const pct = Math.round((inspectedParts.length / MACHINE_PARTS.length) * 100);

    return (
        <div className="space-y-6">
            {/* Header Strip */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-white/10 dark:bg-[#0D1323]">
                <div>
                    <p className="text-[11px] font-black uppercase tracking-[0.2em] text-amber-600 dark:text-amber-400">
                        Interactive Module 01 • Sewing Machine Anatomy
                    </p>
                    <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mt-1">
                        Explore All 10 Sewing Machine Components
                    </h2>
                    <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                        Click any numbered pin on the schematic diagram or choose from the checklist below to inspect how the machine forms lockstitches.
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                        type="button"
                        onClick={() => setShowLabels((v) => !v)}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-bold text-slate-700 hover:border-amber-500/60 dark:border-white/15 dark:bg-white/5 dark:text-slate-200 transition-colors"
                    >
                        {showLabels ? <EyeOff size={14} /> : <Eye size={14} />}
                        <span>{showLabels ? 'Hide Labels' : 'Show Labels'}</span>
                    </button>
                    <button
                        type="button"
                        onClick={() => setShowThreadPath((v) => !v)}
                        className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold transition-colors ${
                            showThreadPath
                                ? 'border-amber-500 bg-amber-500/15 text-amber-800 dark:text-amber-300'
                                : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-white/15 dark:bg-white/5 dark:text-slate-200'
                        }`}
                    >
                        <Sparkles size={14} />
                        <span>Thread Path</span>
                    </button>
                </div>
            </div>

            {/* Progress Bar */}
            <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 dark:border-white/10 dark:bg-white/5">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300 shrink-0">
                    Inspected: {inspectedParts.length}/{MACHINE_PARTS.length}
                </span>
                <div className="flex-1 h-2 rounded-full bg-slate-200 dark:bg-white/10 overflow-hidden">
                    <div
                        className="h-full rounded-full bg-gradient-to-r from-amber-500 to-emerald-500 transition-all duration-300"
                        style={{ width: `${pct}%` }}
                    />
                </div>
                <span className="text-xs font-black text-amber-600 dark:text-amber-400 shrink-0">
                    {pct}%
                </span>
            </div>

            {/* Main Grid: Diagram + Inspection Panel */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-7 space-y-4">
                    <SewingMachineDiagram
                        activePartId={activePart.id}
                        inspectedIds={inspectedParts}
                        showLabels={showLabels}
                        showThreadPath={showThreadPath}
                        onSelectPart={handleSelect}
                    />

                    <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 sm:hidden text-center">
                        Tap any numbered pin above or choose a component below
                    </p>

                    {/* Parts Quick Selector Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
                        {MACHINE_PARTS.map((part, idx) => {
                            const isActive = part.id === activePart.id;
                            const isDone = inspectedParts.includes(part.id);
                            return (
                                <button
                                    key={part.id}
                                    type="button"
                                    onClick={() => handleSelect(part.id)}
                                    className={`flex items-center gap-2 rounded-xl border px-2.5 py-2 text-left text-xs font-bold transition-all ${
                                        isActive
                                            ? 'border-amber-500 bg-amber-500/15 text-slate-900 dark:text-white shadow-sm'
                                            : isDone
                                            ? 'border-emerald-500/40 bg-emerald-500/5 text-slate-800 dark:text-slate-200'
                                            : 'border-slate-200 bg-white text-slate-700 hover:border-amber-400/50 dark:border-white/10 dark:bg-[#0D1323] dark:text-slate-300'
                                    }`}
                                >
                                    <span
                                        className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black shrink-0 ${
                                            isActive
                                                ? 'bg-amber-500 text-slate-950'
                                                : isDone
                                                ? 'bg-emerald-500 text-slate-950'
                                                : 'bg-slate-200 text-slate-700 dark:bg-white/15 dark:text-white'
                                        }`}
                                    >
                                        {isDone && !isActive ? '✓' : idx + 1}
                                    </span>
                                    <span className="truncate">{part.name}</span>
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Inspection Detail Panel */}
                <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-white/10 dark:bg-[#0D1323] space-y-4 sm:space-y-5">
                    <div className="flex items-start justify-between gap-3">
                        <div>
                            <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-amber-700 dark:text-amber-300">
                                <Wrench size={11} />
                                {activePart.category}
                            </span>
                            <h3 className="text-2xl font-black text-slate-900 dark:text-white mt-2">
                                {activePart.name}
                            </h3>
                            <p className="text-sm font-semibold text-amber-700 dark:text-amber-400 mt-0.5">
                                {activePart.shortFunction}
                            </p>
                        </div>
                        {inspectedParts.includes(activePart.id) && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-1 text-[10px] font-bold text-emerald-700 dark:text-emerald-300 shrink-0">
                                <CheckCircle2 size={12} />
                                Studied
                            </span>
                        )}
                    </div>

                    <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {activePart.description}
                    </p>

                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-white/10 dark:bg-white/5 space-y-1.5">
                        <div className="flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-slate-900 dark:text-white">
                            <Layers size={14} className="text-amber-500" />
                            Practical Workshop Use
                        </div>
                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                            {activePart.practicalUse}
                        </p>
                    </div>

                    <div className="rounded-xl border border-sky-500/25 bg-sky-500/5 p-4 space-y-1.5">
                        <div className="flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-sky-700 dark:text-sky-300">
                            <Info size={14} />
                            Master Tailor Tip
                        </div>
                        <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                            {activePart.proTip}
                        </p>
                    </div>

                    <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-4 space-y-1.5">
                        <div className="flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-amber-800 dark:text-amber-300">
                            <AlertTriangle size={14} />
                            Safety Note
                        </div>
                        <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                            {activePart.safetyNote}
                        </p>
                    </div>

                    <div>
                        <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                            Related Stitches
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                            {activePart.relatedStitches.map((s) => (
                                <span
                                    key={s}
                                    className="rounded-lg border border-slate-200 bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700 dark:border-white/10 dark:bg-white/10 dark:text-slate-200"
                                >
                                    {s}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
