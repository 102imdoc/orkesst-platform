'use client';

import React from 'react';

const badges = [
    { label: 'Auditoria Completa', desc: 'Rastreabilidade de cada clique e decisão técnica.' },
    { label: 'Versionamento Legal', desc: 'Histórico imutável de PGR, PCMSO e LTCAT.' },
    { label: 'IA com Governança', desc: 'Copilot que explica causas baseado nas NRs.' },
    { label: 'eSocial Nativo', desc: 'Eventos S-2210, 2220 e 2240 gerados na fonte.' },
    { label: 'FinOps Integrado', desc: 'Faturamento técnico auditável por evento.' }
];

export function TrustBadges() {
    return (
        <section className="px-8 py-24 border-y border-white/5 bg-white/[0.01]">
            <div className="max-w-7xl auto flex flex-wrap justify-center gap-12 lg:gap-24">
                {badges.map((badge, i) => (
                    <div key={i} className="flex flex-col items-center text-center max-w-[160px]">
                        <div className="text-[10px] font-black text-white uppercase tracking-[0.2em] mb-3">{badge.label}</div>
                        <p className="text-[10px] text-white/30 leading-tight font-medium">{badge.desc}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}
