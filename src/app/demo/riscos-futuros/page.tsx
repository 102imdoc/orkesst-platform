'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function RiscosFuturosPage() {
    return (
        <div className="animate-in fade-in duration-700">
            <div className="mb-12">
                <div className="flex items-center gap-3 mb-4">
                    <span className="w-1 h-6 bg-blue-500 rounded-full" />
                    <h1 className="text-4xl font-black text-white italic tracking-tighter uppercase">
                        Cenário 8: Riscos Futuros
                    </h1>
                </div>
                <div className="flex gap-4">
                    <span className="pill pill-info">Predição Orkesst</span>
                </div>
            </div>

            <div className="glass-panel p-8 mb-8">
                <div className="label-caps opacity-40 mb-8 text-center uppercase tracking-widest">Radar de Vencimentos (Próximos 90 dias)</div>
                <div className="h-64 flex items-end justify-between gap-4 px-12">
                    {[40, 65, 85, 30, 45, 95, 60].map((h, i) => (
                        <motion.div 
                            key={i}
                            initial={{ height: 0 }}
                            animate={{ height: `${h}%` }}
                            transition={{ delay: i * 0.1 }}
                            className="flex-1 rounded-t-xl bg-gradient-to-t from-blue-600/20 to-blue-400/40 border-t border-blue-400/20"
                        />
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="glass-panel p-6">
                    <div className="label-caps opacity-40 mb-4">ASOs a Vencer</div>
                    <div className="text-4xl font-black text-white">42</div>
                </div>
                <div className="glass-panel p-6">
                    <div className="label-caps opacity-40 mb-4">EPIs Críticos</div>
                    <div className="text-4xl font-black text-red-400">08</div>
                </div>
            </div>
        </div>
    );
}
