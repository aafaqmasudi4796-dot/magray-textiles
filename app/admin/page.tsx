import type { Metadata } from 'next';
import React, { Suspense } from 'react';
import { getAuthenticatedAdmin, isAdminConfigured } from '../lib/adminAuth';
import AdminDashboardClient from '../Components/AdminDashboardClient';

export const metadata: Metadata = {
    title: 'Admin Console | Magray Textiles',
    robots: { index: false, follow: false },
};

async function AdminSessionGate() {
    const admin = await getAuthenticatedAdmin();
    return (
        <AdminDashboardClient
            initialAuthenticated={Boolean(admin)}
            initialEmail={admin?.email || ''}
            adminConfigured={isAdminConfigured()}
        />
    );
}

export default function AdminPage() {
    return (
        <Suspense
            fallback={
                <main className="min-h-screen bg-[#FAF7F2] dark:bg-[#110E0D] flex items-center justify-center text-xs uppercase tracking-[0.2em] text-[#8A7E70]">
                    Loading Admin Console...
                </main>
            }
        >
            <AdminSessionGate />
        </Suspense>
    );
}
