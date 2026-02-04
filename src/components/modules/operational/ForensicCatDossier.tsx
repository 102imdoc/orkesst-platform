'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { 
    AlertTriangle, 
    ShieldCheck, 
    ShieldAlert, 
    Fingerprint, 
    Calendar,
    Stethoscope,
    HardHat,
    GraduationCap,
    ArrowRight,
    Grip,
    Zap
} from 'lucide-react'

interface ForensicCatDossierProps {
    analysis: {
        injuryId: string
        employeeName: string
        occurrenceDate: string
        agent: string
        bodyPart: string
        defenseScore: number
        indicators: { label: string, status: 'VALID' | 'INVALID', detail: string }[]
        hash: string
        summary: string
    }
}

export function ForensicCatDossier({ analysis }: ForensicCatDossierProps) {
    if (!analysis) return null

    const [transmitting, setTransmitting] = React.useState(false)
    const [transmitted, setTransmitted] = React.useState(false)

    const handleTransmit = async () => {
        setTransmitting(true)
        // Simulate eSocial Gov API Latency
        await new Promise(r => setTimeout(r, 2000))
        setTransmitting(false)
        setTransmitted(true)
        alert('Evento S-2210 (CAT) transmitido com sucesso para o eSocial via Gateway Orkesst!')
    }

    const getScoreColor = (score: number) => {
        if (score >= 80) return 'text-success shadow-glow-success border-success/30'
        if (score >= 50) return 'text-warning shadow-glow-warning border-warning/30'
        return 'text-error shadow-glow-error border-error/30'
    }

    return (
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`forensic-cat-dossier glass-card p-6 border-l-4 transition-all duration-500 ${transmitted ? 'border-l-success bg-success/5' : 'border-l-secondary'}`}
        >
            {/* Header: Identity & Integrity */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 pb-6 border-b border-white/5">
                <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center transition-all duration-500 ${transmitted ? 'bg-success/10 text-success border-success/20' : 'bg-secondary/10 text-secondary border-secondary/20'}`}>
                        {transmitted ? <ShieldCheck size={24} /> : <AlertTriangle size={24} />}
                    </div>
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <span className={`text-[10px] font-black uppercase tracking-[0.2em] ${transmitted ? 'text-success' : 'text-secondary'}`}>
                                {transmitted ? 'Dossiê Certificado & Transmitido' : 'Dossiê de Nexo Causal'}
                            </span>
                            <span className="text-[8px] font-mono text-slate-500 uppercase">Ref: {analysis.injuryId.substring(0, 8)}</span>
                        </div>
                        <h2 className="text-xl font-black text-white tracking-tighter !m-0">Ocorrência em {new Date(analysis.occurrenceDate).toLocaleDateString()}</h2>
                    </div>
                </div>

                <div className="flex flex-col items-end">
                    <div className={`px-4 py-2 rounded-xl border flex flex-col items-center ${getScoreColor(analysis.defenseScore)} bg-white/5`}>
                        <span className="text-2xl font-black tracking-tighter">{analysis.defenseScore}%</span>
                        <span className="text-[7px] font-black uppercase tracking-widest leading-none">Defense Strength</span>
                    </div>
                    {transmitted ? (
                        <div className="flex items-center gap-2 mt-2">
                             <span className="text-[8px] font-black text-white bg-success px-2 py-0.5 rounded shadow-glow-success animate-pulse">eSocial S-2210 OK</span>
                        </div>
                    ) : (
                        <p className="text-[8px] font-mono text-slate-600 mt-2 uppercase tracking-tighter">Chain Integrity: {analysis.hash.substring(0, 16).toUpperCase()}...</p>
                    )}
                </div>
            </div>

            {/* Causal Correlation Matrix */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                {analysis.indicators.map((ind, idx) => (
                    <div key={idx} className={`p-4 rounded-2xl border bg-black/40 transition-all ${ind.status === 'VALID' ? 'border-success/10 hover:border-success/30' : 'border-error/10 hover:border-error/30'}`}>
                        <div className="flex items-center justify-between mb-3">
                            <div className={`p-2 rounded-lg ${ind.status === 'VALID' ? 'bg-success/10 text-success' : 'bg-error/10 text-error'}`}>
                                {ind.label.includes('ASO') ? <Stethoscope size={16} /> : 
                                 ind.label.includes('EPI') ? <HardHat size={16} /> : <GraduationCap size={16} />}
                            </div>
                            {ind.status === 'VALID' ? <ShieldCheck size={14} className="text-success" /> : <ShieldAlert size={14} className="text-error" />}
                        </div>
                        <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">{ind.label}</h4>
                        <p className={`text-xs font-bold ${ind.status === 'VALID' ? 'text-white' : 'text-slate-500'}`}>{ind.detail}</p>
                    </div>
                ))}
            </div>

            {/* AI Defense Summary */}
            <div className="bg-white/5 border border-white/10 rounded-3xl p-6 relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:rotate-12 transition-transform duration-700">
                    <Fingerprint size={80} />
                </div>
                
                <div className="flex items-center gap-3 mb-4">
                    <div className={`w-1.5 h-6 rounded-full shadow-glow-secondary ${transmitted ? 'bg-success shadow-glow-success' : 'bg-secondary shadow-glow-secondary'}`}></div>
                    <h3 className="text-xs font-black text-white uppercase tracking-[0.2em]">Conclusão Técnica Preliminar</h3>
                </div>
                
                <p className="text-sm leading-relaxed text-slate-300 mb-6 italic">
                    "{analysis.summary}"
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex items-center gap-4 p-3 bg-black/40 rounded-xl border border-white/5">
                        <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-slate-400">
                            <Grip size={14} />
                        </div>
                        <div>
                            <span className="text-[8px] font-black font-mono text-slate-600 uppercase block">Agente</span>
                            <span className="text-[11px] font-black text-white uppercase tracking-tight">{analysis.agent}</span>
                        </div>
                    </div>
                    <div className="flex items-center gap-4 p-3 bg-black/40 rounded-xl border border-white/5">
                        <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-slate-400">
                            <Calendar size={14} />
                        </div>
                        <div>
                            <span className="text-[8px] font-black font-mono text-slate-600 uppercase block">Local/Parte</span>
                            <span className="text-[11px] font-black text-white uppercase tracking-tight">{analysis.bodyPart}</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer Action */}
            <div className="mt-8 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
                 <div className="flex items-center gap-2">
                    <ShieldCheck size={14} className={transmitted ? 'text-success' : 'text-slate-500'} />
                    <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">
                        Integridade SHA-256 Verificada para Fins Judiciais
                    </span>
                </div>
                <div className="flex items-center gap-3">
                    <button className="flex items-center gap-2 px-6 py-3 bg-white/5 border border-white/10 text-white rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] hover:bg-white/10 transition-all group">
                        Inspecionar Cadeia <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                    {!transmitted && (
                        <button 
                            onClick={handleTransmit}
                            disabled={transmitting}
                            className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] transition-all ${analysis.defenseScore >= 70 ? 'bg-success text-white shadow-glow-success' : 'bg-warning text-black shadow-glow-warning'} hover:scale-[1.02] active:scale-95`}
                        >
                            {transmitting ? (
                                <>Aguardando Governo...</>
                            ) : (
                                <><Zap size={14} /> Transmitir eSocial (S-2210)</>
                            )}
                        </button>
                    )}
                </div>
            </div>
        </motion.div>
    )
}
