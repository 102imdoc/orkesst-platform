'use client';

import React from 'react';
import { motion } from 'framer-motion';

const steps = [
    {
        icon: '🔍',
        title: 'Detecção de Risco',
        desc: 'O sistema monitora alterações no ambiente operacional, equipamentos e exposições ocupacionais em tempo real.'
    },
    {
        icon: '⚡',
        title: 'Impacto em Cadeia',
        desc: 'A tecnologia associa o risco ao GHE, atualizando instantaneamente os programas de saúde (PGR/PCMSO).'
    },
    {
        icon: '🛡️',
        title: 'Proteção Jurídica',
        desc: 'A aptidão médica (ASO) é recalculada e cada ação gera um rastro imutável de diligência corporativa.'
    }
];

export function HowItWorks() {
    return (
        <section className="px-8 py-32 max-w-7xl mx-auto border-t border-white/5">
            <div className="text-center mb-20">
                <span className="text-emerald-400 text-xs font-bold uppercase tracking-widest mb-4 block">Engineered for Protection</span>
                <h2 className="text-4xl md:text-5xl font-black tracking-tighter">A Cadeia de Causalidade</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                {steps.map((step, i) => (
                    <motion.div 
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                        className="relative p-10 bg-white/[0.02] border border-white/5 rounded-[32px] hover:border-white/10 transition-all group"
                    >
                        <div className="text-4xl mb-6">{step.icon}</div>
                        <h3 className="text-xl font-bold mb-4 tracking-tight text-white/90">{step.title}</h3>
                        <p className="text-white/40 text-sm leading-relaxed">{step.desc}</p>
                        
                        {i < 2 && (
                            <div className="hidden lg:block absolute top-1/2 -right-6 translate-x-1/2 -translate-y-1/2 text-white/10 text-3xl">→</div>
                        )}
                    </motion.div>
                ))}
            </div>

            <div className="mt-20 text-center">
                 <a href="/docs" className="text-emerald-400 font-bold hover:underline underline-offset-8 text-sm uppercase tracking-widest">
                    Ver Documentação Técnica Completa →
                 </a>
            </div>
        </section>
    );
}
