'use client';

import React from 'react';
import { EmployeeDashboard } from '@/components/employee/EmployeeDashboard';

export default function EpiMitigandoPage() {
    return (
        <div className="animate-in fade-in duration-700">
            <div className="mb-12">
                <div className="flex items-center gap-3 mb-4">
                    <span className="w-1 h-6 bg-emerald-500 rounded-full" />
                    <h1 className="text-4xl font-black text-white italic tracking-tighter uppercase">
                        Cenário 3: EPI Mitigando
                    </h1>
                </div>
                <div className="flex gap-4">
                    <span className="pill pill-success">Zona Segura</span>
                </div>
            </div>

            <EmployeeDashboard demoMode />
        </div>
    );
}
