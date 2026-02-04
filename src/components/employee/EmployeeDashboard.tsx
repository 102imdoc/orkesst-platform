'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useEmployeeDashboard } from './hooks/useEmployeeDashboard';

export function EmployeeDashboard({ demoMode }: { demoMode?: boolean }) {
    const data = useEmployeeDashboard({ demoMode });
    const { employee, aso, epi, activeScenario, permissions } = data;

    return (
        <div className="flex flex-col gap-8 w-full max-w-6xl mx-auto p-4">
            {/* Header Card */}
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-panel p-8 flex justify-between items-center"
            >
                <div className="flex items-center gap-6">
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center border border-white/10 text-3xl">
                        👤
                    </div>
                    <div>
                        <h1 className="text-3xl font-black text-white italic tracking-tight">{employee.name}</h1>
                        <p className="text-white/60 font-medium uppercase tracking-widest text-xs mt-1">
                            ID: #{employee.id} • {employee.unit}
                        </p>
                        <div className="flex gap-2 mt-4">
                            <span className={`pill ${employee.status === 'APTO' ? 'pill-success' : 'pill-error'}`}>
                                {employee.status}
                            </span>
                            <span className="pill pill-info">
                                {employee.role}
                            </span>
                        </div>
                    </div>
                </div>
                
                <div className="text-right">
                    <div className="label-caps opacity-40 mb-2">GHE Ativo</div>
                    <div className="text-xl font-bold text-white">{employee.ghe}</div>
                </div>
            </motion.div>

            {/* Status Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* ASO Card */}
                <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.1 }}
                    className="glass-panel p-6"
                >
                    <div className="label-caps opacity-40 mb-6">Status Clínico (NR-07)</div>
                    <div className="flex flex-col gap-4">
                        <div className="flex justify-between items-end">
                            <div>
                                <div className="text-xs text-white/40 uppercase font-black mb-1">Último ASO</div>
                                <div className="text-lg font-bold text-white">{aso.lastAso}</div>
                            </div>
                            <div className="text-right">
                                <div className="text-xs text-white/40 uppercase font-black mb-1">Vencimento</div>
                                <div className={`text-lg font-bold ${aso.status === 'VENCIDO' ? 'text-red-400' : 'text-emerald-400'}`}>
                                    {aso.expiresAt}
                                </div>
                            </div>
                        </div>
                        <div className={`p-4 rounded-xl border ${aso.status === 'VENCIDO' ? 'bg-red-500/10 border-red-500/20' : 'bg-emerald-500/10 border-emerald-500/20'}`}>
                            <div className="flex items-center gap-3">
                                <div className={`w-2 h-2 rounded-full animate-pulse ${aso.status === 'VENCIDO' ? 'bg-red-500' : 'bg-emerald-500'}`} />
                                <span className={`text-xs font-black uppercase tracking-widest ${aso.status === 'VENCIDO' ? 'text-red-400' : 'text-emerald-400'}`}>
                                    {aso.status === 'VENCIDO' ? 'Bloqueio Legal Ativo' : 'Conformidade Biológica'}
                                </span>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* EPI Card */}
                <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2 }}
                    className="glass-panel p-6"
                >
                    <div className="label-caps opacity-40 mb-6">Controle de Proteção (NR-06)</div>
                    <div className="flex flex-col gap-4">
                        <div className="flex items-center justify-between">
                            <span className="text-sm font-medium text-white/60">Protetor Plug (CA 12345)</span>
                            <span className={`text-xs font-black px-2 py-1 rounded-md ${epi.pending ? 'bg-red-500/20 text-red-400' : 'bg-emerald-500/20 text-emerald-400'}`}>
                                {epi.pending ? 'INVÁLIDO' : 'VÁLIDO'}
                            </span>
                        </div>
                        <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                            <motion.div 
                                initial={{ width: 0 }}
                                animate={{ width: epi.pending ? '30%' : '100%' }}
                                className={`h-full ${epi.pending ? 'bg-red-500' : 'bg-emerald-500'}`}
                            />
                        </div>
                        <div className="text-[10px] text-white/30 uppercase font-bold text-center mt-2">
                            Monitoramento de Vida Útil e Validade do CA
                        </div>
                    </div>
                </motion.div>

                {/* Actions Card */}
                <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3 }}
                    className="glass-panel p-6 border-blue-500/30 bg-blue-500/5"
                >
                    <div className="label-caps text-blue-400 mb-6">Ações Operacionais</div>
                    <div className="flex flex-col gap-3">
                        {activeScenario === 'aso-vencido' && (
                            <button className="btn-base w-full py-4 bg-blue-600 hover:bg-blue-500 text-white font-black uppercase italic tracking-tighter">
                                Agendar Renovação Agora
                            </button>
                        )}
                        {activeScenario === 'epi-falha' && (
                            <button className="btn-base w-full py-4 bg-red-600 hover:bg-red-500 text-white font-black uppercase italic tracking-tighter">
                                Regularizar Proteção
                            </button>
                        )}
                        <button className="btn-base btn-secondary-glass w-full py-4 font-black uppercase italic tracking-tighter opacity-40 cursor-not-allowed">
                            Emitir Prontuário
                        </button>
                    </div>
                </motion.div>
            </div>

            {/* Timeline */}
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="glass-panel p-8"
            >
                <div className="label-caps opacity-40 mb-8">Trilha Forense Imutável</div>
                <div className="space-y-6">
                    {[
                        { date: 'HOJE', event: 'Alerta de Inaptidão Gerado pela Engine', status: 'critical' },
                        { date: 'ONTEM', event: 'Sincronização eSocial S-2240', status: 'info' },
                        { date: '12/10/2024', event: 'ASO Periódico Realizado - APTO', status: 'success' },
                    ].map((item, i) => (
                        <div key={i} className="flex gap-6 items-start">
                            <div className="w-24 text-[10px] font-black text-white/30 pt-1 tracking-widest">{item.date}</div>
                            <div className="flex-1">
                                <div className="text-sm font-bold text-white/80">{item.event}</div>
                                <div className="h-px w-full bg-white/5 mt-4" />
                            </div>
                        </div>
                    ))}
                </div>
            </motion.div>
        </div>
    );
}
