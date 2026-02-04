'use client';

import React from 'react';

const problems = [
    { id: 'docs', label: '📄 Documentos Desconectados', desc: 'PGR e PCMSO em arquivos estáticos que não conversam.' },
    { id: 'ghe', label: '🧩 Risco sem Vínculo', desc: 'GHE que não atualiza a aptidão do colaborador em tempo real.' },
    { id: 'epi', label: '🧯 Proteção sem Prova', desc: 'EPI entregue sem validação técnica de CA ou compatibilidade.' },
    { id: 'costs', label: '💸 Custos sem Causa', desc: 'Faturas sem rastreabilidade do evento operacional gerador.' }
];

export function ProblemSection() {
    return (
        <section className="px-8 py-40 max-w-7xl mx-auto">
            <div className="max-w-3xl mb-24">
                <span className="text-red-400 text-[10px] font-bold uppercase tracking-[0.3em] mb-4 block">O Cenário Comum</span>
                <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-8 leading-tight">Por que a gestão de SST <span className="text-white/20">tradicional colapsa?</span></h2>
                <p className="text-white/40 text-lg font-medium">O problema não é falta de norma. É falta de integração causal entre os dados.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {problems.map(prob => (
                    <div key={prob.id} className="p-8 bg-white/[0.01] border border-white/5 rounded-[32px] hover:border-red-400/20 transition-all group">
                        <div className="text-sm font-bold text-white mb-3 group-hover:text-red-400 transition-colors">{prob.label}</div>
                        <p className="text-[11px] text-white/30 leading-relaxed font-medium">{prob.desc}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}
