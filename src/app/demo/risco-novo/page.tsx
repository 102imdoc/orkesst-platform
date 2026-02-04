'use client';

import React from 'react';
import { EmployeeDashboard } from '@/components/employee/EmployeeDashboard';

export default function RiscoNovoPage() {
    return (
        <div className="animate-in fade-in duration-700">
            <div className="mb-12">
                <div className="flex items-center gap-3 mb-4">
                    <span className="w-1 h-6 bg-orange-500 rounded-full" />
                    <h1 className="text-4xl font-black text-white italic tracking-tighter uppercase">
                        Cenário 2: Novo Risco Detectado
                    </h1>
                </div>
                <div className="flex gap-4">
                    <span className="pill pill-warning">Monitoramento Ativo</span>
                    <span className="text-white/40 text-xs font-bold uppercase tracking-widest flex items-center">
                        Ruído detectado: 92dB
                    </span>
                </div>
            </div>

            <EmployeeDashboard demoMode />
        </div>
    );
}
