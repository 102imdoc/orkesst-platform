'use client';

import React from 'react';
import { EmployeeDashboard } from '@/components/employee/EmployeeDashboard';

export default function EpiFalhaPage() {
    return (
        <div className="animate-in fade-in duration-700">
            <div className="mb-12">
                <div className="flex items-center gap-3 mb-4">
                    <span className="w-1 h-6 bg-red-500 rounded-full" />
                    <h1 className="text-4xl font-black text-white italic tracking-tighter uppercase">
                        Cenário 4: Falha de EPI
                    </h1>
                </div>
                <div className="flex gap-4">
                    <span className="pill pill-error">Proteção Inválida</span>
                </div>
            </div>

            <EmployeeDashboard demoMode />
        </div>
    );
}
