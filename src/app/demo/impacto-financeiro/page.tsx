'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function ImpactoFinanceiroPage() {
    return (
        <div className="animate-in fade-in duration-700">
            <div className="mb-12">
                <div className="flex items-center gap-3 mb-4">
                    <span className="w-1 h-6 bg-emerald-500 rounded-full" />
                    <h1 className="text-4xl font-black text-white italic tracking-tighter uppercase">
                        Cenário 7: Impacto Financeiro
                    </h1>
                </div>
                <div className="flex gap-4">
                    <span className="pill pill-success">FinOps SST</span>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="glass-panel p-8">
                    <div className="label-caps opacity-40 mb-6">Detalhamento de Custos</div>
                    <div className="space-y-4">
                        <div className="flex justify-between items-center py-3 border-b border-white/5">
                            <span className="text-white/60">Exames Complementares</span>
                            <span className="text-white font-bold">R$ 1.250,00</span>
                        </div>
                        <div className="flex justify-between items-center py-3 border-b border-white/5">
                            <span className="text-white/60">Novos EPIs</span>
                            <span className="text-white font-bold">R$ 850,00</span>
                        </div>
                        <div className="flex justify-between items-center py-3 border-b border-white/5">
                            <span className="text-white/60">Multas Evitadas</span>
                            <span className="text-emerald-400 font-bold">R$ 15.400,00</span>
                        </div>
                    </div>
                </motion.div>

                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="glass-panel p-8 flex items-center justify-center">
                    <div className="text-center">
                        <div className="text-6xl font-black text-emerald-400 mb-2">8.2x</div>
                        <div className="label-caps opacity-40">ROI de Conformidade</div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
