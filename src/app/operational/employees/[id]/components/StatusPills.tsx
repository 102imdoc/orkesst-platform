'use client'

import { Stethoscope, HardHat, FileText, GraduationCap, ShieldCheck, AlertCircle, CheckCircle2, MoreHorizontal } from 'lucide-react'
import { motion } from 'framer-motion'

interface StatusPillsProps {
    status: {
        aso: string
        exams: string
        epis: string
        docs: string
        trainings: string
    }
}

export function StatusPills({ status }: StatusPillsProps) {
    const getStatusStyle = (val: string) => {
        const v = val.toUpperCase()
        if (v === 'VALID' || v === 'OK' || v === 'CONCLUÍDO') {
            return {
                bg: 'rgba(16, 185, 129, 0.05)',
                border: 'rgba(16, 185, 129, 0.2)',
                text: '#10b981',
                glow: 'shadow-glow-success/10',
                label: 'Sincronizado'
            }
        }
        if (v === 'PENDING' || v === 'GAP' || v === 'EMPTY' || v === 'ATENÇÃO') {
            return {
                bg: 'rgba(239, 68, 68, 0.05)',
                border: 'rgba(239, 68, 68, 0.2)',
                text: '#ef4444',
                glow: 'shadow-glow-error/10',
                label: 'Ação Requerida'
            }
        }
        return {
            bg: 'rgba(245, 158, 11, 0.05)',
            border: 'rgba(245, 158, 11, 0.2)',
            text: '#f59e0b',
            glow: 'shadow-glow-warning/10',
            label: 'Aguardando'
        }
    }

    const items = [
        { id: 'aso', label: 'ASO / Saúde Ocupacional', value: status.aso, icon: <Stethoscope size={20} /> },
        { id: 'exams', label: 'PCMSO / Exames Clínicos', value: status.exams, icon: <ShieldCheck size={20} /> },
        { id: 'epis', label: 'EPIs / NR-06 Proteção', value: status.epis, icon: <HardHat size={20} /> },
        { id: 'trainings', label: 'Treinamentos / NRs', value: status.trainings, icon: <GraduationCap size={20} /> },
        { id: 'docs', label: 'Auditoria / Compliance', value: status.docs, icon: <FileText size={20} /> },
    ]

    return (
        <section className="status-grid grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {items.map((item, idx) => {
                const style = getStatusStyle(item.value)
                return (
                    <motion.div 
                        key={item.id} 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.05 }}
                        className={`status-pill-card glass-card !p-5 border-border-glass group hover:border-text-dim/40 transition-all ${style.glow}`}
                        style={{ borderLeft: `3px solid ${style.border}` }}
                    >
                        <header className="flex justify-between items-start mb-4">
                            <div 
                                className="p-2.5 rounded-xl border transition-all"
                                style={{ 
                                    backgroundColor: style.bg, 
                                    borderColor: style.border,
                                    color: style.text 
                                }}
                            >
                                {item.icon}
                            </div>
                            <button className="text-text-dim opacity-40 hover:opacity-100 transition-opacity">
                                <MoreHorizontal size={14} />
                            </button>
                        </header>
                        
                        <div className="content">
                            <h3 className="text-[10px] font-black text-text-muted uppercase tracking-widest leading-none mb-2">{item.label}</h3>
                            <div className="flex items-center gap-2">
                                <span className="text-lg font-black text-white tracking-tight">{item.value}</span>
                                <div 
                                    className="w-1.5 h-1.5 rounded-full animate-pulse"
                                    style={{ backgroundColor: style.text }}
                                ></div>
                            </div>
                            <div className="flex items-center gap-1.5 mt-3 pt-3 border-t border-border-glass/30">
                                {style.text === '#10b981' ? <CheckCircle2 size={10} style={{ color: style.text }} shrink-0 /> : <AlertCircle size={10} style={{ color: style.text }} shrink-0 />}
                                <span className="text-[9px] font-black uppercase tracking-[0.15em] opacity-60" style={{ color: style.text }}>{style.label}</span>
                            </div>
                        </div>
                    </motion.div>
                )
            })}
        </section>
    )
}
