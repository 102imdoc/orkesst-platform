'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function ExecutivoPage() {
    return (
        <div className="animate-in fade-in duration-700">
            <div className="mb-12">
                <div className="flex items-center gap-3 mb-4">
                    <span className="w-1 h-6 bg-blue-500 rounded-full" />
                    <h1 className="text-4xl font-black text-white italic tracking-tighter uppercase">
                        Visão Executiva
                    </h1>
                </div>
                <div className="flex gap-4">
                    <span className="pill pill-info">Consolidado Corporativo</span>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { label: 'Aptidão Global', value: '94.2%', color: 'text-emerald-400' },
                    { label: 'Riscos Críticos', value: '12', color: 'text-red-400' },
                    { label: 'Custo SST/Mês', value: 'R$ 42k', color: 'text-white' },
                    { label: 'EBITDA Preservado', value: '+4.2%', color: 'text-emerald-400' },
                ].map((stat, i) => (
                    <motion.div 
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="glass-panel p-6"
                    >
                        <div className="label-caps opacity-40 mb-4">{stat.label}</div>
                        <div className={`text-3xl font-black tracking-tighter ${stat.color}`}>{stat.value}</div>
                    </motion.div>
                ))}
            </div>

            <div className="mt-12 glass-panel p-8 h-96 flex items-center justify-center border-dashed border-white/10">
                <div className="text-center">
                    <div className="text-5xl mb-4">📊</div>
                    <div className="label-caps opacity-40">Gráfico Executivo Consolidado</div>
                    <div className="text-xs text-white/20 mt-2 tracking-widest">Sincronizando dados de todas as unidades...</div>
                </div>
            </div>
        </div>
    );
}
