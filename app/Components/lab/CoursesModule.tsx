'use client';

import React, { useState } from 'react';
import {
    BookOpen,
    CheckCircle2,
    Clock,
    Sparkles,
    Target,
    Wrench,
    XCircle,
    ChevronRight,
} from 'lucide-react';
import { PRACTICAL_COURSES } from './labData';

interface CoursesModuleProps {
    completedCourses: string[];
    courseChecks: Record<string, boolean>;
    onToggleCourse: (courseId: string) => void;
    onRecordCheck: (courseId: string, passed: boolean) => void;
}

export default function CoursesModule({
    completedCourses,
    courseChecks,
    onToggleCourse,
    onRecordCheck,
}: CoursesModuleProps) {
    const [activeCourseId, setActiveCourseId] = useState<string>(PRACTICAL_COURSES[0].id);
    const [selectedOptions, setSelectedOptions] = useState<Record<string, number>>({});

    const course =
        PRACTICAL_COURSES.find((c) => c.id === activeCourseId) ?? PRACTICAL_COURSES[0];
    const isCompleted = completedCourses.includes(course.id);
    const checkPassed = Boolean(courseChecks[course.id]);
    const picked = selectedOptions[course.id];
    const hasAnswered = picked !== undefined;
    const isRight = hasAnswered && picked === course.knowledgeCheck.correctIndex;

    const handlePick = (optIdx: number) => {
        setSelectedOptions((prev) => ({ ...prev, [course.id]: optIdx }));
        onRecordCheck(course.id, optIdx === course.knowledgeCheck.correctIndex);
    };

    const pct = Math.round((completedCourses.length / PRACTICAL_COURSES.length) * 100);

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-white/10 dark:bg-[#0D1323] flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
                <div>
                    <p className="text-[11px] font-black uppercase tracking-[0.2em] text-amber-600 dark:text-amber-400">
                        Interactive Module 05 • Structured Curriculum
                    </p>
                    <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mt-1">
                        8 Practical Stitching & Heritage Courses
                    </h2>
                    <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                        Complete lessons from basic sewing fundamentals through garment assembly, textile finishing, and traditional Kashmiri embroidery.
                    </p>
                </div>
                <div className="flex items-center gap-3 shrink-0 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 dark:border-white/10 dark:bg-white/5">
                    <BookOpen size={16} className="text-amber-500" />
                    <div className="text-xs">
                        <p className="font-black text-slate-900 dark:text-white">
                            {completedCourses.length}/{PRACTICAL_COURSES.length} Completed
                        </p>
                        <p className="text-slate-500 dark:text-slate-400">{pct}% curriculum progress</p>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
                {/* Mobile Horizontal Course Selector Bar */}
                <div className="flex lg:hidden items-center gap-2 overflow-x-auto no-scrollbar -mx-3.5 px-3.5 pb-1">
                    {PRACTICAL_COURSES.map((c) => {
                        const active = c.id === course.id;
                        const done = completedCourses.includes(c.id);
                        return (
                            <button
                                key={c.id}
                                type="button"
                                onClick={() => setActiveCourseId(c.id)}
                                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold whitespace-nowrap shrink-0 transition-all touch-manipulation ${
                                    active
                                        ? 'border-amber-500 bg-amber-500 text-slate-950 shadow-sm'
                                        : done
                                        ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-800 dark:text-emerald-300'
                                        : 'border-slate-200 bg-white text-slate-700 dark:border-white/10 dark:bg-[#0D1323] dark:text-slate-200'
                                }`}
                            >
                                <span>{done ? '✓' : `${c.number}.`}</span>
                                <span>{c.title.split(' ').slice(0, 2).join(' ')}</span>
                            </button>
                        );
                    })}
                </div>

                {/* Desktop Course List Sidebar */}
                <div className="hidden lg:block lg:col-span-4 space-y-2">
                    {PRACTICAL_COURSES.map((c) => {
                        const active = c.id === course.id;
                        const done = completedCourses.includes(c.id);
                        const passed = Boolean(courseChecks[c.id]);
                        return (
                            <button
                                key={c.id}
                                type="button"
                                onClick={() => setActiveCourseId(c.id)}
                                className={`w-full flex items-center gap-3 rounded-xl border p-3.5 text-left transition-all ${
                                    active
                                        ? 'border-amber-500 bg-amber-500/10 shadow-sm'
                                        : 'border-slate-200 bg-white hover:border-amber-400/50 dark:border-white/10 dark:bg-[#0D1323]'
                                }`}
                            >
                                <span
                                    className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-black shrink-0 ${
                                        done
                                            ? 'bg-emerald-500 text-slate-950'
                                            : active
                                            ? 'bg-amber-500 text-slate-950'
                                            : 'bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-slate-200'
                                    }`}
                                >
                                    {done ? <CheckCircle2 size={16} /> : c.number}
                                </span>
                                <div className="flex-1 min-w-0">
                                    <p className="text-xs sm:text-sm font-black text-slate-900 dark:text-white truncate">
                                        {c.title}
                                    </p>
                                    <div className="flex items-center gap-2 text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                                        <span>{c.duration}</span>
                                        <span>•</span>
                                        <span className="font-bold">{c.level}</span>
                                        {passed && (
                                            <span className="text-emerald-600 dark:text-emerald-400 font-bold">
                                                • Check ✓
                                            </span>
                                        )}
                                    </div>
                                </div>
                                <ChevronRight
                                    size={15}
                                    className={active ? 'text-amber-500' : 'text-slate-400'}
                                />
                            </button>
                        );
                    })}
                </div>

                {/* Active Course Reader */}
                <div className="lg:col-span-8 rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 dark:border-white/10 dark:bg-[#0D1323] space-y-5 sm:space-y-6">
                    <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-start justify-between gap-3 sm:gap-4 border-b border-slate-200 dark:border-white/10 pb-4 sm:pb-5">
                        <div>
                            <div className="flex flex-wrap items-center gap-2 mb-2">
                                <span className="rounded-full bg-amber-500/15 border border-amber-500/30 px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-amber-800 dark:text-amber-300">
                                    Course {course.number} of {PRACTICAL_COURSES.length}
                                </span>
                                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-bold text-slate-700 dark:bg-white/10 dark:text-slate-300 inline-flex items-center gap-1">
                                    <Clock size={11} /> {course.duration}
                                </span>
                                <span className="rounded-full bg-sky-500/10 border border-sky-500/25 px-2.5 py-0.5 text-[10px] font-bold text-sky-700 dark:text-sky-300">
                                    {course.level}
                                </span>
                            </div>
                            <h3 className="text-2xl font-black text-slate-900 dark:text-white">
                                {course.title}
                            </h3>
                        </div>

                        <button
                            type="button"
                            onClick={() => onToggleCourse(course.id)}
                            className={`w-full sm:w-auto inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-black uppercase tracking-wider transition-colors shrink-0 touch-manipulation ${
                                isCompleted
                                    ? 'bg-emerald-500/15 text-emerald-700 border border-emerald-500/40 dark:text-emerald-300'
                                    : 'bg-amber-500 hover:bg-amber-400 text-slate-950'
                            }`}
                        >
                            <CheckCircle2 size={15} />
                            <span>{isCompleted ? 'Completed' : 'Mark Complete'}</span>
                        </button>
                    </div>

                    {/* Objectives */}
                    <div className="space-y-2.5">
                        <h4 className="text-xs font-black uppercase tracking-wider text-slate-900 dark:text-white flex items-center gap-1.5">
                            <Target size={14} className="text-amber-500" /> Learning Objectives
                        </h4>
                        <ul className="space-y-2">
                            {course.objectives.map((obj) => (
                                <li
                                    key={obj}
                                    className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200"
                                >
                                    <CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                                    <span>{obj}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Explanation */}
                    <div className="space-y-2">
                        <h4 className="text-xs font-black uppercase tracking-wider text-slate-900 dark:text-white flex items-center gap-1.5">
                            <Sparkles size={14} className="text-amber-500" /> Lesson Concept
                        </h4>
                        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                            {course.explanation}
                        </p>
                    </div>

                    {/* Key Takeaways */}
                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-white/10 dark:bg-white/5 space-y-2">
                        <p className="text-xs font-black uppercase tracking-wider text-slate-800 dark:text-slate-200">
                            Key Workshop Takeaways
                        </p>
                        <ul className="space-y-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 list-disc pl-5">
                            {course.keyTakeaways.map((kt) => (
                                <li key={kt}>{kt}</li>
                            ))}
                        </ul>
                    </div>

                    {/* Practical Activity */}
                    <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-4 space-y-1.5">
                        <p className="text-xs font-black uppercase tracking-wider text-amber-800 dark:text-amber-300 flex items-center gap-1.5">
                            <Wrench size={14} /> Hands-On Practical Exercise
                        </p>
                        <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                            {course.practicalActivity}
                        </p>
                    </div>

                    {/* Knowledge Check */}
                    <div className="rounded-2xl border border-sky-500/25 bg-sky-500/5 p-5 space-y-4">
                        <div className="flex items-center justify-between gap-2">
                            <p className="text-xs font-black uppercase tracking-wider text-sky-700 dark:text-sky-300">
                                Quick Knowledge Check
                            </p>
                            {checkPassed && (
                                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[10px] font-black text-emerald-700 dark:text-emerald-300">
                                    <CheckCircle2 size={11} /> Passed
                                </span>
                            )}
                        </div>
                        <p className="text-sm font-bold text-slate-900 dark:text-white">
                            {course.knowledgeCheck.question}
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            {course.knowledgeCheck.options.map((opt, idx) => {
                                const isPicked = picked === idx;
                                const isCorrectOpt = idx === course.knowledgeCheck.correctIndex;
                                let style =
                                    'border-slate-200 bg-white text-slate-800 hover:border-sky-500 dark:border-white/15 dark:bg-[#0D1323] dark:text-slate-200';
                                if (hasAnswered) {
                                    if (isCorrectOpt) {
                                        style =
                                            'border-emerald-500 bg-emerald-500/15 text-emerald-900 dark:text-emerald-200';
                                    } else if (isPicked && !isCorrectOpt) {
                                        style =
                                            'border-rose-500 bg-rose-500/15 text-rose-900 dark:text-rose-200';
                                    }
                                }
                                return (
                                    <button
                                        key={opt}
                                        type="button"
                                        onClick={() => handlePick(idx)}
                                        className={`rounded-xl border px-3.5 py-2.5 text-left text-xs sm:text-sm font-semibold transition-all ${style}`}
                                    >
                                        {opt}
                                    </button>
                                );
                            })}
                        </div>
                        {hasAnswered && (
                            <div
                                className={`flex items-start gap-2.5 rounded-xl border p-3.5 text-xs sm:text-sm ${
                                    isRight
                                        ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-900 dark:text-emerald-200'
                                        : 'border-rose-500/40 bg-rose-500/10 text-rose-900 dark:text-rose-200'
                                }`}
                            >
                                {isRight ? (
                                    <CheckCircle2 size={18} className="shrink-0 mt-0.5 text-emerald-500" />
                                ) : (
                                    <XCircle size={18} className="shrink-0 mt-0.5 text-rose-500" />
                                )}
                                <div>
                                    <p className="font-black">
                                        {isRight ? 'Correct!' : 'Not quite — here’s why:'}
                                    </p>
                                    <p className="mt-0.5 leading-relaxed">
                                        {course.knowledgeCheck.explanation}
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
