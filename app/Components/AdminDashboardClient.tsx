'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
    Download,
    LogOut,
    RefreshCw,
    Search,
    Shield,
    Trash2,
    X,
    Mail,
    Phone,
    MessageCircle,
    AlertTriangle,
    CheckCircle2,
    ArrowLeft,
} from 'lucide-react';
import type { EnquiryRecord, EnquiryStatus, StorageMode } from '../lib/enquiryStore';

const STATUSES: EnquiryStatus[] = ['New', 'Contacted', 'Quoted', 'Completed'];

const STATUS_BADGE: Record<EnquiryStatus, string> = {
    New: 'bg-[#5A1424]/15 text-[#5A1424] border-[#5A1424]/30 dark:bg-[#7A1F35]/30 dark:text-[#F5B8C6] dark:border-[#7A1F35]',
    Contacted: 'bg-sky-500/15 text-sky-800 border-sky-500/30 dark:text-sky-300',
    Quoted: 'bg-[#A67C37]/15 text-[#7A591E] border-[#A67C37]/35 dark:text-[#E6C992]',
    Completed: 'bg-emerald-500/15 text-emerald-800 border-emerald-500/30 dark:text-emerald-300',
};

function safeCsv(value: string | number | boolean | null | undefined): string {
    const raw = String(value ?? '');
    const neutralized = /^[=+\-@\t\r]/.test(raw) ? `'${raw}` : raw;
    return `"${neutralized.replace(/"/g, '""')}"`;
}

interface AdminDashboardClientProps {
    initialAuthenticated: boolean;
    initialEmail: string;
    adminConfigured: boolean;
}

export default function AdminDashboardClient({
    initialAuthenticated,
    initialEmail,
    adminConfigured,
}: AdminDashboardClientProps) {
    const [authenticated, setAuthenticated] = useState(initialAuthenticated);
    const [adminEmail, setAdminEmail] = useState(initialEmail);

    // Login state
    const [loginEmail, setLoginEmail] = useState('');
    const [loginPassword, setLoginPassword] = useState('');
    const [loginError, setLoginError] = useState<string | null>(null);
    const [loggingIn, setLoggingIn] = useState(false);

    // Data state
    const [items, setItems] = useState<EnquiryRecord[]>([]);
    const [storageMode, setStorageMode] = useState<StorageMode>('local-file');
    const [resendConfigured, setResendConfigured] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Filters
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState<'ALL' | EnquiryStatus>('ALL');
    const [dateFrom, setDateFrom] = useState('');
    const [dateTo, setDateTo] = useState('');

    // Selected detail & confirm delete
    const [selected, setSelected] = useState<EnquiryRecord | null>(null);
    const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
    const [updatingId, setUpdatingId] = useState<string | null>(null);

    const loadEnquiries = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const res = await fetch('/api/admin/enquiries', { cache: 'no-store' });
            if (res.status === 401) {
                setAuthenticated(false);
                return;
            }
            const data = (await res.json()) as {
                ok: boolean;
                items?: EnquiryRecord[];
                storageMode?: StorageMode;
                resendConfigured?: boolean;
                adminEmail?: string;
                message?: string;
            };
            if (!res.ok || !data.ok) {
                setError(data.message || 'Could not load enquiries.');
                return;
            }
            setItems(data.items ?? []);
            if (data.storageMode) setStorageMode(data.storageMode);
            setResendConfigured(Boolean(data.resendConfigured));
            if (data.adminEmail) setAdminEmail(data.adminEmail);
        } catch {
            setError('Network error while loading enquiries.');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        if (!authenticated) return;
        let active = true;
        fetch('/api/admin/enquiries', { cache: 'no-store' })
            .then(async (res) => {
                if (!active) return;
                if (res.status === 401) {
                    setAuthenticated(false);
                    return;
                }
                const data = (await res.json()) as {
                    ok: boolean;
                    items?: EnquiryRecord[];
                    storageMode?: StorageMode;
                    resendConfigured?: boolean;
                    adminEmail?: string;
                    message?: string;
                };
                if (!active) return;
                if (!res.ok || !data.ok) {
                    setError(data.message || 'Could not load enquiries.');
                    return;
                }
                setItems(data.items ?? []);
                if (data.storageMode) setStorageMode(data.storageMode);
                setResendConfigured(Boolean(data.resendConfigured));
                if (data.adminEmail) setAdminEmail(data.adminEmail);
            })
            .catch(() => {
                if (active) setError('Network error while loading enquiries.');
            });
        return () => {
            active = false;
        };
    }, [authenticated]);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoginError(null);
        setLoggingIn(true);
        try {
            const res = await fetch('/api/admin/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: loginEmail, password: loginPassword }),
            });
            const data = (await res.json()) as { ok: boolean; message?: string; email?: string };
            if (!res.ok || !data.ok) {
                setLoginError(data.message || 'Login failed.');
                return;
            }
            setAdminEmail(data.email || loginEmail);
            setAuthenticated(true);
            setLoginPassword('');
        } catch {
            setLoginError('Network error while signing in.');
        } finally {
            setLoggingIn(false);
        }
    };

    const handleLogout = async () => {
        await fetch('/api/admin/logout', { method: 'POST' });
        setAuthenticated(false);
        setItems([]);
        setSelected(null);
    };

    const handleStatusChange = async (id: string, status: EnquiryStatus) => {
        setUpdatingId(id);
        setError(null);
        try {
            const res = await fetch(`/api/admin/enquiries/${encodeURIComponent(id)}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status }),
            });
            const data = (await res.json()) as { ok: boolean; record?: EnquiryRecord; message?: string };
            if (!res.ok || !data.ok || !data.record) {
                setError(data.message || 'Failed to update status.');
                return;
            }
            setItems((prev) => prev.map((it) => (it.id === id ? data.record! : it)));
            if (selected?.id === id) setSelected(data.record);
        } catch {
            setError('Network error while updating status.');
        } finally {
            setUpdatingId(null);
        }
    };

    const handleDelete = async (id: string) => {
        setError(null);
        try {
            const res = await fetch(`/api/admin/enquiries/${encodeURIComponent(id)}`, {
                method: 'DELETE',
            });
            if (!res.ok) {
                setError('Could not delete enquiry.');
                return;
            }
            setItems((prev) => prev.filter((it) => it.id !== id));
            if (selected?.id === id) setSelected(null);
            setConfirmDeleteId(null);
        } catch {
            setError('Network error while deleting enquiry.');
        }
    };

    const filtered = useMemo(() => {
        const q = search.trim().toLowerCase();
        return items.filter((it) => {
            if (statusFilter !== 'ALL' && it.status !== statusFilter) return false;
            if (dateFrom && it.createdAt.slice(0, 10) < dateFrom) return false;
            if (dateTo && it.createdAt.slice(0, 10) > dateTo) return false;
            if (q) {
                const hay = [it.id, it.name, it.email, it.phone, it.product, it.enquiryType, it.message]
                    .join(' ')
                    .toLowerCase();
                if (!hay.includes(q)) return false;
            }
            return true;
        });
    }, [items, search, statusFilter, dateFrom, dateTo]);

    const handleExportCsv = () => {
        const header = [
            'ID',
            'Date',
            'Status',
            'Enquiry Type',
            'Name',
            'Email',
            'Phone',
            'Product',
            'Cut Format',
            'Quantity',
            'Email Sent',
            'Message',
        ];
        const rows = filtered.map((it) => [
            it.id,
            it.createdAt,
            it.status,
            it.enquiryType,
            it.name,
            it.email,
            it.phone,
            it.product,
            it.cutFormat,
            it.quantity,
            it.emailSent ? 'Yes' : 'No',
            it.message,
        ]);
        const csv = [header, ...rows].map((row) => row.map(safeCsv).join(',')).join('\n');
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `magray-enquiries-${new Date().toISOString().slice(0, 10)}.csv`;
        a.click();
        URL.revokeObjectURL(url);
    };

    const counts = useMemo(() => {
        const c = { total: items.length, New: 0, Contacted: 0, Quoted: 0, Completed: 0 };
        for (const it of items) c[it.status] += 1;
        return c;
    }, [items]);

    if (!authenticated) {
        return (
            <main className="min-h-screen bg-[#FAF7F2] dark:bg-[#110E0D] flex items-center justify-center px-4 py-12">
                <div className="w-full max-w-md bg-white dark:bg-[#181312] border border-[#D9CBB6] dark:border-[#D4AF72]/25 p-8 shadow-xl space-y-6">
                    <div className="text-center space-y-2">
                        <div className="w-11 h-11 mx-auto border border-[#A67C37]/40 bg-[#F2ECE1] dark:bg-[#14100F] flex items-center justify-center text-[#5A1424] dark:text-[#D4AF72]">
                            <Shield size={20} strokeWidth={1.5} />
                        </div>
                        <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#A67C37] dark:text-[#D4AF72]">
                            Magray Textiles
                        </p>
                        <h1 className="font-serif text-3xl font-medium text-[#1C1917] dark:text-[#F5EFE6]">
                            Enquiry Admin Console
                        </h1>
                        <p className="text-xs text-[#5C534A] dark:text-[#BFB4A6]">
                            Authorised administrators only. Credentials are verified server-side.
                        </p>
                    </div>

                    {!adminConfigured && (
                        <div className="p-3.5 border border-amber-500/40 bg-amber-500/10 text-amber-900 dark:text-amber-200 text-xs leading-relaxed flex items-start gap-2">
                            <AlertTriangle size={15} className="shrink-0 mt-0.5" />
                            <span>
                                Admin login is not yet configured. Set <code className="font-mono">ADMIN_EMAIL</code>, <code className="font-mono">ADMIN_PASSWORD</code>, and <code className="font-mono">ADMIN_SESSION_SECRET</code> in environment variables.
                            </span>
                        </div>
                    )}

                    {loginError && (
                        <div className="p-3 border border-rose-500/40 bg-rose-500/10 text-rose-800 dark:text-rose-300 text-xs">
                            {loginError}
                        </div>
                    )}

                    <form onSubmit={handleLogin} className="space-y-4">
                        <div>
                            <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C534A] dark:text-[#BFB4A6] mb-1.5">
                                Administrator Email
                            </label>
                            <input
                                type="email"
                                required
                                autoComplete="username"
                                value={loginEmail}
                                onChange={(e) => setLoginEmail(e.target.value)}
                                className="w-full px-4 py-2.5 border border-[#D9CBB6] bg-[#FAF7F2]/60 text-[#1C1917] dark:border-[#D4AF72]/25 dark:bg-[#14100F] dark:text-[#F5EFE6] text-base sm:text-sm focus:outline-none focus:border-[#A67C37]"
                            />
                        </div>
                        <div>
                            <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C534A] dark:text-[#BFB4A6] mb-1.5">
                                Password
                            </label>
                            <input
                                type="password"
                                required
                                autoComplete="current-password"
                                value={loginPassword}
                                onChange={(e) => setLoginPassword(e.target.value)}
                                className="w-full px-4 py-2.5 border border-[#D9CBB6] bg-[#FAF7F2]/60 text-[#1C1917] dark:border-[#D4AF72]/25 dark:bg-[#14100F] dark:text-[#F5EFE6] text-base sm:text-sm focus:outline-none focus:border-[#A67C37]"
                            />
                        </div>
                        <button
                            type="submit"
                            disabled={loggingIn}
                            className="w-full py-3 bg-[#5A1424] hover:bg-[#3F0D18] text-[#FAF7F2] dark:bg-[#D4AF72] dark:hover:bg-[#E2C28E] dark:text-[#110E0D] text-xs font-bold uppercase tracking-[0.18em] transition-colors disabled:opacity-50 cursor-pointer"
                        >
                            {loggingIn ? 'Signing In...' : 'Sign In'}
                        </button>
                    </form>

                    <div className="pt-2 text-center">
                        <Link
                            href="/"
                            className="inline-flex items-center gap-1.5 text-xs text-[#5C534A] hover:text-[#5A1424] dark:text-[#BFB4A6] dark:hover:text-[#D4AF72]"
                        >
                            <ArrowLeft size={13} /> Return to website
                        </Link>
                    </div>
                </div>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-[#FAF7F2] text-[#1C1917] dark:bg-[#110E0D] dark:text-[#F5EFE6]">
            {/* Top Bar */}
            <header className="border-b border-[#E6DDD0] dark:border-[#D4AF72]/20 bg-white dark:bg-[#181312]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-4 flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#A67C37] dark:text-[#D4AF72]">
                            Magray Textiles • Admin Console
                        </p>
                        <h1 className="font-serif text-2xl sm:text-3xl font-medium">
                            Enquiry Management
                        </h1>
                    </div>
                    <div className="flex flex-wrap items-center gap-2.5 text-xs">
                        <span className="text-[#5C534A] dark:text-[#BFB4A6] hidden sm:inline">
                            {adminEmail}
                        </span>
                        <button
                            type="button"
                            onClick={() => void loadEnquiries()}
                            className="inline-flex items-center gap-1.5 px-3 py-2 border border-[#D9CBB6] dark:border-[#D4AF72]/30 hover:border-[#A67C37] cursor-pointer"
                        >
                            <RefreshCw size={13} className={loading ? 'animate-spin' : ''} /> Refresh
                        </button>
                        <button
                            type="button"
                            onClick={handleExportCsv}
                            className="inline-flex items-center gap-1.5 px-3 py-2 border border-[#5A1424] text-[#5A1424] hover:bg-[#5A1424] hover:text-white dark:border-[#D4AF72] dark:text-[#D4AF72] dark:hover:bg-[#D4AF72] dark:hover:text-[#110E0D] cursor-pointer font-semibold"
                        >
                            <Download size={13} /> Export CSV
                        </button>
                        <button
                            type="button"
                            onClick={() => void handleLogout()}
                            className="inline-flex items-center gap-1.5 px-3 py-2 bg-[#1C1917] text-[#FAF7F2] dark:bg-white/10 hover:bg-[#5A1424] cursor-pointer font-semibold"
                        >
                            <LogOut size={13} /> Logout
                        </button>
                    </div>
                </div>
            </header>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-8 space-y-6">
                {/* Honest Infrastructure Status Banners */}
                <div className="flex flex-wrap gap-2.5 text-[11px]">
                    <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 border ${
                            storageMode === 'upstash-redis'
                                ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-800 dark:text-emerald-300'
                                : 'border-amber-500/40 bg-amber-500/10 text-amber-900 dark:text-amber-200'
                        }`}
                    >
                        {storageMode === 'upstash-redis' ? (
                            <CheckCircle2 size={13} />
                        ) : (
                            <AlertTriangle size={13} />
                        )}
                        Storage: <strong>{storageMode}</strong>
                        {storageMode !== 'upstash-redis' && ' (configure Upstash Redis for durable Vercel persistence)'}
                    </span>

                    <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 border ${
                            resendConfigured
                                ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-800 dark:text-emerald-300'
                                : 'border-amber-500/40 bg-amber-500/10 text-amber-900 dark:text-amber-200'
                        }`}
                    >
                        {resendConfigured ? <CheckCircle2 size={13} /> : <AlertTriangle size={13} />}
                        Resend Email: <strong>{resendConfigured ? 'Configured' : 'Not Configured'}</strong>
                    </span>
                </div>

                {error && (
                    <div className="p-3.5 border border-rose-500/40 bg-rose-500/10 text-rose-800 dark:text-rose-300 text-xs">
                        {error}
                    </div>
                )}

                {/* Summary Stats */}
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                    {[
                        { label: 'Total', value: counts.total },
                        { label: 'New', value: counts.New },
                        { label: 'Contacted', value: counts.Contacted },
                        { label: 'Quoted', value: counts.Quoted },
                        { label: 'Completed', value: counts.Completed },
                    ].map((s) => (
                        <div
                            key={s.label}
                            className="bg-white dark:bg-[#181312] border border-[#E6DDD0] dark:border-[#D4AF72]/20 p-4"
                        >
                            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#8A7E70]">
                                {s.label}
                            </p>
                            <p className="font-serif text-3xl font-medium mt-1">{s.value}</p>
                        </div>
                    ))}
                </div>

                {/* Search & Filters */}
                <div className="bg-white dark:bg-[#181312] border border-[#E6DDD0] dark:border-[#D4AF72]/20 p-4 flex flex-col lg:flex-row gap-3 items-stretch lg:items-center justify-between">
                    <div className="flex flex-wrap items-center gap-1.5">
                        {(['ALL', ...STATUSES] as const).map((st) => (
                            <button
                                key={st}
                                type="button"
                                onClick={() => setStatusFilter(st)}
                                className={`px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] border cursor-pointer ${
                                    statusFilter === st
                                        ? 'bg-[#5A1424] text-[#FAF7F2] border-[#5A1424] dark:bg-[#D4AF72] dark:text-[#110E0D] dark:border-[#D4AF72]'
                                        : 'border-[#D9CBB6] text-[#5C534A] dark:border-[#D4AF72]/25 dark:text-[#BFB4A6]'
                                }`}
                            >
                                {st}
                            </button>
                        ))}
                    </div>

                    <div className="flex flex-col sm:flex-row gap-2">
                        <div className="relative flex-1 sm:w-64">
                            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8A7E70]" />
                            <input
                                type="text"
                                placeholder="Search name, product, email..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="w-full pl-9 pr-3 py-2 border border-[#D9CBB6] bg-[#FAF7F2]/60 dark:border-[#D4AF72]/25 dark:bg-[#14100F] text-xs focus:outline-none focus:border-[#A67C37]"
                            />
                        </div>
                        <input
                            type="date"
                            aria-label="Filter from date"
                            value={dateFrom}
                            onChange={(e) => setDateFrom(e.target.value)}
                            className="px-2.5 py-2 border border-[#D9CBB6] bg-[#FAF7F2]/60 dark:border-[#D4AF72]/25 dark:bg-[#14100F] text-xs"
                        />
                        <input
                            type="date"
                            aria-label="Filter to date"
                            value={dateTo}
                            onChange={(e) => setDateTo(e.target.value)}
                            className="px-2.5 py-2 border border-[#D9CBB6] bg-[#FAF7F2]/60 dark:border-[#D4AF72]/25 dark:bg-[#14100F] text-xs"
                        />
                    </div>
                </div>

                {/* Enquiry Table */}
                <div className="bg-white dark:bg-[#181312] border border-[#E6DDD0] dark:border-[#D4AF72]/20 overflow-x-auto">
                    <table className="w-full text-left text-xs min-w-[760px]">
                        <thead className="bg-[#F2ECE1] dark:bg-[#14100F] border-b border-[#E6DDD0] dark:border-[#D4AF72]/20 text-[10px] uppercase tracking-[0.14em] text-[#5C534A] dark:text-[#BFB4A6]">
                            <tr>
                                <th className="py-3 px-4">Ref / Date</th>
                                <th className="py-3 px-4">Customer</th>
                                <th className="py-3 px-4">Product &amp; Qty</th>
                                <th className="py-3 px-4">Type</th>
                                <th className="py-3 px-4">Email</th>
                                <th className="py-3 px-4">Status</th>
                                <th className="py-3 px-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E6DDD0] dark:divide-[#D4AF72]/15">
                            {filtered.length === 0 ? (
                                <tr>
                                    <td colSpan={7} className="py-12 text-center text-[#8A7E70]">
                                        {loading ? 'Loading enquiries...' : 'No enquiries match your filters.'}
                                    </td>
                                </tr>
                            ) : (
                                filtered.map((it) => (
                                    <tr key={it.id} className="hover:bg-[#FAF7F2]/80 dark:hover:bg-[#1E1816]">
                                        <td className="py-3.5 px-4 font-mono">
                                            <div className="font-bold">{it.id}</div>
                                            <div className="text-[10px] text-[#8A7E70]">
                                                {it.createdAt.slice(0, 10)}
                                            </div>
                                        </td>
                                        <td className="py-3.5 px-4">
                                            <div className="font-semibold">{it.name}</div>
                                            <div className="text-[11px] text-[#5C534A] dark:text-[#BFB4A6]">
                                                {it.email}
                                            </div>
                                        </td>
                                        <td className="py-3.5 px-4">
                                            <div className="font-semibold">{it.product}</div>
                                            <div className="text-[11px] text-[#5C534A] dark:text-[#BFB4A6]">
                                                {it.cutFormat} {it.quantity ? `• ${it.quantity}` : ''}
                                            </div>
                                        </td>
                                        <td className="py-3.5 px-4 text-[11px]">{it.enquiryType}</td>
                                        <td className="py-3.5 px-4">
                                            <span
                                                className={`inline-block px-2 py-0.5 text-[10px] font-bold border ${
                                                    it.emailSent
                                                        ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                                                        : 'border-amber-500/30 bg-amber-500/10 text-amber-800 dark:text-amber-300'
                                                }`}
                                            >
                                                {it.emailSent ? 'Sent' : 'Not sent'}
                                            </span>
                                        </td>
                                        <td className="py-3.5 px-4">
                                            <select
                                                aria-label={`Status for ${it.name}`}
                                                disabled={updatingId === it.id}
                                                value={it.status}
                                                onChange={(e) =>
                                                    void handleStatusChange(
                                                        it.id,
                                                        e.target.value as EnquiryStatus
                                                    )
                                                }
                                                className={`px-2 py-1 text-[11px] font-bold border cursor-pointer ${STATUS_BADGE[it.status]}`}
                                            >
                                                {STATUSES.map((s) => (
                                                    <option key={s} value={s}>
                                                        {s}
                                                    </option>
                                                ))}
                                            </select>
                                        </td>
                                        <td className="py-3.5 px-4 text-right space-x-2 whitespace-nowrap">
                                            <button
                                                type="button"
                                                onClick={() => setSelected(it)}
                                                className="text-[11px] font-bold uppercase tracking-wider text-[#5A1424] dark:text-[#D4AF72] hover:underline cursor-pointer"
                                            >
                                                View
                                            </button>
                                            {confirmDeleteId === it.id ? (
                                                <button
                                                    type="button"
                                                    onClick={() => void handleDelete(it.id)}
                                                    className="text-[11px] font-bold text-rose-600 cursor-pointer"
                                                >
                                                    Confirm
                                                </button>
                                            ) : (
                                                <button
                                                    type="button"
                                                    onClick={() => setConfirmDeleteId(it.id)}
                                                    aria-label={`Delete enquiry ${it.id}`}
                                                    className="text-[#8A7E70] hover:text-rose-600 cursor-pointer align-middle"
                                                >
                                                    <Trash2 size={14} />
                                                </button>
                                            )}
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Detail Drawer */}
            {selected && (
                <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true">
                    <div className="fixed inset-0 bg-black/50" onClick={() => setSelected(null)} />
                    <div className="relative z-10 w-full max-w-md h-full bg-[#FAF7F2] dark:bg-[#14100F] border-l border-[#D9CBB6] dark:border-[#D4AF72]/25 p-6 overflow-y-auto space-y-5">
                        <div className="flex items-start justify-between border-b border-[#E6DDD0] dark:border-[#D4AF72]/15 pb-4">
                            <div>
                                <p className="font-mono text-xs text-[#A67C37] dark:text-[#D4AF72]">
                                    {selected.id}
                                </p>
                                <h2 className="font-serif text-2xl font-medium mt-0.5">
                                    {selected.name}
                                </h2>
                                <p className="text-[11px] text-[#8A7E70]">
                                    {selected.createdAt.replace('T', ' ').slice(0, 19)} UTC
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={() => setSelected(null)}
                                aria-label="Close detail panel"
                                className="p-2 border border-[#D9CBB6] dark:border-[#D4AF72]/30 cursor-pointer"
                            >
                                <X size={16} />
                            </button>
                        </div>

                        <div className="space-y-3 text-sm">
                            <div>
                                <p className="text-[10px] uppercase tracking-wider text-[#8A7E70] font-bold">
                                    Contact
                                </p>
                                <div className="flex flex-col gap-1.5 mt-1 text-xs">
                                    <a href={`mailto:${selected.email}`} className="inline-flex items-center gap-2 hover:underline">
                                        <Mail size={13} /> {selected.email}
                                    </a>
                                    <a href={`tel:${selected.phone}`} className="inline-flex items-center gap-2 hover:underline">
                                        <Phone size={13} /> {selected.phone}
                                    </a>
                                    <a
                                        href={`https://wa.me/${selected.phone.replace(/\D/g, '')}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 text-emerald-700 dark:text-emerald-400 hover:underline"
                                    >
                                        <MessageCircle size={13} /> Message Customer on WhatsApp
                                    </a>
                                </div>
                            </div>

                            <div className="pt-3 border-t border-[#E6DDD0] dark:border-[#D4AF72]/15 grid grid-cols-2 gap-3 text-xs">
                                <div>
                                    <p className="text-[10px] uppercase tracking-wider text-[#8A7E70] font-bold">Product</p>
                                    <p className="font-semibold mt-0.5">{selected.product}</p>
                                </div>
                                <div>
                                    <p className="text-[10px] uppercase tracking-wider text-[#8A7E70] font-bold">Type</p>
                                    <p className="font-semibold mt-0.5">{selected.enquiryType}</p>
                                </div>
                                <div>
                                    <p className="text-[10px] uppercase tracking-wider text-[#8A7E70] font-bold">Cut Format</p>
                                    <p className="font-semibold mt-0.5">{selected.cutFormat}</p>
                                </div>
                                <div>
                                    <p className="text-[10px] uppercase tracking-wider text-[#8A7E70] font-bold">Quantity</p>
                                    <p className="font-semibold mt-0.5">{selected.quantity || 'Not specified'}</p>
                                </div>
                            </div>

                            <div className="pt-3 border-t border-[#E6DDD0] dark:border-[#D4AF72]/15 text-xs">
                                <p className="text-[10px] uppercase tracking-wider text-[#8A7E70] font-bold mb-1">
                                    Message
                                </p>
                                <p className="whitespace-pre-wrap leading-relaxed bg-white dark:bg-[#181312] p-3 border border-[#E6DDD0] dark:border-[#D4AF72]/15">
                                    {selected.message || 'No additional message.'}
                                </p>
                            </div>

                            {selected.emailError && (
                                <p className="text-[11px] text-rose-700 dark:text-rose-400">
                                    Email error: {selected.emailError}
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </main>
    );
}
