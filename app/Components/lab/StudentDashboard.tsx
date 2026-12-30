'use client';

import React, { useState } from 'react';
import {
    Award,
    BookOpen,
    CheckCircle2,
    Cpu,
    Layers,
    RotateCcw,
    Scissors,
    Sparkles,
    ArrowRight,
} from 'lucide-react';
import {
    MACHINE_PARTS,
    STITCH_TYPES,
    LAB_FABRICS,
    KASHMIRI_EMBROIDERIES,
    PRACTICAL_COURSES,
} from './labData';
import type { LabProgress } from './useLabProgress';

export type LabTabId =
    | 'dashboard'
    | 'machine'
    | 'simulator'
    | 'fabrics'
    | 'embroidery'
    | 'courses'
    | 'assessments';

const QUIZ_LABELS: Record<string, string> = {
    mcq: 'MCQ Knowledge Test',
    machine_id: 'Identify the Machine Part',
    stitch_id: 'Stitch Identification',
    fabric_id: 'Fabric Identification',
    scenarios: 'Practical Troubleshooting',
    final_exam: 'Final Comprehensive Exam',
};

interface StudentDashboardProps {
    progress: LabProgress;
    onNavigateTab: (tab: LabTabId) => void;
    onResetProgress: () => void;
}

export default function StudentDashboard({
    progress,
    onNavigateTab,
    onResetProgress,
}: StudentDashboardProps) {
    const [confirmReset, setConfirmReset] = useState(false);

    const quizCount = Object.keys(progress.quizScores).length;
    const totalQuizzes = Object.keys(QUIZ_LABELS).length;

    const totalItems =
        MACHINE_PARTS.length +
        STITCH_TYPES.length +
        LAB_FABRICS.length +
        KASHMIRI_EMBROIDERIES.length +
        PRACTICAL_COURSES.length +
        totalQuizzes;

    const completedItems =
        progress.inspectedParts.length +
        progress.simulatedStitches.length +
        progress.studiedFabrics.length +
        progress.completedEmbroideries.length +
        progress.completedCourses.length +
        quizCount;

    const overallPct = Math.round((completedItems / Math.max(1, totalItems)) * 100);

    const avgQuizPct =
        quizCount > 0
            ? Math.round(
                  Object.values(progress.quizScores).reduce((sum, r) => sum + r.bestPercent, 0) /
                      quizCount
              )
            : 0;

    const modules: {
        tab: LabTabId;
        title: string;
        desc: string;
        done: number;
        total: number;
        icon: React.ComponentType<{ size?: number; className?: string }>;
        accent: string;
    }[] = [
        {
            tab: 'machine',
            title: 'Sewing Machine Lab',
            desc: 'Inspect 10 interactive schematic parts & animated thread paths.',
            done: progress.inspectedParts.length,
            total: MACHINE_PARTS.length,
            icon: Cpu,
            accent: 'text-amber-500 bg-amber-500/10 border-amber-500/25',
        },
        {
            tab: 'simulator',
            title: 'Stitch Simulator',
            desc: 'Practice 6 stitches with length, width & tension simulation.',
            done: progress.simulatedStitches.length,
            total: STITCH_TYPES.length,
            icon: Scissors,
            accent: 'text-sky-500 bg-sky-500/10 border-sky-500/25',
        },
        {
            tab: 'fabrics',
            title: 'Fabric Learning Lab',
            desc: 'Study 8 core textiles from cotton & denim to pure Pashmina.',
            done: progress.studiedFabrics.length,
            total: LAB_FABRICS.length,
            icon: Layers,
            accent: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/25',
        },
        {
            tab: 'embroidery',
            title: 'Kashmiri Embroidery Lab',
            desc: 'Master Sozni, Aari, Tilla, Kashida & classic heritage motifs.',
            done: progress.completedEmbroideries.length,
            total: KASHMIRI_EMBROIDERIES.length,
            icon: Sparkles,
            accent: 'text-rose-500 bg-rose-500/10 border-rose-500/25',
        },
        {
            tab: 'courses',
            title: 'Practical Courses',
            desc: '8 structured lessons with hands-on tasks & knowledge checks.',
            done: progress.completedCourses.length,
            total: PRACTICAL_COURSES.length,
            icon: BookOpen,
            accent: 'text-indigo-500 bg-indigo-500/10 border-indigo-500/25',
        },
        {
            tab: 'assessments',
            title: 'Assessments & Quizzes',
            desc: 'MCQs, Machine ID, Stitch ID, Fabric ID & Final Exam.',
            done: quizCount,
            total: totalQuizzes,
            icon: Award,
            accent: 'text-amber-500 bg-amber-500/10 border-amber-500/25',
        },
    ];

    const exercisesDone =
        progress.simulatedStitches.length +
        progress.completedEmbroideries.length +
        progress.completedCourses.length;

    return (
        <div className="space-y-6">
            {/* Student Progress Overview Banner */}
            <div className="rounded-3xl border border-slate-200 bg-white p-4 sm:p-8 dark:border-white/10 dark:bg-gradient-to-br dark:from-[#0D162B] dark:to-[#0A1020] shadow-sm">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                    <div className="lg:col-span-7 space-y-3">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-amber-700 dark:text-amber-300">
                            Student Learning Dashboard
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white leading-tight">
                            Your Practical Lab Progress
                        </h2>
                        <p className="text-sm text-slate-600 dark:text-slate-300 max-w-xl">
                            Progress is saved automatically on this device as you inspect machine parts, simulate stitches, study authentic fabrics, practice Kashmiri crafts, complete courses, and pass assessments.
                        </p>

                        <div className="pt-2 space-y-2 max-w-xl">
                            <div className="flex justify-between text-xs font-black">
                                <span className="text-slate-700 dark:text-slate-300">Overall Lab Completion</span>
                                <span className="text-amber-600 dark:text-amber-400">
                                    {completedItems} / {totalItems} milestones ({overallPct}%)
                                </span>
                            </div>
                            <div className="h-3 rounded-full bg-slate-200 dark:bg-white/10 overflow-hidden">
                                <div
                                    className="h-full rounded-full bg-gradient-to-r from-amber-500 via-amber-400 to-emerald-500 transition-all duration-500"
                                    style={{ width: `${overallPct}%` }}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Stat Cards */}
                    <div className="lg:col-span-5 grid grid-cols-2 gap-2.5 sm:gap-3">
                        {[
                            { label: 'Lessons Done', value: `${progress.completedCourses.length}/${PRACTICAL_COURSES.length}` },
                            { label: 'Exercises Done', value: `${exercisesDone}` },
                            { label: 'Avg Quiz Score', value: quizCount > 0 ? `${avgQuizPct}%` : '—' },
                            { label: 'Overall Progress', value: `${overallPct}%` },
                        ].map((s) => (
                            <div
                                key={s.label}
                                className="rounded-2xl border border-slate-200 bg-slate-50 p-3 sm:p-4 dark:border-white/10 dark:bg-white/5"
                            >
                                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                    {s.label}
                                </p>
                                <p className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mt-1">
                                    {s.value}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Interactive Module Launch Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {modules.map((m) => {
                    const Icon = m.icon;
                    const pct = Math.round((m.done / Math.max(1, m.total)) * 100);
                    return (
                        <button
                            key={m.tab}
                            type="button"
                            onClick={() => onNavigateTab(m.tab)}
                            className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 text-left hover:border-amber-500/70 hover:shadow-md dark:border-white/10 dark:bg-[#0D1323] transition-all"
                        >
                            <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                    <span className={`w-10 h-10 rounded-xl border flex items-center justify-center ${m.accent}`}>
                                        <Icon size={18} />
                                    </span>
                                    <span className="text-xs font-black text-slate-700 dark:text-slate-200">
                                        {m.done}/{m.total}
                                    </span>
                                </div>
                                <div>
                                    <h3 className="text-base font-black text-slate-900 dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                                        {m.title}
                                    </h3>
                                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                                        {m.desc}
                                    </p>
                                </div>
                            </div>

                            <div className="mt-5 space-y-2">
                                <div className="h-1.5 rounded-full bg-slate-200 dark:bg-white/10 overflow-hidden">
                                    <div
                                        className="h-full rounded-full bg-gradient-to-r from-amber-500 to-emerald-500 transition-all duration-300"
                                        style={{ width: `${pct}%` }}
                                    />
                                </div>
                                <div className="flex items-center justify-between text-[11px] font-bold">
                                    <span className="text-slate-500 dark:text-slate-400">{pct}% completed</span>
                                    <span className="inline-flex items-center gap-1 text-amber-600 dark:text-amber-400">
                                        {m.done > 0 ? 'Continue' : 'Start'} <ArrowRight size={12} />
                                    </span>
                                </div>
                            </div>
                        </button>
                    );
                })}
            </div>

            {/* Quiz Scores Breakdown + Completed Exercises */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 dark:border-white/10 dark:bg-[#0D1323] space-y-4">
                    <div className="flex items-center justify-between gap-2">
                        <h3 className="text-base font-black text-slate-900 dark:text-white">
                            Assessment Score Record
                        </h3>
                        <button
                            type="button"
                            onClick={() => onNavigateTab('assessments')}
                            className="text-xs font-bold text-amber-600 dark:text-amber-400 hover:underline shrink-0"
                        >
                            Open →
                        </button>
                    </div>
                    <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 sm:hidden">
                        Swipe table sideways to see all columns →
                    </p>
                    <div className="overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0">
                        <table className="w-full text-left text-xs sm:text-sm min-w-[360px]">
                            <thead>
                                <tr className="border-b border-slate-200 dark:border-white/10 text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                    <th className="py-2.5 pr-3">Assessment</th>
                                    <th className="py-2.5 px-3">Best</th>
                                    <th className="py-2.5 px-3">Attempts</th>
                                    <th className="py-2.5 pl-3 text-right">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-200 dark:divide-white/10">
                                {Object.entries(QUIZ_LABELS).map(([id, label]) => {
                                    const rec = progress.quizScores[id];
                                    return (
                                        <tr key={id}>
                                            <td className="py-3 pr-3 font-bold text-slate-800 dark:text-slate-200">{label}</td>
                                            <td className="py-3 px-3 font-black text-amber-600 dark:text-amber-400">
                                                {rec ? `${rec.bestPercent}%` : '—'}
                                            </td>
                                            <td className="py-3 px-3 text-slate-600 dark:text-slate-400">
                                                {rec ? rec.attempts : 0}
                                            </td>
                                            <td className="py-3 pl-3 text-right">
                                                {rec ? (
                                                    <span
                                                        className={`inline-flex rounded-full px-2.5 py-0.5 text-[10px] font-black ${
                                                            rec.bestPercent >= 50
                                                                ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                                                                : 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
                                                        }`}
                                                    >
                                                        {rec.bestPercent >= 50 ? 'Passed' : 'Retry'}
                                                    </span>
                                                ) : (
                                                    <span className="text-[11px] text-slate-400">Not started</span>
                                                )}
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Practical Exercises Checklist + Reset */}
                <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 dark:border-white/10 dark:bg-[#0D1323] flex flex-col justify-between space-y-5">
                    <div className="space-y-3">
                        <h3 className="text-base font-black text-slate-900 dark:text-white">
                            Practical Exercises Checklist
                        </h3>
                        <ul className="space-y-2.5 text-xs sm:text-sm">
                            {[
                                {
                                    label: 'Inspect all 10 sewing machine parts',
                                    done: progress.inspectedParts.length === MACHINE_PARTS.length,
                                    count: `${progress.inspectedParts.length}/${MACHINE_PARTS.length}`,
                                },
                                {
                                    label: 'Simulate all 6 stitch types on fabric',
                                    done: progress.simulatedStitches.length === STITCH_TYPES.length,
                                    count: `${progress.simulatedStitches.length}/${STITCH_TYPES.length}`,
                                },
                                {
                                    label: 'Study all 8 textile reference sheets',
                                    done: progress.studiedFabrics.length === LAB_FABRICS.length,
                                    count: `${progress.studiedFabrics.length}/${LAB_FABRICS.length}`,
                                },
                                {
                                    label: 'Practice all 5 Kashmiri embroidery techniques',
                                    done: progress.completedEmbroideries.length === KASHMIRI_EMBROIDERIES.length,
                                    count: `${progress.completedEmbroideries.length}/${KASHMIRI_EMBROIDERIES.length}`,
                                },
                                {
                                    label: 'Complete all 8 structured courses',
                                    done: progress.completedCourses.length === PRACTICAL_COURSES.length,
                                    count: `${progress.completedCourses.length}/${PRACTICAL_COURSES.length}`,
                                },
                            ].map((item) => (
                                <li
                                    key={item.label}
                                    className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 dark:border-white/10 dark:bg-white/5"
                                >
                                    <span className="flex items-center gap-2 text-slate-700 dark:text-slate-200">
                                        <CheckCircle2
                                            size={15}
                                            className={item.done ? 'text-emerald-500 shrink-0' : 'text-slate-400 shrink-0'}
                                        />
                                        <span>{item.label}</span>
                                    </span>
                                    <span className="text-[11px] font-black text-amber-600 dark:text-amber-400 shrink-0">
                                        {item.count}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="pt-3 border-t border-slate-200 dark:border-white/10 flex flex-wrap items-center justify-between gap-2.5">
                        <span className="text-[11px] text-slate-500 dark:text-slate-400">
                            Stored locally in your browser
                        </span>
                        {!confirmReset ? (
                            <button
                                type="button"
                                onClick={() => setConfirmReset(true)}
                                className="inline-flex items-center gap-1 rounded-lg border border-rose-500/30 bg-rose-500/5 px-3 py-1.5 text-[11px] font-bold text-rose-600 hover:bg-rose-500/15 dark:text-rose-400"
                            >
                                <RotateCcw size={12} /> Reset Progress
                            </button>
                        ) : (
                            <div className="flex items-center gap-2">
                                <button
                                    type="button"
                                    onClick={() => {
                                        onResetProgress();
                                        setConfirmReset(false);
                                    }}
                                    className="rounded-lg bg-rose-600 px-3 py-1.5 text-[11px] font-bold text-white"
                                >
                                    Confirm
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setConfirmReset(false)}
                                    className="rounded-lg border border-slate-300 px-2.5 py-1.5 text-[11px] font-bold text-slate-600 dark:border-white/20 dark:text-slate-300"
                                >
                                    Cancel
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
