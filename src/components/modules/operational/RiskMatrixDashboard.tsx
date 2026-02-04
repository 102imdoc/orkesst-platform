'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
    ShieldAlert,
    AlertTriangle,
    Zap,
    Activity,
    Info,
    ArrowUpRight,
    Filter,
    Layers,
    Binary,
    ShieldCheck,
    Cpu,
    Target
} from 'lucide-react'

interface RiskMatrixDashboardProps {
    unidadeId: string
}

export function RiskMatrixDashboard({ unidadeId }: RiskMatrixDashboardProps) {
    const [selectedLevel, setSelectedLevel] = useState<string | null>(null)

    const riskData = [
        { id: 'r1', category: 'Físico', name: 'Ruído Contínuo', severity: 'Alto', probability: 'Alta', level: 'Crítico', ghe: 'Manutenção Pesada', control: 'EPI (Protetor Auricular) + EPC (Enclausuramento)' },
        { id: 'r2', category: 'Químico', name: 'Vapores Orgânicos', severity: 'Médio', probability: 'Média', level: 'Moderado', ghe: 'Operação Logística', control: 'Máscara Facial + Exaustor' },
        { id: 'r3', category: 'Ergonômico', name: 'Postura Inadequada', severity: 'Baixo', probability: 'Alta', level: 'Atenção', ghe: 'Administrativo Central', control: 'Ajuste de Mobiliário' },
        { id: 'r4', category: 'Acidente', name: 'Queda de Nível', severity: 'Alto', probability: 'Baixa', level: 'Moderado', ghe: 'Operação Logística', control: 'Guarda-corpo + Treinamento' },
    ]

    const stats = [
        { label: 'Riscos Críticos', value: '08', color: 'text-error', glow: 'shadow-glow-error/20' },
        { label: 'Riscos Moderados', value: '14', color: 'text-warning', glow: 'shadow-glow-warning/20' },
        { label: 'Riscos sob Controle', value: '32', color: 'text-success', glow: 'shadow-glow-success/20' },
    ]

    return (
        <div className="flex flex-col gap-8">
            {/* Top Stats Cockpit */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {stats.map((stat, idx) => (
                    <motion.div 
                        key={idx}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className={`glass-card !p-6 border-white/5 flex flex-col gap-2 relative overflow-hidden group hover:border-white/10 transition-all ${stat.glow}`}
                    >
                        <div className="absolute -right-4 -top-4 opacity-[0.03] rotate-12 group-hover:scale-110 transition-transform">
                            <ShieldAlert size={80} />
                        </div>
                        <span className="text-[9px] font-black text-text-dim uppercase tracking-[0.2em]">{stat.label}</span>
                        <div className="flex items-end gap-3 mt-1">
                            <span className={`text-4xl font-black tracking-tighter ${stat.color}`}>{stat.value}</span>
                            <span className="text-[10px] font-bold text-text-muted mb-1.5 uppercase">Detectados</span>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Matrix & Detail View Container */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
                {/* Visual Risk Matrix Grid */}
                <div className="xl:col-span-12 glass-card !p-8 border-white/10 relative overflow-hidden">
                    <header className="flex justify-between items-center mb-8 relative z-10">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-error/10 rounded-xl border border-error/20 shadow-glow-error/10">
                                <Target size={22} className="text-error" />
                            </div>
                            <div>
                                <h3 className="text-lg font-black text-white uppercase tracking-tight leading-none mb-1.5">Matriz de Criticidade (AI Optimized)</h3>
                                <p className="text-[10px] font-black text-text-dim uppercase tracking-widest">Cruzamento Probabilidade vs Severidade</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4 bg-white/[0.03] border border-white/10 p-2 rounded-xl">
                            <button className="px-4 py-2 text-[10px] font-black text-white hover:bg-white/5 transition-all rounded-lg uppercase tracking-widest border border-transparent hover:border-white/20">Filtro Avançado</button>
                            <div className="w-px h-6 bg-white/10" />
                            <Cpu size={18} className="text-error animate-pulse mr-2" />
                        </div>
                    </header>

                    {/* Matrix Grid mockup */}
                    <div className="relative mt-4">
                        <div className="grid grid-cols-5 gap-3 aspect-[21/9]">
                            {Array.from({ length: 25 }).map((_, i) => {
                                const row = Math.floor(i / 5);
                                const col = i % 5;
                                const intensity = (row + col) / 8;
                                let colorClass = 'bg-white/[0.02] border-white/5';
                                if (row <= 1 && col >= 3) colorClass = 'bg-error/20 border-error/40 shadow-glow-error/5';
                                else if (row <= 2 && col >= 2) colorClass = 'bg-warning/20 border-warning/40 shadow-glow-warning/5';
                                else colorClass = 'bg-success/20 border-success/40 shadow-glow-success/5';

                                return (
                                    <motion.div 
                                        key={i}
                                        whileHover={{ scale: 1.02, zIndex: 10 }}
                                        className={`rounded-xl border transition-all cursor-pointer relative group/cell ${colorClass}`}
                                    >
                                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/cell:opacity-100 transition-opacity">
                                            <span className="text-[8px] font-black text-white uppercase tracking-tighter">View {25 - i} items</span>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </div>
                        {/* Axes Labels */}
                        <div className="absolute -left-12 top-1/2 -rotate-90 text-[10px] font-black text-text-dim uppercase tracking-[0.3em]">Severidade</div>
                        <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-[10px] font-black text-text-dim uppercase tracking-[0.3em]">Probabilidade</div>
                    </div>
                </div>

                {/* Risk Items Detail List */}
                <div className="xl:col-span-12 space-y-4">
                    <header className="flex justify-between items-center px-4">
                        <h4 className="text-sm font-black text-white uppercase tracking-[0.2em] flex items-center gap-3">
                            <Layers size={16} className="text-error" /> Inventário de Riscos Prioritários
                        </h4>
                        <span className="text-[9px] font-black text-text-dim uppercase tracking-widest bg-white/5 px-3 py-1 rounded-full border border-white/10">Total: 54 Entradas</span>
                    </header>

                    <div className="grid grid-cols-1 gap-4">
                        {riskData.map((risk, idx) => (
                            <motion.div 
                                key={risk.id}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.3 + (idx * 0.05) }}
                                className="glass-card !p-0 border-white/5 hover:border-white/20 transition-all group overflow-hidden"
                            >
                                <div className="flex flex-col md:flex-row">
                                    <div className={`w-2 md:w-3 ${
                                        risk.level === 'Crítico' ? 'bg-error shadow-glow-error' :
                                        risk.level === 'Moderado' ? 'bg-warning shadow-glow-warning' :
                                        'bg-success shadow-glow-success'
                                    }`} />
                                    
                                    <div className="flex-1 p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
                                        <div className="flex items-center gap-5">
                                            <div className="p-3 bg-white/5 rounded-2xl border border-white/10">
                                                <Zap size={20} className={risk.level === 'Crítico' ? 'text-error animate-pulse' : 'text-text-dim'} />
                                            </div>
                                            <div>
                                                <div className="flex items-center gap-2 mb-1">
                                                    <span className="text-[8px] font-black text-error/60 bg-error/5 px-2 py-0.5 rounded border border-error/10 uppercase tracking-widest">{risk.category}</span>
                                                    <span className="w-1 h-1 rounded-full bg-border-glass"></span>
                                                    <span className="text-[8px] font-mono text-text-dim">{risk.ghe}</span>
                                                </div>
                                                <h5 className="text-base font-black text-white tracking-tight leading-none group-hover:text-error transition-colors">{risk.name}</h5>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-10">
                                            <div className="flex flex-col items-end">
                                                <span className="text-[8px] font-black text-text-dim uppercase tracking-widest mb-1">Matriz PxS</span>
                                                <span className="text-xs font-bold text-white uppercase">{risk.probability} x {risk.severity}</span>
                                            </div>
                                            <div className="flex flex-col items-end max-w-[250px]">
                                                <span className="text-[8px] font-black text-success uppercase tracking-widest mb-1">Mitigação Técnica</span>
                                                <p className="text-[9px] font-medium text-text-muted text-right line-clamp-1">{risk.control}</p>
                                            </div>
                                            <button className="p-3 bg-white/5 rounded-xl hover:bg-white/10 transition-all border border-white/5">
                                                <ArrowUpRight size={18} className="text-text-dim group-hover:text-white" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    <p className="text-center text-[9px] font-black text-text-dim uppercase tracking-[0.4em] py-8 border-t border-dashed border-white/5 mt-8">
                        Fim dos registros prioritários para unidade {unidadeId}
                    </p>
                </div>
            </div>

            <style jsx global>{`
                .shadow-glow-error {
                    box-shadow: 0 0 20px -5px rgba(239, 68, 68, 0.3);
                }
                .shadow-glow-warning {
                    box-shadow: 0 0 20px -5px rgba(234, 179, 8, 0.3);
                }
                .shadow-glow-success {
                    box-shadow: 0 0 20px -5px rgba(34, 197, 94, 0.3);
                }
            `}</style>
        </div>
    )
}
