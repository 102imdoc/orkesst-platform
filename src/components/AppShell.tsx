'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { Sidebar } from '@/components/Sidebar';
import { Topbar } from '@/components/Topbar';

export function AppShell({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    
    // Check if we are in demo, landing or login modes
    const isSpecialRoute = pathname?.startsWith('/demo') || pathname === '/login' || pathname === '/landing' || pathname?.startsWith('/docs');

    if (isSpecialRoute) {
        return (
            <div 
                style={{ 
                    minHeight: '100vh', 
                    backgroundColor: '#020617', 
                    width: '100%', 
                    overflowX: 'hidden',
                    color: '#f1f5f9'
                }}
            >
                {children}
            </div>
        );
    }

    return (
        <div className="layout-root">
            <Sidebar />
            <main className="main-content">
                <Topbar />
                <div className="page-container">
                    {children}
                </div>
            </main>
        </div>
    );
}
