'use client';

import { useCallback, useSyncExternalStore } from 'react';

export interface QuizScoreRecord {
    score: number;
    total: number;
    bestPercent: number;
    attempts: number;
}

export interface LabProgress {
    inspectedParts: string[];
    simulatedStitches: string[];
    studiedFabrics: string[];
    completedEmbroideries: string[];
    completedCourses: string[];
    courseChecks: Record<string, boolean>;
    quizScores: Record<string, QuizScoreRecord>;
}

const DEFAULT_PROGRESS: LabProgress = {
    inspectedParts: [],
    simulatedStitches: [],
    studiedFabrics: [],
    completedEmbroideries: [],
    completedCourses: [],
    courseChecks: {},
    quizScores: {},
};

const STORAGE_KEY = 'magray-practical-lab-progress-v1';
const listeners = new Set<() => void>();
let cachedRaw: string | null = null;
let cachedParsed: LabProgress = DEFAULT_PROGRESS;

function readProgress(): LabProgress {
    if (typeof window === 'undefined') return DEFAULT_PROGRESS;
    try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw === cachedRaw) return cachedParsed;
        cachedRaw = raw;
        if (!raw) {
            cachedParsed = DEFAULT_PROGRESS;
            return cachedParsed;
        }
        const parsed = JSON.parse(raw) as Partial<LabProgress>;
        cachedParsed = {
            inspectedParts: Array.isArray(parsed.inspectedParts) ? parsed.inspectedParts : [],
            simulatedStitches: Array.isArray(parsed.simulatedStitches) ? parsed.simulatedStitches : [],
            studiedFabrics: Array.isArray(parsed.studiedFabrics) ? parsed.studiedFabrics : [],
            completedEmbroideries: Array.isArray(parsed.completedEmbroideries) ? parsed.completedEmbroideries : [],
            completedCourses: Array.isArray(parsed.completedCourses) ? parsed.completedCourses : [],
            courseChecks: parsed.courseChecks && typeof parsed.courseChecks === 'object' ? parsed.courseChecks : {},
            quizScores: parsed.quizScores && typeof parsed.quizScores === 'object' ? parsed.quizScores : {},
        };
        return cachedParsed;
    } catch {
        return DEFAULT_PROGRESS;
    }
}

function writeProgress(next: LabProgress) {
    if (typeof window === 'undefined') return;
    try {
        const raw = JSON.stringify(next);
        window.localStorage.setItem(STORAGE_KEY, raw);
        cachedRaw = raw;
        cachedParsed = next;
    } catch {
        // ignore storage quota errors
    }
    listeners.forEach((fn) => fn());
}

function subscribe(listener: () => void) {
    listeners.add(listener);
    const onStorage = (e: StorageEvent) => {
        if (e.key === STORAGE_KEY) {
            cachedRaw = null;
            listener();
        }
    };
    window.addEventListener('storage', onStorage);
    return () => {
        listeners.delete(listener);
        window.removeEventListener('storage', onStorage);
    };
}

function addUnique(list: string[], id: string): string[] {
    return list.includes(id) ? list : [...list, id];
}

export function useLabProgress() {
    const progress = useSyncExternalStore(
        subscribe,
        readProgress,
        () => DEFAULT_PROGRESS
    );

    const markPartInspected = useCallback((id: string) => {
        const cur = readProgress();
        if (cur.inspectedParts.includes(id)) return;
        writeProgress({ ...cur, inspectedParts: addUnique(cur.inspectedParts, id) });
    }, []);

    const markStitchSimulated = useCallback((id: string) => {
        const cur = readProgress();
        if (cur.simulatedStitches.includes(id)) return;
        writeProgress({ ...cur, simulatedStitches: addUnique(cur.simulatedStitches, id) });
    }, []);

    const markFabricStudied = useCallback((id: string) => {
        const cur = readProgress();
        if (cur.studiedFabrics.includes(id)) return;
        writeProgress({ ...cur, studiedFabrics: addUnique(cur.studiedFabrics, id) });
    }, []);

    const markEmbroideryCompleted = useCallback((id: string) => {
        const cur = readProgress();
        if (cur.completedEmbroideries.includes(id)) return;
        writeProgress({
            ...cur,
            completedEmbroideries: addUnique(cur.completedEmbroideries, id),
        });
    }, []);

    const toggleCourseCompleted = useCallback((id: string) => {
        const cur = readProgress();
        const exists = cur.completedCourses.includes(id);
        const nextCourses = exists
            ? cur.completedCourses.filter((c) => c !== id)
            : [...cur.completedCourses, id];
        writeProgress({ ...cur, completedCourses: nextCourses });
    }, []);

    const recordCourseCheck = useCallback((id: string, passed: boolean) => {
        const cur = readProgress();
        if (cur.courseChecks[id] === true && !passed) return;
        writeProgress({
            ...cur,
            courseChecks: { ...cur.courseChecks, [id]: passed || Boolean(cur.courseChecks[id]) },
        });
    }, []);

    const recordQuizScore = useCallback((quizId: string, score: number, total: number) => {
        const cur = readProgress();
        const pct = total > 0 ? Math.round((score / total) * 100) : 0;
        const prev = cur.quizScores[quizId];
        writeProgress({
            ...cur,
            quizScores: {
                ...cur.quizScores,
                [quizId]: {
                    score,
                    total,
                    bestPercent: Math.max(prev?.bestPercent ?? 0, pct),
                    attempts: (prev?.attempts ?? 0) + 1,
                },
            },
        });
    }, []);

    const resetProgress = useCallback(() => {
        writeProgress(DEFAULT_PROGRESS);
    }, []);

    return {
        progress,
        markPartInspected,
        markStitchSimulated,
        markFabricStudied,
        markEmbroideryCompleted,
        toggleCourseCompleted,
        recordCourseCheck,
        recordQuizScore,
        resetProgress,
    };
}
