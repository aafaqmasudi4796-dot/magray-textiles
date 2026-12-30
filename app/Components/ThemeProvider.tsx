'use client';

import React, { createContext, useContext, useCallback, useSyncExternalStore } from 'react';
import { Sun, Moon } from 'lucide-react';

export type Theme = 'light' | 'dark';

interface ThemeContextValue {
    theme: Theme;
    toggleTheme: () => void;
    setTheme: (theme: Theme) => void;
    mounted: boolean;
}

const ThemeContext = createContext<ThemeContextValue>({
    theme: 'dark',
    toggleTheme: () => {},
    setTheme: () => {},
    mounted: false,
});

const STORAGE_KEY = 'magray-theme';
const themeListeners = new Set<() => void>();

function applyThemeToDocument(theme: Theme) {
    if (typeof document === 'undefined') return;
    const root = document.documentElement;
    if (theme === 'dark') {
        root.classList.add('dark');
        root.style.colorScheme = 'dark';
    } else {
        root.classList.remove('dark');
        root.style.colorScheme = 'light';
    }
}

function subscribeTheme(onStoreChange: () => void) {
    themeListeners.add(onStoreChange);

    const handleStorage = (event: StorageEvent) => {
        if (event.key === STORAGE_KEY) {
            const next: Theme = event.newValue === 'light' ? 'light' : 'dark';
            applyThemeToDocument(next);
            onStoreChange();
        }
    };

    window.addEventListener('storage', handleStorage);
    return () => {
        themeListeners.delete(onStoreChange);
        window.removeEventListener('storage', handleStorage);
    };
}

function getThemeSnapshot(): Theme {
    return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
}

function getServerThemeSnapshot(): Theme {
    return 'dark';
}

function subscribeMounted() {
    return () => {};
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
    const theme = useSyncExternalStore(
        subscribeTheme,
        getThemeSnapshot,
        getServerThemeSnapshot
    );
    const mounted = useSyncExternalStore(
        subscribeMounted,
        () => true,
        () => false
    );

    const setTheme = useCallback((next: Theme) => {
        applyThemeToDocument(next);
        try {
            localStorage.setItem(STORAGE_KEY, next);
        } catch {
            // ignore storage errors
        }
        themeListeners.forEach((listener) => listener());
    }, []);

    const toggleTheme = useCallback(() => {
        const current = getThemeSnapshot();
        setTheme(current === 'dark' ? 'light' : 'dark');
    }, [setTheme]);

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme, setTheme, mounted }}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    return useContext(ThemeContext);
}

export function ThemeToggle({
    onDarkSurface = false,
    className = '',
}: {
    onDarkSurface?: boolean;
    className?: string;
}) {
    const { theme, toggleTheme, mounted } = useTheme();
    const isDark = theme === 'dark';

    const label = isDark ? 'Switch to light mode' : 'Switch to dark mode';

    const surfaceStyles = onDarkSurface
        ? 'bg-white/15 hover:bg-white/25 border-white/25 text-amber-300'
        : 'bg-slate-900/5 hover:bg-slate-900/10 border-slate-900/15 text-slate-800 dark:bg-white/10 dark:hover:bg-white/20 dark:border-white/20 dark:text-amber-300';

    return (
        <button
            type="button"
            onClick={toggleTheme}
            aria-label={label}
            title={label}
            className={`relative inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full border backdrop-blur-md transition-all duration-300 cursor-pointer shrink-0 hover:scale-105 active:scale-95 shadow-sm touch-manipulation ${surfaceStyles} ${className}`}
        >
            {mounted ? (
                isDark ? (
                    <Sun size={18} className="text-amber-300 transition-transform duration-300 rotate-0" />
                ) : (
                    <Moon size={18} className={onDarkSurface ? 'text-white' : 'text-slate-800'} />
                )
            ) : (
                <Sun size={18} className="opacity-0" />
            )}
        </button>
    );
}
