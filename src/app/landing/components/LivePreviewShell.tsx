'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Building2, ShieldCheck, BarChart3, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const contextTabs = [
    { id: 'employee', label: 'Colaborador', icon: User, path: '/demo/employee' },
    { id: 'clinic', label: 'Clínica', icon: Building2, path: '/demo/clinic' },
    { id: 'company', label: 'Empresa', icon: ShieldCheck, path: '/demo/company' },
    { id: 'finops', label: 'Financeiro', icon: BarChart3, path: '/demo/finops' }
];

export function LivePreviewShell({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const activeContext = contextTabs.find(tab => pathname === tab.path) || contextTabs[0];

    return (
        <div className="w-full max-w-6xl mx-auto rounded-[40px] border border-white/5 bg-[#080808]/80 backdrop-blur-3xl overflow-hidden shadow-2xl flex flex-col h-[700px]">
            {/* Header / Tabs */}
            <div className="flex items-center justify-between px-10 py-6 border-b border-white/5 bg-white/[0.02]">
                <div className="flex items-center gap-6">
                    {contextTabs.map((tab) => {
                        const Icon = tab.icon;
                        const isActive = pathname === tab.path;
                        return (
                            <Link 
                                key={tab.id} 
                                href={tab.path}
                                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${
                                    isActive ? 'bg-emerald-500 text-emerald-950 shadow-glow-primary' : 'text-white/40 hover:text-white hover:bg-white/5'
                                }`}
                            >
                                <Icon size={14} />
                                {tab.label}
                            </Link>
                        );
                    })}
                </div>
                <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-500/5 border border-emerald-500/20 text-emerald-400 text-[10px] font-black uppercase tracking-widest">
                    <Sparkles size={12} />
                    Modo Sandbox Ativo
                </div>
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-y-auto p-10 custom-scrollbar relative">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={pathname}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                    >
                        {children}
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Footer / Context Info */}
            <div className="px-10 py-4 bg-black/40 border-t border-white/5 flex justify-between items-center text-[10px] font-bold text-white/20 uppercase tracking-widest">
                <span>Orkesst Platform // Live Preview // Context: {activeContext.id}</span>
                <span>v1.2 // Sandbox_Ready</span>
            </div>
        </div>
    );
}
