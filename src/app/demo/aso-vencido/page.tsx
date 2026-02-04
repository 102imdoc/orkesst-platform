'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { EmployeeDashboard } from '@/components/employee/EmployeeDashboard';

export default function AsoVencidoPage() {
    return (
        <div className="animate-in fade-in duration-700">
            <div className="mb-12">
                <div className="flex items-center gap-3 mb-4">
                    <span className="w-1 h-6 bg-red-500 rounded-full" />
                    <h1 className="text-4xl font-black text-white italic tracking-tighter uppercase">
                        Cenário 1: ASO Vencido
                    </h1>
                </div>
                <div className="flex gap-4">
                    <span className="pill pill-error">Alto Risco Operacional</span>
                    <span className="text-white/40 text-xs font-bold uppercase tracking-widest flex items-center">
                        14 meses desde o último exame clínico
                    </span>
                </div>
            </div>

            {/* Main Operational Flow */}
            <EmployeeDashboard demoMode />

            {/* Contextual Side Note (Floating) */}
            <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1 }}
                className="mt-12 glass-panel p-6 border-orange-500/20 bg-orange-500/5 max-w-2xl"
            >
                <div className="flex gap-4 items-start">
                    <div className="w-10 h-10 rounded-full bg-orange-500/20 flex items-center justify-center text-orange-500">
                        ⚠️
                    </div>
                    <div>
                        <div className="text-xs font-black text-orange-400 uppercase tracking-widest mb-1">Intervenção de Governança Automática</div>
                        <p className="text-sm text-white/60 leading-relaxed">
                            O Orkesst Engine detectou a expiração e emitiu sinal de <strong className="text-white">bloqueio imediato</strong> para o software de logística WMS, impedindo a alocação do colaborador em máquinas pesadas até a regularização.
                        </p>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
