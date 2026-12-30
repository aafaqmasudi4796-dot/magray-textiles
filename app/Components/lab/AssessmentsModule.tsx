'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
    Award,
    CheckCircle2,
    XCircle,
    RotateCcw,
    Sparkles,
    ClipboardCheck,
    Cpu,
    Scissors,
    Layers,
    Wrench,
} from 'lucide-react';
import {
    MCQ_QUIZ,
    PRACTICAL_SCENARIO_QUIZ,
    MACHINE_ID_TARGETS,
    STITCH_ID_QUIZ,
    FABRIC_ID_QUIZ,
    MACHINE_PARTS,
    STITCH_TYPES,
    LAB_FABRICS,
} from './labData';
import type { QuizScoreRecord } from './useLabProgress';
import { SewingMachineDiagram } from './SewingMachineLab';
import { StitchPatternPreview } from './StitchSimulator';

type QuizMode =
    | 'mcq'
    | 'machine_id'
    | 'stitch_id'
    | 'fabric_id'
    | 'scenarios'
    | 'final_exam';

const QUIZ_TABS: { id: QuizMode; label: string; icon: React.ComponentType<{ size?: number }> }[] = [
    { id: 'mcq', label: 'MCQ Test', icon: ClipboardCheck },
    { id: 'machine_id', label: 'Machine Part ID', icon: Cpu },
    { id: 'stitch_id', label: 'Stitch ID', icon: Scissors },
    { id: 'fabric_id', label: 'Fabric ID', icon: Layers },
    { id: 'scenarios', label: 'Practical Scenarios', icon: Wrench },
    { id: 'final_exam', label: 'Final Assessment', icon: Award },
];

function gradeBadge(pct: number) {
    if (pct >= 90) return { label: 'Master Artisan', tone: 'text-emerald-700 dark:text-emerald-300 bg-emerald-500/15 border-emerald-500/35' };
    if (pct >= 75) return { label: 'Distinction', tone: 'text-amber-700 dark:text-amber-300 bg-amber-500/15 border-amber-500/35' };
    if (pct >= 50) return { label: 'Pass — Keep Practicing', tone: 'text-sky-700 dark:text-sky-300 bg-sky-500/15 border-sky-500/35' };
    return { label: 'Review & Retry', tone: 'text-rose-700 dark:text-rose-300 bg-rose-500/15 border-rose-500/35' };
}

interface AssessmentsModuleProps {
    quizScores: Record<string, QuizScoreRecord>;
    onRecordScore: (quizId: string, score: number, total: number) => void;
}

export default function AssessmentsModule({
    quizScores,
    onRecordScore,
}: AssessmentsModuleProps) {
    const [mode, setMode] = useState<QuizMode>('mcq');

    // Standard MCQ / Scenario / Final Exam state
    const [mcqAnswers, setMcqAnswers] = useState<Record<string, number>>({});
    const [mcqSubmitted, setMcqSubmitted] = useState<boolean>(false);

    // Machine ID interactive state
    const [machineIdx, setMachineIdx] = useState<number>(0);
    const [machineResults, setMachineResults] = useState<Record<number, { clicked: string; correct: boolean }>>({});

    // Stitch ID interactive state
    const [stitchAnswers, setStitchAnswers] = useState<Record<number, string>>({});
    const [stitchSubmitted, setStitchSubmitted] = useState<boolean>(false);

    // Fabric ID interactive state
    const [fabricAnswers, setFabricAnswers] = useState<Record<number, string>>({});
    const [fabricSubmitted, setFabricSubmitted] = useState<boolean>(false);

    const activeQuestions =
        mode === 'mcq'
            ? MCQ_QUIZ
            : mode === 'scenarios'
            ? PRACTICAL_SCENARIO_QUIZ
            : [...MCQ_QUIZ.slice(0, 4), ...PRACTICAL_SCENARIO_QUIZ];

    const switchMode = (next: QuizMode) => {
        setMode(next);
        setMcqSubmitted(false);
    };

    const handleSubmitMcq = () => {
        const correct = activeQuestions.reduce(
            (acc, q) => acc + (mcqAnswers[q.id] === q.correctIndex ? 1 : 0),
            0
        );
        setMcqSubmitted(true);
        onRecordScore(mode, correct, activeQuestions.length);
    };

    const handleResetMcq = () => {
        const next = { ...mcqAnswers };
        activeQuestions.forEach((q) => {
            delete next[q.id];
        });
        setMcqAnswers(next);
        setMcqSubmitted(false);
    };

    // Machine ID handlers
    const currentTarget = MACHINE_ID_TARGETS[machineIdx];
    const currentMachineResult = machineResults[machineIdx];
    const machineDoneCount = Object.keys(machineResults).length;
    const machineCorrectCount = Object.values(machineResults).filter((r) => r.correct).length;

    const handleMachineClick = (partId: string) => {
        if (currentMachineResult) return;
        const isCorrect = partId === currentTarget.partId;
        const nextResults = {
            ...machineResults,
            [machineIdx]: { clicked: partId, correct: isCorrect },
        };
        setMachineResults(nextResults);
        if (Object.keys(nextResults).length === MACHINE_ID_TARGETS.length) {
            const score = Object.values(nextResults).filter((r) => r.correct).length;
            onRecordScore('machine_id', score, MACHINE_ID_TARGETS.length);
        }
    };

    const handleResetMachine = () => {
        setMachineResults({});
        setMachineIdx(0);
    };

    // Stitch ID handlers
    const handleSubmitStitch = () => {
        const score = STITCH_ID_QUIZ.reduce(
            (acc, q, i) => acc + (stitchAnswers[i] === q.stitchId ? 1 : 0),
            0
        );
        setStitchSubmitted(true);
        onRecordScore('stitch_id', score, STITCH_ID_QUIZ.length);
    };

    // Fabric ID handlers
    const handleSubmitFabric = () => {
        const score = FABRIC_ID_QUIZ.reduce(
            (acc, q, i) => acc + (fabricAnswers[i] === q.fabricId ? 1 : 0),
            0
        );
        setFabricSubmitted(true);
        onRecordScore('fabric_id', score, FABRIC_ID_QUIZ.length);
    };

    const mcqScore = activeQuestions.reduce(
        (acc, q) => acc + (mcqAnswers[q.id] === q.correctIndex ? 1 : 0),
        0
    );
    const mcqAllAnswered = activeQuestions.every((q) => mcqAnswers[q.id] !== undefined);

    const stitchScore = STITCH_ID_QUIZ.reduce(
        (acc, q, i) => acc + (stitchAnswers[i] === q.stitchId ? 1 : 0),
        0
    );
    const fabricScore = FABRIC_ID_QUIZ.reduce(
        (acc, q, i) => acc + (fabricAnswers[i] === q.fabricId ? 1 : 0),
        0
    );

    const saved = quizScores[mode];

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-white/10 dark:bg-[#0D1323] flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
                <div>
                    <p className="text-[11px] font-black uppercase tracking-[0.2em] text-amber-600 dark:text-amber-400">
                        Interactive Module 06 • Practical Evaluations
                    </p>
                    <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mt-1">
                        Assessments & Skill Verification
                    </h2>
                    <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                        Test your mastery across MCQs, interactive machine identification, live stitch previews, fabric macro photos, and workshop scenarios.
                    </p>
                </div>
                {saved && (
                    <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-2 text-xs shrink-0">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300">
                            Best Score
                        </p>
                        <p className="text-lg font-black text-slate-900 dark:text-white">
                            {saved.bestPercent}%{' '}
                            <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                                ({saved.attempts} attempt{saved.attempts > 1 ? 's' : ''})
                            </span>
                        </p>
                    </div>
                )}
            </div>

            {/* Assessment Mode Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 -mx-3.5 px-3.5 sm:mx-0 sm:px-0">
                {QUIZ_TABS.map((t) => {
                    const Icon = t.icon;
                    const active = mode === t.id;
                    const rec = quizScores[t.id];
                    return (
                        <button
                            key={t.id}
                            type="button"
                            onClick={() => switchMode(t.id)}
                            className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-bold whitespace-nowrap transition-all shrink-0 ${
                                active
                                    ? 'border-amber-500 bg-amber-500 text-slate-950 shadow-sm'
                                    : 'border-slate-200 bg-white text-slate-700 hover:border-amber-400/60 dark:border-white/10 dark:bg-[#0D1323] dark:text-slate-200'
                            }`}
                        >
                            <Icon size={14} />
                            <span>{t.label}</span>
                            {rec && (
                                <span
                                    className={`rounded-full px-1.5 py-0.5 text-[10px] font-black ${
                                        active
                                            ? 'bg-black/15 text-slate-950'
                                            : 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                                    }`}
                                >
                                    {rec.bestPercent}%
                                </span>
                            )}
                        </button>
                    );
                })}
            </div>

            {/* MODE 1: MCQ / PRACTICAL SCENARIOS / FINAL EXAM */}
            {(mode === 'mcq' || mode === 'scenarios' || mode === 'final_exam') && (
                <div className="space-y-4">
                    {mode === 'final_exam' && (
                        <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-4 flex items-center gap-3 text-xs sm:text-sm text-amber-900 dark:text-amber-200">
                            <Sparkles size={18} className="text-amber-500 shrink-0" />
                            <span>
                                <strong>Final Comprehensive Assessment:</strong> 8 combined questions spanning machine anatomy, stitches, Kashmiri heritage crafts, and real workshop troubleshooting.
                            </span>
                        </div>
                    )}

                    {mcqSubmitted && (() => {
                        const pct = Math.round((mcqScore / activeQuestions.length) * 100);
                        const g = gradeBadge(pct);
                        return (
                            <div className={`rounded-2xl border p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${g.tone}`}>
                                <div>
                                    <p className="text-xs font-black uppercase tracking-wider">{g.label}</p>
                                    <p className="text-2xl font-black mt-0.5">
                                        You scored {mcqScore} / {activeQuestions.length} ({pct}%)
                                    </p>
                                    <p className="text-xs opacity-90 mt-1">
                                        Review explanations highlighted below for every question.
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    onClick={handleResetMcq}
                                    className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 text-white dark:bg-white dark:text-slate-950 px-4 py-2.5 text-xs font-black uppercase tracking-wider shrink-0"
                                >
                                    <RotateCcw size={14} /> Retry
                                </button>
                            </div>
                        );
                    })()}

                    <div className="space-y-4">
                        {activeQuestions.map((q, qIdx) => {
                            const picked = mcqAnswers[q.id];
                            const isCorrect = picked === q.correctIndex;
                            return (
                                <div
                                    key={q.id}
                                    className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-white/10 dark:bg-[#0D1323] space-y-3"
                                >
                                    <p className="text-sm font-black text-slate-900 dark:text-white">
                                        <span className="text-amber-600 dark:text-amber-400 mr-2">Q{qIdx + 1}.</span>
                                        {q.question}
                                    </p>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                        {q.options.map((opt, idx) => {
                                            const active = picked === idx;
                                            let cls = active
                                                ? 'border-amber-500 bg-amber-500/15 text-slate-900 dark:text-white'
                                                : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-amber-400/60 dark:border-white/10 dark:bg-white/5 dark:text-slate-200';
                                            if (mcqSubmitted) {
                                                if (idx === q.correctIndex) {
                                                    cls = 'border-emerald-500 bg-emerald-500/15 text-emerald-900 dark:text-emerald-200';
                                                } else if (active && !isCorrect) {
                                                    cls = 'border-rose-500 bg-rose-500/15 text-rose-900 dark:text-rose-200';
                                                }
                                            }
                                            return (
                                                <button
                                                    key={opt}
                                                    type="button"
                                                    disabled={mcqSubmitted}
                                                    onClick={() => setMcqAnswers((prev) => ({ ...prev, [q.id]: idx }))}
                                                    className={`rounded-xl border px-3.5 py-2.5 text-left text-xs sm:text-sm font-semibold transition-all disabled:cursor-default ${cls}`}
                                                >
                                                    {opt}
                                                </button>
                                            );
                                        })}
                                    </div>
                                    {mcqSubmitted && (
                                        <div
                                            className={`rounded-xl border p-3 text-xs sm:text-sm flex items-start gap-2 ${
                                                isCorrect
                                                    ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-900 dark:text-emerald-200'
                                                    : 'border-rose-500/35 bg-rose-500/10 text-rose-900 dark:text-rose-200'
                                            }`}
                                        >
                                            {isCorrect ? (
                                                <CheckCircle2 size={16} className="shrink-0 mt-0.5 text-emerald-500" />
                                            ) : (
                                                <XCircle size={16} className="shrink-0 mt-0.5 text-rose-500" />
                                            )}
                                            <span>{q.explanation}</span>
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>

                    {!mcqSubmitted && (
                        <div className="flex items-center justify-between gap-3 pt-2">
                            <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                                Answered: {activeQuestions.filter((q) => mcqAnswers[q.id] !== undefined).length} / {activeQuestions.length}
                            </span>
                            <button
                                type="button"
                                onClick={handleSubmitMcq}
                                disabled={!mcqAllAnswered}
                                className="rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-45 px-6 py-3 text-xs font-black uppercase tracking-wider text-slate-950 shadow transition-colors"
                            >
                                Submit Assessment
                            </button>
                        </div>
                    )}
                </div>
            )}

            {/* MODE 2: IDENTIFY THE MACHINE PART */}
            {mode === 'machine_id' && (
                <div className="space-y-4">
                    <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-white/10 dark:bg-[#0D1323] space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <span className="text-xs font-black uppercase tracking-wider text-amber-600 dark:text-amber-400">
                                Challenge {machineIdx + 1} of {MACHINE_ID_TARGETS.length}
                            </span>
                            <div className="flex items-center gap-3 text-xs font-bold">
                                <span className="text-emerald-600 dark:text-emerald-400">
                                    Score: {machineCorrectCount}/{machineDoneCount}
                                </span>
                                <button
                                    type="button"
                                    onClick={handleResetMachine}
                                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 hover:border-amber-500 dark:border-white/15"
                                >
                                    <RotateCcw size={12} /> Reset
                                </button>
                            </div>
                        </div>

                        <p className="text-base sm:text-lg font-black text-slate-900 dark:text-white">
                            {currentTarget.prompt}
                        </p>

                        {currentMachineResult && (() => {
                            const rightPart = MACHINE_PARTS.find((p) => p.id === currentTarget.partId);
                            const clickedPart = MACHINE_PARTS.find((p) => p.id === currentMachineResult.clicked);
                            return (
                                <div
                                    className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border p-3.5 text-xs sm:text-sm ${
                                        currentMachineResult.correct
                                            ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-900 dark:text-emerald-200'
                                            : 'border-rose-500/40 bg-rose-500/10 text-rose-900 dark:text-rose-200'
                                    }`}
                                >
                                    <div className="flex items-start gap-2">
                                        {currentMachineResult.correct ? (
                                            <CheckCircle2 size={18} className="text-emerald-500 shrink-0 mt-0.5" />
                                        ) : (
                                            <XCircle size={18} className="text-rose-500 shrink-0 mt-0.5" />
                                        )}
                                        <span>
                                            {currentMachineResult.correct
                                                ? `Correct! You found the ${rightPart?.name}.`
                                                : `You clicked ${clickedPart?.name}. The correct part is highlighted in green (${rightPart?.name}).`}
                                        </span>
                                    </div>
                                    {machineIdx < MACHINE_ID_TARGETS.length - 1 ? (
                                        <button
                                            type="button"
                                            onClick={() => setMachineIdx((i) => i + 1)}
                                            className="rounded-lg bg-slate-900 text-white dark:bg-white dark:text-slate-950 px-3.5 py-2 text-xs font-black uppercase tracking-wider shrink-0"
                                        >
                                            Next Part →
                                        </button>
                                    ) : (
                                        <span className="font-black uppercase text-xs">
                                            Complete! ({machineCorrectCount}/{MACHINE_ID_TARGETS.length})
                                        </span>
                                    )}
                                </div>
                            );
                        })()}
                    </div>

                    <SewingMachineDiagram
                        quizMode
                        showLabels={false}
                        activePartId={currentMachineResult ? currentTarget.partId : null}
                        highlightCorrectId={currentMachineResult ? currentTarget.partId : null}
                        highlightWrongId={
                            currentMachineResult && !currentMachineResult.correct
                                ? currentMachineResult.clicked
                                : null
                        }
                        onSelectPart={handleMachineClick}
                    />
                    <p className="text-xs text-center text-slate-500 dark:text-slate-400">
                        Labels are hidden during assessment mode. Click directly on any numbered pin on the sewing machine schematic.
                    </p>
                </div>
            )}

            {/* MODE 3: STITCH IDENTIFICATION */}
            {mode === 'stitch_id' && (
                <div className="space-y-4">
                    {stitchSubmitted && (() => {
                        const pct = Math.round((stitchScore / STITCH_ID_QUIZ.length) * 100);
                        const g = gradeBadge(pct);
                        return (
                            <div className={`rounded-2xl border p-5 flex items-center justify-between gap-4 ${g.tone}`}>
                                <div>
                                    <p className="text-xs font-black uppercase">{g.label}</p>
                                    <p className="text-2xl font-black">
                                        Stitch ID Score: {stitchScore} / {STITCH_ID_QUIZ.length} ({pct}%)
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => { setStitchAnswers({}); setStitchSubmitted(false); }}
                                    className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 text-white dark:bg-white dark:text-slate-950 px-4 py-2 text-xs font-black uppercase"
                                >
                                    <RotateCcw size={14} /> Retry
                                </button>
                            </div>
                        );
                    })()}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {STITCH_ID_QUIZ.map((item, idx) => {
                            const picked = stitchAnswers[idx];
                            const right = picked === item.stitchId;
                            return (
                                <div
                                    key={item.stitchId}
                                    className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-white/10 dark:bg-[#0D1323] space-y-3"
                                >
                                    <p className="text-xs font-black uppercase tracking-wider text-amber-600 dark:text-amber-400">
                                        Stitch Sample #{idx + 1}
                                    </p>
                                    <StitchPatternPreview stitchId={item.stitchId} />
                                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">{item.clue}</p>
                                    <div className="grid grid-cols-2 gap-2">
                                        {item.options.map((optId) => {
                                            const meta = STITCH_TYPES.find((s) => s.id === optId);
                                            const active = picked === optId;
                                            let cls = active
                                                ? 'border-amber-500 bg-amber-500/15 text-slate-900 dark:text-white'
                                                : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200';
                                            if (stitchSubmitted) {
                                                if (optId === item.stitchId) cls = 'border-emerald-500 bg-emerald-500/15 text-emerald-900 dark:text-emerald-200';
                                                else if (active && !right) cls = 'border-rose-500 bg-rose-500/15 text-rose-900 dark:text-rose-200';
                                            }
                                            return (
                                                <button
                                                    key={optId}
                                                    type="button"
                                                    disabled={stitchSubmitted}
                                                    onClick={() => setStitchAnswers((p) => ({ ...p, [idx]: optId }))}
                                                    className={`rounded-xl border px-3 py-2 text-xs font-bold ${cls}`}
                                                >
                                                    {meta?.name ?? optId}
                                                </button>
                                            );
                                        })}
                                    </div>
                                    {stitchSubmitted && (
                                        <p className={`text-xs rounded-lg p-2.5 border ${right ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-900 dark:text-emerald-200' : 'border-rose-500/30 bg-rose-500/10 text-rose-900 dark:text-rose-200'}`}>
                                            {item.explanation}
                                        </p>
                                    )}
                                </div>
                            );
                        })}
                    </div>

                    {!stitchSubmitted && (
                        <div className="flex justify-end">
                            <button
                                type="button"
                                onClick={handleSubmitStitch}
                                disabled={Object.keys(stitchAnswers).length < STITCH_ID_QUIZ.length}
                                className="rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-45 px-6 py-3 text-xs font-black uppercase tracking-wider text-slate-950"
                            >
                                Check Stitch Answers
                            </button>
                        </div>
                    )}
                </div>
            )}

            {/* MODE 4: FABRIC IDENTIFICATION */}
            {mode === 'fabric_id' && (
                <div className="space-y-4">
                    {fabricSubmitted && (() => {
                        const pct = Math.round((fabricScore / FABRIC_ID_QUIZ.length) * 100);
                        const g = gradeBadge(pct);
                        return (
                            <div className={`rounded-2xl border p-5 flex items-center justify-between gap-4 ${g.tone}`}>
                                <div>
                                    <p className="text-xs font-black uppercase">{g.label}</p>
                                    <p className="text-2xl font-black">
                                        Fabric ID Score: {fabricScore} / {FABRIC_ID_QUIZ.length} ({pct}%)
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => { setFabricAnswers({}); setFabricSubmitted(false); }}
                                    className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 text-white dark:bg-white dark:text-slate-950 px-4 py-2 text-xs font-black uppercase"
                                >
                                    <RotateCcw size={14} /> Retry
                                </button>
                            </div>
                        );
                    })()}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {FABRIC_ID_QUIZ.map((item, idx) => {
                            const fab = LAB_FABRICS.find((f) => f.id === item.fabricId);
                            const picked = fabricAnswers[idx];
                            const right = picked === item.fabricId;
                            return (
                                <div
                                    key={item.fabricId}
                                    className="rounded-2xl border border-slate-200 bg-white overflow-hidden dark:border-white/10 dark:bg-[#0D1323] flex flex-col"
                                >
                                    {fab && (
                                        <div className="relative aspect-[16/9] w-full bg-slate-800">
                                            <Image
                                                src={fab.image}
                                                alt="Macro textile specimen to identify"
                                                fill
                                                sizes="(max-width: 768px) 100vw, 50vw"
                                                className="object-cover"
                                            />
                                        </div>
                                    )}
                                    <div className="p-5 space-y-3 flex-1">
                                        <p className="text-xs font-black uppercase tracking-wider text-amber-600 dark:text-amber-400">
                                            Specimen #{idx + 1}
                                        </p>
                                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">{item.clue}</p>
                                        <div className="grid grid-cols-2 gap-2">
                                            {item.options.map((optId) => {
                                                const meta = LAB_FABRICS.find((f) => f.id === optId);
                                                const active = picked === optId;
                                                let cls = active
                                                    ? 'border-amber-500 bg-amber-500/15 text-slate-900 dark:text-white'
                                                    : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200';
                                                if (fabricSubmitted) {
                                                    if (optId === item.fabricId) cls = 'border-emerald-500 bg-emerald-500/15 text-emerald-900 dark:text-emerald-200';
                                                    else if (active && !right) cls = 'border-rose-500 bg-rose-500/15 text-rose-900 dark:text-rose-200';
                                                }
                                                return (
                                                    <button
                                                        key={optId}
                                                        type="button"
                                                        disabled={fabricSubmitted}
                                                        onClick={() => setFabricAnswers((p) => ({ ...p, [idx]: optId }))}
                                                        className={`rounded-xl border px-3 py-2 text-xs font-bold ${cls}`}
                                                    >
                                                        {meta?.name ?? optId}
                                                    </button>
                                                );
                                            })}
                                        </div>
                                        {fabricSubmitted && (
                                            <p className={`text-xs rounded-lg p-2.5 border ${right ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-900 dark:text-emerald-200' : 'border-rose-500/30 bg-rose-500/10 text-rose-900 dark:text-rose-200'}`}>
                                                {item.explanation}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {!fabricSubmitted && (
                        <div className="flex justify-end">
                            <button
                                type="button"
                                onClick={handleSubmitFabric}
                                disabled={Object.keys(fabricAnswers).length < FABRIC_ID_QUIZ.length}
                                className="rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-45 px-6 py-3 text-xs font-black uppercase tracking-wider text-slate-950"
                            >
                                Check Fabric Answers
                            </button>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
