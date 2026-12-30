'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, StepForward, CheckCircle2, Sliders } from 'lucide-react';
import { STITCH_TYPES, SIM_FABRICS, type StitchId } from './labData';

const THREAD_COLORS = [
    { name: 'Gold Zari', value: '#F59E0B' },
    { name: 'Ivory Silk', value: '#F8F5EE' },
    { name: 'Saffron Crimson', value: '#E11D48' },
    { name: 'Royal Indigo', value: '#38BDF8' },
    { name: 'Emerald', value: '#10B981' },
    { name: 'Charcoal', value: '#1E293B' },
];

function drawFabricTexture(
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    fabric: (typeof SIM_FABRICS)[number],
    tension: number
) {
    ctx.fillStyle = fabric.canvasBg;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = fabric.weaveColor;
    ctx.lineWidth = 1;

    if (fabric.type === 'twill') {
        for (let i = -h; i < w + h; i += 9) {
            ctx.beginPath();
            ctx.moveTo(i, 0);
            ctx.lineTo(i + h * 0.65, h);
            ctx.stroke();
        }
    } else if (fabric.type === 'woven') {
        for (let x = 0; x < w; x += 10) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, h);
            ctx.stroke();
        }
        for (let y = 0; y < h; y += 10) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(w, y);
            ctx.stroke();
        }
    } else if (fabric.type === 'pile') {
        for (let y = 0; y < h; y += 6) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(w, y);
            ctx.stroke();
        }
        const grad = ctx.createLinearGradient(0, 0, w, h);
        grad.addColorStop(0, 'rgba(255,255,255,0.08)');
        grad.addColorStop(0.5, 'rgba(0,0,0,0.16)');
        grad.addColorStop(1, 'rgba(255,255,255,0.05)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
    } else {
        for (let y = 0; y < h; y += 8) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(w, y + 2);
            ctx.stroke();
        }
    }

    // Subtle seam allowance guide lines
    ctx.save();
    ctx.strokeStyle =
        fabric.id === 'cotton' || fabric.id === 'linen'
            ? 'rgba(15,23,42,0.16)'
            : 'rgba(255,255,255,0.18)';
    ctx.setLineDash([5, 5]);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(24, h / 2);
    ctx.lineTo(w - 24, h / 2);
    ctx.stroke();
    ctx.restore();

    // Subtle fabric pucker ripples if tension is excessively tight (>= 8)
    if (tension >= 8) {
        ctx.save();
        const intensity = (tension - 7) * 0.08;
        for (let x = 40; x < w - 40; x += 26) {
            const grad = ctx.createLinearGradient(x - 10, h / 2 - 42, x + 10, h / 2 + 42);
            grad.addColorStop(0, 'rgba(0,0,0,0)');
            grad.addColorStop(0.5, `rgba(0,0,0,${intensity})`);
            grad.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.fillStyle = grad;
            ctx.fillRect(x - 8, h / 2 - 42, 16, 84);
        }
        ctx.restore();
    }
}

function drawStitchGeometry(
    ctx: CanvasRenderingContext2D,
    stitchId: StitchId,
    startX: number,
    endX: number,
    centerY: number,
    lengthMm: number,
    widthMm: number,
    tension: number,
    threadColor: string
) {
    const stepPx = Math.max(10, lengthMm * 12);
    const ampPx = Math.max(0, widthMm * 7);
    const isLoose = tension <= 2;

    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    const drawDot = (x: number, y: number, r = 1.8) => {
        ctx.beginPath();
        ctx.fillStyle = 'rgba(0,0,0,0.35)';
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
    };

    const drawLooseLoop = (x: number, y: number) => {
        if (!isLoose) return;
        ctx.save();
        ctx.strokeStyle = threadColor;
        ctx.globalAlpha = 0.55;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(x, y + 6, 4.5, 0, Math.PI * 1.4);
        ctx.stroke();
        ctx.restore();
    };

    if (stitchId === 'straight') {
        for (let x = startX; x < endX; x += stepPx) {
            const segEnd = Math.min(x + stepPx * 0.78, endX);
            drawDot(x, centerY);
            drawDot(segEnd, centerY);
            ctx.strokeStyle = threadColor;
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(x, centerY);
            ctx.lineTo(segEnd, centerY);
            ctx.stroke();
            drawLooseLoop((x + segEnd) / 2, centerY);
        }
    } else if (stitchId === 'zigzag') {
        const half = stepPx / 2;
        ctx.strokeStyle = threadColor;
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        let up = true;
        let x = startX;
        ctx.moveTo(x, centerY + ampPx * 0.5);
        while (x < endX) {
            const nx = Math.min(x + half, endX);
            const ny = up ? centerY - ampPx : centerY + ampPx;
            ctx.lineTo(nx, ny);
            drawLooseLoop(nx, ny);
            x = nx;
            up = !up;
        }
        ctx.stroke();
    } else if (stitchId === 'backstitch') {
        for (let x = startX; x < endX; x += stepPx) {
            const segEnd = Math.min(x + stepPx * 0.92, endX);
            drawDot(x, centerY, 2.2);
            drawDot(segEnd, centerY, 2.2);
            // Triple reinforced pass
            ctx.strokeStyle = threadColor;
            ctx.lineWidth = 4.2;
            ctx.beginPath();
            ctx.moveTo(x, centerY);
            ctx.lineTo(segEnd, centerY);
            ctx.stroke();

            ctx.strokeStyle = 'rgba(0,0,0,0.22)';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(x, centerY + 1.5);
            ctx.lineTo(segEnd, centerY + 1.5);
            ctx.stroke();
            drawLooseLoop((x + segEnd) / 2, centerY);
        }
    } else if (stitchId === 'overlock') {
        const baseY = centerY + ampPx * 0.45;
        const edgeY = centerY - ampPx * 0.75;
        ctx.strokeStyle = threadColor;
        // Anchor bottom line
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(startX, baseY);
        ctx.lineTo(endX, baseY);
        ctx.stroke();
        // Top raw-edge wrap line
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(startX, edgeY);
        ctx.lineTo(endX, edgeY);
        ctx.stroke();
        // Looping diagonal wraps
        for (let x = startX; x < endX; x += stepPx * 0.7) {
            const nx = Math.min(x + stepPx * 0.55, endX);
            ctx.lineWidth = 2.3;
            ctx.beginPath();
            ctx.moveTo(x, baseY);
            ctx.lineTo(nx, edgeY);
            ctx.lineTo(nx, baseY);
            ctx.stroke();
            drawLooseLoop(nx, baseY);
        }
    } else if (stitchId === 'blind_hem') {
        const hemY = centerY + ampPx * 0.45;
        const catchY = centerY - ampPx * 0.85;
        ctx.strokeStyle = threadColor;
        ctx.lineWidth = 2.6;
        let idx = 0;
        let x = startX;
        while (x < endX) {
            const isCatch = idx % 4 === 3;
            if (isCatch) {
                const peak = Math.min(x + stepPx * 0.5, endX);
                const back = Math.min(x + stepPx, endX);
                ctx.beginPath();
                ctx.moveTo(x, hemY);
                ctx.lineTo(peak, catchY);
                ctx.lineTo(back, hemY);
                ctx.stroke();
                drawDot(peak, catchY, 2);
                x = back;
            } else {
                const nx = Math.min(x + stepPx * 0.78, endX);
                ctx.beginPath();
                ctx.moveTo(x, hemY);
                ctx.lineTo(nx, hemY);
                ctx.stroke();
                drawDot(x, hemY);
                x += stepPx;
            }
            idx += 1;
        }
    } else if (stitchId === 'decorative') {
        // Scalloped diamond wave inspired by Kashmiri borders
        const cycle = Math.max(22, stepPx * 1.45);
        ctx.strokeStyle = threadColor;
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        for (let x = startX; x <= endX; x += 2) {
            const t = ((x - startX) / cycle) * Math.PI * 2;
            const y = centerY + Math.sin(t) * ampPx * 0.82;
            if (x === startX) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.stroke();

        // Mirror diamond pass
        ctx.strokeStyle = threadColor;
        ctx.globalAlpha = 0.72;
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let x = startX; x <= endX; x += 2) {
            const t = ((x - startX) / cycle) * Math.PI * 2;
            const y = centerY - Math.sin(t) * ampPx * 0.82;
            if (x === startX) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.stroke();

        // Center seed dot inside each motif
        ctx.globalAlpha = 1;
        for (let x = startX + cycle * 0.25; x < endX - 6; x += cycle / 2) {
            ctx.beginPath();
            ctx.fillStyle = threadColor;
            ctx.arc(x, centerY, 2.3, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    ctx.restore();
}

/** Reusable mini stitch preview for Assessment Stitch Identification questions */
export function StitchPatternPreview({ stitchId }: { stitchId: StitchId }) {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const meta = STITCH_TYPES.find((s) => s.id === stitchId) ?? STITCH_TYPES[0];

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        const w = canvas.width;
        const h = canvas.height;
        drawFabricTexture(ctx, w, h, SIM_FABRICS[1], 4);
        drawStitchGeometry(
            ctx,
            stitchId,
            24,
            w - 24,
            h / 2,
            meta.defaultLength,
            meta.defaultWidth || 4,
            4,
            '#F59E0B'
        );
    }, [stitchId, meta.defaultLength, meta.defaultWidth]);

    return (
        <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-white/15 bg-[#1F314D]">
            <canvas ref={canvasRef} width={520} height={130} className="w-full h-auto block" />
        </div>
    );
}

interface StitchSimulatorProps {
    simulatedStitches: string[];
    onStitchSimulated: (id: StitchId) => void;
}

export default function StitchSimulator({
    simulatedStitches,
    onStitchSimulated,
}: StitchSimulatorProps) {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const rafRef = useRef<number | null>(null);
    const progressRef = useRef<number>(0.42); // start partially stitched so preview is immediately rich

    const [stitchId, setStitchId] = useState<StitchId>('straight');
    const [fabricId, setFabricId] = useState<string>('denim');
    const [threadColor, setThreadColor] = useState<string>('#F59E0B');
    const [stitchLength, setStitchLength] = useState<number>(2.5);
    const [stitchWidth, setStitchWidth] = useState<number>(4.0);
    const [tension, setTension] = useState<number>(4);
    const [isRunning, setIsRunning] = useState<boolean>(false);
    const [progressPct, setProgressPct] = useState<number>(42);

    const activeStitch = STITCH_TYPES.find((s) => s.id === stitchId) ?? STITCH_TYPES[0];
    const activeFabric = SIM_FABRICS.find((f) => f.id === fabricId) ?? SIM_FABRICS[1];

    const renderFrame = useCallback((prog: number) => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        const w = canvas.width;
        const h = canvas.height;

        drawFabricTexture(ctx, w, h, activeFabric, tension);

        const padX = 48;
        const usableW = w - padX * 2;
        const endX = padX + usableW * Math.max(0, Math.min(1, prog));

        if (endX > padX + 2) {
            drawStitchGeometry(
                ctx,
                stitchId,
                padX,
                endX,
                h / 2,
                stitchLength,
                activeStitch.hasWidth ? stitchWidth : 0,
                tension,
                threadColor
            );
        }

        // Animated Sewing Needle / Presser Foot head indicator
        const needleX = Math.min(Math.max(endX, padX), w - padX);
        ctx.save();
        // Presser foot shadow outline
        ctx.strokeStyle = 'rgba(255,255,255,0.65)';
        ctx.fillStyle = 'rgba(15,23,42,0.55)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(needleX - 18, h / 2 - 42, 36, 84, 8);
        ctx.stroke();

        // Crosshair slot
        ctx.fillStyle = '#0F172A';
        ctx.beginPath();
        ctx.arc(needleX, h / 2, 6.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#F59E0B';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Center needle tip
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(needleX, h / 2, 2.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }, [activeFabric, activeStitch.hasWidth, stitchId, stitchLength, stitchWidth, tension, threadColor]);

    useEffect(() => {
        renderFrame(progressRef.current);
    }, [renderFrame]);

    useEffect(() => {
        if (!isRunning) {
            if (rafRef.current) cancelAnimationFrame(rafRef.current);
            return;
        }
        onStitchSimulated(stitchId);

        let lastTime = performance.now();
        const tick = (now: number) => {
            const dt = (now - lastTime) / 1000;
            lastTime = now;
            progressRef.current += dt * 0.22;
            if (progressRef.current >= 1) {
                progressRef.current = 1;
                setProgressPct(100);
                renderFrame(1);
                setIsRunning(false);
                return;
            }
            setProgressPct(Math.round(progressRef.current * 100));
            renderFrame(progressRef.current);
            rafRef.current = requestAnimationFrame(tick);
        };
        rafRef.current = requestAnimationFrame(tick);

        return () => {
            if (rafRef.current) cancelAnimationFrame(rafRef.current);
        };
    }, [isRunning, stitchId, onStitchSimulated, renderFrame]);

    const handleStitchChange = (id: StitchId) => {
        const next = STITCH_TYPES.find((s) => s.id === id) ?? STITCH_TYPES[0];
        setStitchId(id);
        setStitchLength(next.defaultLength);
        setStitchWidth(next.hasWidth ? next.defaultWidth : 0);
        setIsRunning(false);
        progressRef.current = 0.55;
        setProgressPct(55);
        onStitchSimulated(id);
    };

    const handleRunToggle = () => {
        if (progressRef.current >= 0.99) {
            progressRef.current = 0;
            setProgressPct(0);
        }
        setIsRunning((r) => !r);
    };

    const handleStep = () => {
        setIsRunning(false);
        onStitchSimulated(stitchId);
        const next = Math.min(1, progressRef.current + 0.12);
        progressRef.current = next;
        setProgressPct(Math.round(next * 100));
        renderFrame(next);
    };

    const handleReset = () => {
        setIsRunning(false);
        progressRef.current = 0;
        setProgressPct(0);
        renderFrame(0);
    };

    const approxStitches = Math.max(
        0,
        Math.round(((progressPct / 100) * 180) / Math.max(0.8, stitchLength))
    );
    const approxThreadCm = (
        (approxStitches * (stitchLength + (activeStitch.hasWidth ? stitchWidth * 1.4 : 1.0))) /
        10
    ).toFixed(1);

    const tensionStatus =
        tension <= 2
            ? { label: 'Too Loose — Underside loops', tone: 'text-rose-600 dark:text-rose-400 border-rose-500/30 bg-rose-500/10' }
            : tension >= 8
            ? { label: 'Too Tight — Fabric puckering', tone: 'text-amber-700 dark:text-amber-300 border-amber-500/30 bg-amber-500/10' }
            : { label: 'Balanced Optimal Tension', tone: 'text-emerald-700 dark:text-emerald-300 border-emerald-500/30 bg-emerald-500/10' };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-white/10 dark:bg-[#0D1323] flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
                <div>
                    <p className="text-[11px] font-black uppercase tracking-[0.2em] text-amber-600 dark:text-amber-400">
                        Interactive Module 02 • Real-Time Canvas Simulation
                    </p>
                    <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mt-1">
                        Interactive Stitch Simulator
                    </h2>
                    <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                        Experiment with 6 stitch types, length, swing width, and thread tension across realistic woven fabric surfaces.
                    </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-300 shrink-0">
                    <CheckCircle2 size={14} />
                    Practiced: {simulatedStitches.length}/{STITCH_TYPES.length}
                </span>
            </div>

            {/* Stitch Type Selector Tabs */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
                {STITCH_TYPES.map((st) => {
                    const active = st.id === stitchId;
                    const done = simulatedStitches.includes(st.id);
                    return (
                        <button
                            key={st.id}
                            type="button"
                            onClick={() => handleStitchChange(st.id)}
                            className={`rounded-xl border px-3 py-2.5 text-left transition-all ${
                                active
                                    ? 'border-amber-500 bg-amber-500/15 shadow-sm'
                                    : 'border-slate-200 bg-white hover:border-amber-400/50 dark:border-white/10 dark:bg-[#0D1323]'
                            }`}
                        >
                            <div className="flex items-center justify-between gap-1">
                                <span className={`text-xs font-black ${active ? 'text-slate-900 dark:text-white' : 'text-slate-700 dark:text-slate-200'}`}>
                                    {st.shortLabel}
                                </span>
                                {done && <CheckCircle2 size={13} className="text-emerald-500 shrink-0" />}
                            </div>
                            <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-1">
                                {st.strength}
                            </p>
                        </button>
                    );
                })}
            </div>

            {/* Main Workspace */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Live Fabric Canvas */}
                <div className="lg:col-span-8 space-y-4">
                    <div className="overflow-hidden rounded-2xl border border-slate-300 dark:border-white/15 shadow-lg bg-slate-900">
                        <div className="flex items-center justify-between px-4 py-2.5 bg-slate-900 text-slate-200 border-b border-white/10 text-xs">
                            <span className="font-bold">
                                Surface: <span className="text-amber-400">{activeFabric.name}</span> • {activeStitch.name}
                            </span>
                            <span className="font-mono text-[11px] text-slate-300">
                                {progressPct}% • {approxStitches} stitches
                            </span>
                        </div>
                        <canvas
                            ref={canvasRef}
                            width={680}
                            height={280}
                            className="w-full h-auto block"
                        />
                    </div>

                    {/* Action Controls + Telemetry */}
                    <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-2.5 sm:gap-3">
                        <div className="flex items-center gap-2 w-full sm:w-auto">
                            <button
                                type="button"
                                onClick={handleRunToggle}
                                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 hover:bg-amber-400 px-4 sm:px-5 py-2.5 text-xs font-black uppercase tracking-wider text-slate-950 shadow transition-colors touch-manipulation"
                            >
                                {isRunning ? <Pause size={15} /> : <Play size={15} />}
                                <span>{isRunning ? 'Pause' : progressPct >= 100 ? 'Re-Stitch' : 'Run Stitch'}</span>
                            </button>
                            <button
                                type="button"
                                onClick={handleStep}
                                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white hover:border-amber-500/60 px-3.5 sm:px-4 py-2.5 text-xs font-bold text-slate-800 dark:border-white/15 dark:bg-white/5 dark:text-white transition-colors touch-manipulation"
                            >
                                <StepForward size={15} />
                                <span>Step</span>
                            </button>
                            <button
                                type="button"
                                onClick={handleReset}
                                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white hover:border-rose-500/60 px-3.5 sm:px-4 py-2.5 text-xs font-bold text-slate-800 dark:border-white/15 dark:bg-white/5 dark:text-white transition-colors touch-manipulation"
                            >
                                <RotateCcw size={15} />
                                <span className="hidden xs:inline sm:inline">Reset</span>
                            </button>
                        </div>

                        <div className={`w-full sm:w-auto text-center rounded-xl border px-3 py-1.5 text-xs font-bold ${tensionStatus.tone}`}>
                            {tensionStatus.label}
                        </div>
                    </div>

                    {/* Stitch Information Card */}
                    <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-white/10 dark:bg-[#0D1323] grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div className="sm:col-span-2 space-y-1.5">
                            <h3 className="text-base font-black text-slate-900 dark:text-white">
                                {activeStitch.name}
                            </h3>
                            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                                {activeStitch.description}
                            </p>
                            <p className="text-xs text-slate-500 dark:text-slate-400">
                                <strong className="text-slate-800 dark:text-slate-200">Best Uses:</strong> {activeStitch.uses}
                            </p>
                        </div>
                        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-white/10 dark:bg-white/5 space-y-2 text-xs">
                            <div className="flex justify-between">
                                <span className="text-slate-500 dark:text-slate-400">Stitch Count</span>
                                <span className="font-black text-slate-900 dark:text-white">{approxStitches}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-slate-500 dark:text-slate-400">Est. Thread Used</span>
                                <span className="font-black text-slate-900 dark:text-white">{approxThreadCm} cm</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-slate-500 dark:text-slate-400">Ideal For</span>
                                <span className="font-bold text-amber-700 dark:text-amber-400 text-right max-w-[120px] truncate">{activeStitch.bestFor}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Controls Panel */}
                <div className="lg:col-span-4 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-white/10 dark:bg-[#0D1323] space-y-5">
                    <div className="flex items-center gap-2 text-sm font-black text-slate-900 dark:text-white">
                        <Sliders size={16} className="text-amber-500" />
                        <span>Machine Settings</span>
                    </div>

                    {/* Stitch Length */}
                    <div className="space-y-1.5">
                        <div className="flex justify-between text-xs font-bold">
                            <span className="text-slate-700 dark:text-slate-300">Stitch Length</span>
                            <span className="text-amber-600 dark:text-amber-400 font-mono">{stitchLength.toFixed(1)} mm</span>
                        </div>
                        <input
                            type="range"
                            min={activeStitch.minLength}
                            max={activeStitch.maxLength}
                            step={0.1}
                            value={stitchLength}
                            onChange={(e) => setStitchLength(parseFloat(e.target.value))}
                            className="w-full accent-amber-500 cursor-pointer"
                        />
                        <div className="flex justify-between text-[10px] text-slate-400">
                            <span>Fine ({activeStitch.minLength} mm)</span>
                            <span>Long / Baste ({activeStitch.maxLength} mm)</span>
                        </div>
                    </div>

                    {/* Stitch Width */}
                    <div className={`space-y-1.5 ${activeStitch.hasWidth ? '' : 'opacity-45'}`}>
                        <div className="flex justify-between text-xs font-bold">
                            <span className="text-slate-700 dark:text-slate-300">Stitch Width</span>
                            <span className="text-amber-600 dark:text-amber-400 font-mono">
                                {activeStitch.hasWidth ? `${stitchWidth.toFixed(1)} mm` : 'Fixed (0 mm)'}
                            </span>
                        </div>
                        <input
                            type="range"
                            min={activeStitch.minWidth}
                            max={Math.max(activeStitch.maxWidth, 1)}
                            step={0.2}
                            value={activeStitch.hasWidth ? stitchWidth : 0}
                            disabled={!activeStitch.hasWidth}
                            onChange={(e) => setStitchWidth(parseFloat(e.target.value))}
                            className="w-full accent-amber-500 cursor-pointer disabled:cursor-not-allowed"
                        />
                    </div>

                    {/* Thread Tension */}
                    <div className="space-y-1.5">
                        <div className="flex justify-between text-xs font-bold">
                            <span className="text-slate-700 dark:text-slate-300">Thread Tension Dial</span>
                            <span className="text-amber-600 dark:text-amber-400 font-mono">{tension} / 9</span>
                        </div>
                        <input
                            type="range"
                            min={1}
                            max={9}
                            step={1}
                            value={tension}
                            onChange={(e) => setTension(parseInt(e.target.value, 10))}
                            className="w-full accent-amber-500 cursor-pointer"
                        />
                        <div className="flex justify-between text-[10px] text-slate-400">
                            <span>1–2 Loose Loops</span>
                            <span>3–7 Balanced</span>
                            <span>8–9 Puckering</span>
                        </div>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 pt-1">
                            {activeStitch.tensionNote}
                        </p>
                    </div>

                    {/* Fabric Swatch Selector */}
                    <div className="space-y-2">
                        <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Fabric Surface</span>
                        <div className="grid grid-cols-3 gap-2">
                            {SIM_FABRICS.map((f) => (
                                <button
                                    key={f.id}
                                    type="button"
                                    onClick={() => setFabricId(f.id)}
                                    className={`flex items-center gap-1.5 rounded-lg border px-2 py-1.5 text-[11px] font-bold transition-all ${
                                        f.id === fabricId
                                            ? 'border-amber-500 ring-1 ring-amber-500 text-slate-900 dark:text-white'
                                            : 'border-slate-200 text-slate-600 dark:border-white/10 dark:text-slate-300'
                                    }`}
                                >
                                    <span
                                        className="w-3.5 h-3.5 rounded-full border border-black/20 shrink-0"
                                        style={{ backgroundColor: f.canvasBg }}
                                    />
                                    <span className="truncate">{f.label}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Thread Color Selector */}
                    <div className="space-y-2">
                        <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Thread Color</span>
                        <div className="flex flex-wrap gap-2">
                            {THREAD_COLORS.map((c) => (
                                <button
                                    key={c.value}
                                    type="button"
                                    onClick={() => setThreadColor(c.value)}
                                    title={c.name}
                                    aria-label={`Thread color ${c.name}`}
                                    className={`w-7 h-7 rounded-full border-2 transition-transform hover:scale-110 ${
                                        threadColor === c.value
                                            ? 'border-amber-500 scale-110 ring-2 ring-amber-500/40'
                                            : 'border-slate-300 dark:border-white/25'
                                    }`}
                                    style={{ backgroundColor: c.value }}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
