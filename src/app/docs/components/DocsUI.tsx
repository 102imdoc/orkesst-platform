'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const docNavigation = [
    {
        title: 'Introdução',
        items: [
            { id: 'visao-geral', label: 'Visão Geral' },
            { id: 'para-quem', label: 'Para quem é' },
            { id: 'problemas', label: 'O que resolvemos' }
        ]
    },
    {
        title: 'Funcionamento',
        items: [
            { id: 'causalidade', label: 'Cadeia de Causalidade' },
            { id: 'ghe-pgr', label: 'Riscos, GHE e PGR' },
            { id: 'epi-governanca', label: 'EPIs e Governança' }
        ]
    },
    {
        title: 'Interface',
        items: [
            { id: 'dashboard', label: 'Dashboard Colaborador' },
            { id: 'copilot', label: 'Copilot Inteligente' }
        ]
    },
    {
        title: 'Governança',
        items: [
            { id: 'auditoria', label: 'Auditoria e LGPD' },
            { id: 'compliance', label: 'Base Legal' }
        ]
    }
];

export function DocsLayout({ children }: { children: React.ReactNode }) {
    const [sidebarOpen, setSidebarOpen] = useState(true);

    return (
        <div className="min-h-screen bg-[#050505] text-[#e5e5e5] font-sans">
            {/* Header / Docs Search */}
            <header className="fixed top-0 w-full h-16 border-b border-white/5 bg-[#050505]/80 backdrop-blur-md z-50 flex items-center justify-between px-8">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center font-black text-emerald-950 shadow-[0_0_20px_rgba(16,185,129,0.3)]">A</div>
                    <span className="font-bold tracking-tight">Documetação <span className="text-white/40 font-medium">Oficial</span></span>
                </div>
                <div className="flex items-center gap-4">
                    <div className="bg-white/5 border border-white/10 rounded-full px-4 py-1.5 flex items-center gap-2 group hover:border-white/20 transition-all cursor-pointer">
                        <span className="text-xs text-white/30">Busca rápida...</span>
                        <kbd className="bg-white/10 text-[10px] text-white/40 px-1.5 rounded">⌘K</kbd>
                    </div>
                    <button className="text-sm font-bold text-emerald-400 hover:text-emerald-300">Solicitar Demo</button>
                </div>
            </header>

            <div className="flex pt-16 h-screen">
                {/* Desktop Sidebar */}
                <aside className={`w-72 border-r border-white/5 h-full overflow-y-auto hidden md:block p-8 custom-scrollbar`}>
                    <nav className="space-y-10">
                        {docNavigation.map((group) => (
                            <div key={group.title}>
                                <h3 className="text-[10px] font-bold uppercase tracking-[0.25em] text-white/20 mb-4">{group.title}</h3>
                                <ul className="space-y-1">
                                    {group.items.map((item) => (
                                        <li key={item.id}>
                                            <a 
                                                href={`#${item.id}`}
                                                className="block px-3 py-2 text-sm font-medium text-white/50 hover:text-white hover:bg-white/5 rounded-lg transition-all"
                                            >
                                                {item.label}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </nav>
                </aside>

                {/* Content */}
                <main className="flex-1 overflow-y-auto p-8 md:p-16 lg:p-24 scroll-smooth custom-scrollbar">
                    <div className="max-w-3xl border-l border-white/5 pl-8 md:pl-12">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
}

export function DocSection({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
    return (
        <section id={id} className="mb-24 scroll-mt-32 group">
            <h2 className="text-3xl font-black tracking-tighter text-white mb-6 flex items-center gap-3">
                 {/* Invisible anchor for precise scrolling */}
                 <span className="opacity-0 group-hover:opacity-100 text-emerald-500/40 text-sm font-mono mt-2 transition-opacity select-none">#</span>
                 {title}
            </h2>
            <div className="text-white/60 leading-relaxed space-y-4 text-[16px]">
                {children}
            </div>
        </section>
    );
}
