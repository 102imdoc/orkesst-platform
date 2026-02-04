'use client';

import React from 'react';
import { motion } from 'framer-motion';

const cases = [
    {
        id: 'epi',
        title: '🧤 EPI Incompatível',
        before: 'O sistema aceita qualquer CA. O colaborador trabalha desprotegido.',
        after: 'O Orkesst nega a aptidão técnica instantaneamente. CA não mitiga ruído.',
        tag: 'SEGURANÇA JURÍDICA'
    },
    {
        id: 'correcao',
        title: '🔁 Correção em Cadeia',
        before: 'Mudança de cargo exige nova planilha manual e 3 dias de atualização.',
        after: 'Troca de cargo recalcula GHE, exames e EPIs em segundos. 100% automático.',
        tag: 'EFICIÊNCIA'
    },
    {
        id: 'futuro',
        title: '⏰ Risco Futuro',
        before: 'Descobre-se o vencimento do CA durante uma fiscalização.',
        after: 'Copilot alerta 15 dias antes. Gestão proativa evita bloqueio de escala.',
        tag: 'GOVERNANÇA'
    }
];

export function MicroCases() {
    return (
        <section className="px-8 py-40 max-w-7xl mx-auto">
            <div className="text-center mb-24">
                <span className="text-emerald-400 text-[10px] font-bold uppercase tracking-[0.3em] mb-4 block">Cenários Práticos</span>
                <h2 className="text-4xl md:text-5xl font-black tracking-tighter">Impacto Real <span className="text-white/20">na Operação</span></h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {cases.map((item, i) => (
                    <motion.div 
                        key={item.id}
                        initial={{ y: 20, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        transition={{ delay: i * 0.1 }}
                        viewport={{ once: true }}
                        className="p-8 bg-white/[0.02] border border-white/5 rounded-[32px] hover:bg-white/[0.04] transition-all group relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 p-4">
                            <span className="text-[8px] font-black text-emerald-500/40 tracking-widest">{item.tag}</span>
                        </div>
                        
                        <h3 className="text-lg font-bold mb-6 text-white group-hover:text-emerald-400 transition-colors">{item.title}</h3>
                        
                        <div className="space-y-6">
                            <div className="space-y-1">
                                <span className="text-[10px] font-bold text-red-400/50 uppercase tracking-widest">Antes</span>
                                <p className="text-white/30 text-xs leading-relaxed italic">{item.before}</p>
                            </div>
                            <div className="w-full h-px bg-white/5" />
                            <div className="space-y-1">
                                <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest">Com Orkesst</span>
                                <p className="text-white/80 text-sm font-medium leading-relaxed">{item.after}</p>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
