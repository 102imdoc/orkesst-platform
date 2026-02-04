'use client';

import React from 'react';
import { FinancialAdvisoryHub } from '@/app/operational/components/FinancialAdvisoryHub';

export default function FinancialAdvisoryPage() {
    return (
        <div className="min-h-screen bg-[#050505] p-8 md:p-12 lg:p-16">
            <header className="mb-12">
                <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500 flex items-center justify-center font-black text-emerald-950">F</div>
                    <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/30">Financial Copilot & Advisory</span>
                </div>
                <h1 className="text-4xl md:text-5xl font-black tracking-tighter text-white">HUB de Inteligência Financeira</h1>
                <p className="text-white/40 mt-4 text-lg font-medium max-w-2xl">
                    Otimização de orçamento SST através da Cadeia de Causalidade. Transformando risco jurídico em retorno estratégico.
                </p>
            </header>

            <FinancialAdvisoryHub companyId="company-preview" />
            
            <footer className="mt-20 pt-8 border-t border-white/5 text-center">
                 <p className="text-[10px] font-bold text-white/10 uppercase tracking-widest">Orkesst Forensic Finance Engine — All rights reserved.</p>
            </footer>
        </div>
    );
}
