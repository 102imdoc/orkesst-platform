'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { ShieldCheck, AlertTriangle, Info, ChevronRight } from 'lucide-react'

const months = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez']
const regions = ['Sudoeste', 'Sul', 'Cerrado', 'Nordeste']

// Mock data generator for compliance intensity
const generateHeatmapData = () => {
    return regions.map(region => ({
        region,
        data: Array.from({ length: 12 }, () => Math.floor(Math.random() * 5)) // 0 to 4 intensity
    }))
}

export function GlobalComplianceHeatmap() {
    const data = React.useMemo(() => generateHeatmapData(), [])

    const getIntensityStyle = (intensity: number) => {
        switch (intensity) {
            case 0: return 'bg-white/5 border-white/5'
            case 1: return 'bg-success/20 border-success/30'
            case 2: return 'bg-success/40 border-success/50'
            case 3: return 'bg-warning/40 border-warning/50 shadow-glow-warning/10'
            case 4: return 'bg-error/40 border-error/50 shadow-glow-error/10'
            default: return 'bg-white/5'
        }
    }

    return (
        <div className="flex flex-col gap-6">
            <div className="flex justify-between items-end">
                <div>
                    <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 mb-1">Padrão de Conformidade 2025</h4>
                    <h3 className="text-lg font-black text-white tracking-tight uppercase">Multi-Tenant <span className="text-primary">Heatmap</span></h3>
                </div>
                <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1">
                        <div className="w-2 h-2 rounded bg-white/10"></div>
                        <span className="text-[8px] font-black text-text-dim uppercase">Sync</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <div className="w-2 h-2 rounded bg-success/40 border border-success/50"></div>
                        <span className="text-[8px] font-black text-text-dim uppercase">Normal</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <div className="w-2 h-2 rounded bg-error/40 border border-error/50 shadow-glow-error/10"></div>
                        <span className="text-[8px] font-black text-text-dim uppercase">Audit Risk</span>
                    </div>
                </div>
            </div>

            <div className="bg-black/20 border border-white/5 p-6 rounded-2xl overflow-x-auto">
                <div className="min-w-[500px]">
                    <div className="grid grid-cols-[80px_1fr] gap-4 mb-4">
                        <div />
                        <div className="grid grid-cols-12 gap-1.5">
                            {months.map(m => (
                                <div key={m} className="text-[8px] font-black text-white/20 uppercase tracking-widest text-center">{m}</div>
                            ))}
                        </div>
                    </div>

                    {data.map((row, idx) => (
                        <div key={idx} className="grid grid-cols-[80px_1fr] gap-4 mb-2 items-center group">
                            <div className="text-[9px] font-black text-white/40 uppercase tracking-tighter group-hover:text-white transition-colors">
                                {row.region}
                            </div>
                            <div className="grid grid-cols-12 gap-1.5">
                                {row.data.map((intensity, i) => (
                                    <motion.div 
                                        key={i}
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ delay: i * 0.05 + idx * 0.1 }}
                                        className={`h-6 rounded-md border transition-all cursor-crosshair hover:scale-110 hover:z-10 relative group/tile ${getIntensityStyle(intensity)}`}
                                    >
                                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 p-2 bg-zinc-900 border border-white/10 rounded-lg text-[8px] font-bold text-white whitespace-nowrap opacity-0 group-hover/tile:opacity-100 transition-all pointer-events-none z-20">
                                            <p className="uppercase text-white/40 mb-1">{months[i]} / {row.region}</p>
                                            <div className="flex items-center gap-2">
                                                <div className={`w-1.5 h-1.5 rounded-full ${intensity > 2 ? 'bg-error animate-pulse' : 'bg-success'}`}></div>
                                                <span>{intensity > 2 ? 'ALERTA DE FISCALIZAÇÃO' : 'CONFORMIDADE TOTAL'}</span>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <footer className="flex justify-between items-center p-4 bg-primary/[0.03] border border-primary/10 rounded-xl">
                <div className="flex items-center gap-3">
                    <ShieldCheck size={14} className="text-primary" />
                    <span className="text-[9px] font-bold text-text-dim uppercase tracking-widest leading-none">
                        Motor de Auditoria Monitorando 128 nós distribuídos
                    </span>
                </div>
                <button className="text-[8px] font-black text-primary uppercase tracking-widest flex items-center gap-1 hover:underline">
                    Ver Ledger Completo <ChevronRight size={10} />
                </button>
            </footer>
        </div>
    )
}
