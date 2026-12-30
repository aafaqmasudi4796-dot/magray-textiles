'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import {
    Award,
    BookOpen,
    Cpu,
    LayoutDashboard,
    Layers,
    Play,
    Scissors,
    Sparkles,
    ArrowRight,
} from 'lucide-react';
import { useLabProgress } from './useLabProgress';
import {
    MACHINE_PARTS,
    STITCH_TYPES,
    LAB_FABRICS,
    KASHMIRI_EMBROIDERIES,
    PRACTICAL_COURSES,
} from './labData';
import StudentDashboard, { type LabTabId } from './StudentDashboard';
import SewingMachineLab from './SewingMachineLab';
import StitchSimulator from './StitchSimulator';
import FabricLab from './FabricLab';
import KashmiriEmbroideryLab from './KashmiriEmbroideryLab';
import CoursesModule from './CoursesModule';
import AssessmentsModule from './AssessmentsModule';

const LAB_TABS: {
    id: LabTabId;
    label: string;
    icon: React.ComponentType<{ size?: number; className?: string }>;
}[] = [
    { id: 'dashboard', label: 'Overview & Dashboard', icon: LayoutDashboard },
    { id: 'machine', label: 'Machine Lab', icon: Cpu },
    { id: 'simulator', label: 'Stitch Simulator', icon: Scissors },
    { id: 'fabrics', label: 'Fabric Lab', icon: Layers },
    { id: 'embroidery', label: 'Kashmiri Embroidery', icon: Sparkles },
    { id: 'courses', label: 'Courses (8)', icon: BookOpen },
    { id: 'assessments', label: 'Assessments', icon: Award },
];

export default function PracticalLabApp() {
    const [activeTab, setActiveTab] = useState<LabTabId>('dashboard');
    const workspaceRef = useRef<HTMLDivElement | null>(null);

    const {
        progress,
        markPartInspected,
        markStitchSimulated,
        markFabricStudied,
        markEmbroideryCompleted,
        toggleCourseCompleted,
        recordCourseCheck,
        recordQuizScore,
        resetProgress,
    } = useLabProgress();

    const totalQuizzes = 6;
    const totalMilestones =
        MACHINE_PARTS.length +
        STITCH_TYPES.length +
        LAB_FABRICS.length +
        KASHMIRI_EMBROIDERIES.length +
        PRACTICAL_COURSES.length +
        totalQuizzes;
    const doneMilestones =
        progress.inspectedParts.length +
        progress.simulatedStitches.length +
        progress.studiedFabrics.length +
        progress.completedEmbroideries.length +
        progress.completedCourses.length +
        Object.keys(progress.quizScores).length;
    const overallPct = Math.round((doneMilestones / Math.max(1, totalMilestones)) * 100);

    const jumpToTab = (tab: LabTabId) => {
        setActiveTab(tab);
        if (workspaceRef.current) {
            const top = workspaceRef.current.getBoundingClientRect().top + window.scrollY - 96;
            window.scrollTo({ top, behavior: 'smooth' });
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#060913] dark:text-white transition-colors duration-300 overflow-x-clip">
            {/* HERO BANNER */}
            <section className="relative min-h-[480px] sm:min-h-[600px] flex items-center overflow-hidden pt-24 pb-10 sm:pt-32 sm:pb-20 bg-[#0A0E17]">
                <Image
                    src="/images/lab/sewing-machine-hero.webp"
                    alt="Close-up photograph of a classic sewing machine needle, presser foot, tension dial, and stitch controls on a warm wooden workshop table"
                    fill
                    priority
                    sizes="100vw"
                    className="object-cover object-center"
                />
                {/* Crisp dark left-side gradient for effortless typography contrast */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/25" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060913]/85 via-transparent to-black/40" />

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 w-full">
                    <div className="max-w-2xl space-y-5">
                        <div className="flex flex-wrap items-center gap-2.5">
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-400/15 px-3.5 py-1 text-[11px] font-black uppercase tracking-[0.18em] text-amber-300 backdrop-blur-md">
                                <Sparkles size={12} />
                                Magray Interactive Virtual Studio
                            </span>
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-bold text-white backdrop-blur-md">
                                Progress: <span className="text-amber-300">{overallPct}%</span>
                            </span>
                        </div>

                        <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-black tracking-tight text-white leading-[1.08] drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]">
                            Stitching &amp; Textile{' '}
                            <span className="text-amber-400">Practical Lab</span>
                        </h1>

                        <p className="text-sm sm:text-base lg:text-lg text-slate-200 leading-relaxed max-w-xl">
                            A hands-on interactive learning studio built by Magray Textiles. Master sewing machine anatomy, simulate 6 real stitch patterns on woven fabrics, study authentic Kashmiri embroidery traditions, and verify your craft with scored practical assessments.
                        </p>

                        <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3 pt-2">
                            <button
                                type="button"
                                onClick={() => jumpToTab('machine')}
                                className="inline-flex items-center justify-center gap-2 rounded-full bg-amber-500 hover:bg-amber-400 px-6 py-3.5 text-xs sm:text-sm font-black uppercase tracking-wider text-slate-950 shadow-lg shadow-amber-500/25 transition-all hover:scale-[1.02] touch-manipulation"
                            >
                                <span>Start Learning</span>
                                <ArrowRight size={16} />
                            </button>
                            <button
                                type="button"
                                onClick={() => jumpToTab('simulator')}
                                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 hover:bg-white/20 px-6 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-white backdrop-blur-md transition-all touch-manipulation"
                            >
                                <Play size={15} />
                                <span>Open Stitch Simulator</span>
                            </button>
                        </div>

                        {/* Quick Lab Highlights */}
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 max-w-xl">
                            {[
                                { value: '10', label: 'Machine Parts' },
                                { value: '6', label: 'Live Stitches' },
                                { value: '8', label: 'Core Fabrics' },
                                { value: '8', label: 'Courses & Quizzes' },
                            ].map((item) => (
                                <div
                                    key={item.label}
                                    className="rounded-xl border border-white/15 bg-black/40 backdrop-blur-md px-3 py-2.5"
                                >
                                    <p className="text-lg sm:text-xl font-black text-amber-400 leading-none">
                                        {item.value}
                                    </p>
                                    <p className="text-[11px] font-medium text-slate-200 mt-1">
                                        {item.label}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* STICKY LAB WORKSPACE TABS */}
            <div
                ref={workspaceRef}
                className="sticky top-[84px] sm:top-[96px] lg:top-[104px] z-30 border-b border-slate-200 bg-white/95 backdrop-blur-xl dark:border-white/10 dark:bg-[#080C17]/95"
            >
                <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-10">
                    <div className="flex items-center gap-1.5 overflow-x-auto py-2.5 sm:py-3 no-scrollbar">
                        {LAB_TABS.map((tab) => {
                            const Icon = tab.icon;
                            const active = activeTab === tab.id;
                            return (
                                <button
                                    key={tab.id}
                                    type="button"
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold whitespace-nowrap transition-all shrink-0 border ${
                                        active
                                            ? 'border-amber-500 bg-amber-500 text-slate-950 shadow-sm'
                                            : 'border-transparent text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white'
                                    }`}
                                >
                                    <Icon size={15} />
                                    <span>{tab.label}</span>
                                </button>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* ACTIVE MODULE CONTENT */}
            <main className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-10 py-6 sm:py-12">
                {activeTab === 'dashboard' && (
                    <StudentDashboard
                        progress={progress}
                        onNavigateTab={jumpToTab}
                        onResetProgress={resetProgress}
                    />
                )}
                {activeTab === 'machine' && (
                    <SewingMachineLab
                        inspectedParts={progress.inspectedParts}
                        onInspectPart={markPartInspected}
                    />
                )}
                {activeTab === 'simulator' && (
                    <StitchSimulator
                        simulatedStitches={progress.simulatedStitches}
                        onStitchSimulated={markStitchSimulated}
                    />
                )}
                {activeTab === 'fabrics' && (
                    <FabricLab
                        studiedFabrics={progress.studiedFabrics}
                        onStudyFabric={markFabricStudied}
                    />
                )}
                {activeTab === 'embroidery' && (
                    <KashmiriEmbroideryLab
                        completedEmbroideries={progress.completedEmbroideries}
                        onCompleteEmbroidery={markEmbroideryCompleted}
                    />
                )}
                {activeTab === 'courses' && (
                    <CoursesModule
                        completedCourses={progress.completedCourses}
                        courseChecks={progress.courseChecks}
                        onToggleCourse={toggleCourseCompleted}
                        onRecordCheck={recordCourseCheck}
                    />
                )}
                {activeTab === 'assessments' && (
                    <AssessmentsModule
                        quizScores={progress.quizScores}
                        onRecordScore={recordQuizScore}
                    />
                )}
            </main>
        </div>
    );
}
