'use client';

import React from 'react';
import { motion } from 'framer-motion';

export function BeforeAndAfter() {
    return (
        <section className="px-8 py-40 max-w-7xl mx-auto">
            <div className="text-center mb-24">
                <span className="text-emerald-400 text-xs font-bold uppercase tracking-widest mb-4 block">A Revolução na Gestão</span>
                <h2 className="text-4xl md:text-5xl font-black tracking-tighter">O Ciclo Fragmentado <span className="text-white/20">vs.</span> A Cadeia Orkesst</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative">
                {/* Legacy approach */}
                <div className="p-12 bg-white/[0.01] border border-white/5 rounded-[40px] opacity-60 hover:opacity-100 transition-opacity">
                    <h3 className="text-red-400/80 font-bold mb-8 flex items-center gap-2">
                        <span className="text-xl">❌</span> O Cenário Comum
                    </h3>
                    <div className="space-y-6">
                        {['PGR em PDF Estático', 'Planilhas de EPI Manuais', 'eSocial como Carga Reativa', 'ASOs sem Vínculo com Risco'].map(txt => (
                            <div key={txt} className="flex items-center gap-4 text-white/40 text-sm font-medium border-b border-white/5 pb-4 last:border-0">
                                <div className="w-2 h-2 rounded-full bg-red-400/20" />
                                {txt}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Orkesst approach */}
                <div className="flex flex-col gap-4">
                    <div className="flex items-center gap-3">
                        <span className="text-xl">✅</span> A Inteligência Orkesst
                    </div>
                    <div className="space-y-6 relative z-10">
                        {['Documentos Vivos & Dinâmicos', 'EPIs com Validação de CA em Tempo Real', 'Governança Preditiva Antecipada', 'ASOs Baseados na Cadeia de Causalidade'].map(txt => (
                            <motion.div 
                                key={txt} 
                                whileHover={{ x: 5 }}
                                className="flex items-center gap-4 text-white/80 text-sm font-bold border-b border-white/10 pb-4 last:border-0"
                            >
                                <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                                {txt}
                            </motion.div>
                        ))}
                    </div>
                    
                    <div className="mt-12 text-[10px] font-mono text-emerald-500/40 uppercase tracking-widest">
                        FORENSIC_INTEGRITY_ENGINE: ACTIVE
                    </div>
                </div>

                {/* Central Connector Arrow (Hidden on mobile) */}
                <div className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-[#050505] border border-white/10 items-center justify-center z-10">
                    <span className="text-2xl text-emerald-500">→</span>
                </div>
            </div>
        </section>
    );
}
