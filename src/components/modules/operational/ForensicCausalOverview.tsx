'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { 
    AlertCircle, 
    CheckCircle2, 
    ShieldAlert, 
    BrainCircuit, 
    TrendingUp, 
    Zap,
    Scale,
    Activity,
    FileText,
    ArrowRight
} from 'lucide-react'

interface ForensicCausalOverviewProps {
    analysis: {
        score: number
        gaps: any[]
        status: 'PROTECTED' | 'WARNING' | 'HAZARDOUS'
        recommendations: string[]
        aiInsights: any[]
        lastAudit: string
    }
}

export function ForensicCausalOverview({ analysis }: ForensicCausalOverviewProps) {
    if (!analysis) return null

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'PROTECTED': return 'text-success border-success/30 bg-success/5'
            case 'WARNING': return 'text-warning border-warning/30 bg-warning/5'
            case 'HAZARDOUS': return 'text-error border-error/30 bg-error/5'
            default: return 'text-slate-400 border-white/10 bg-white/5'
        }
    }

    const getScoreColor = (score: number) => {
        if (score >= 80) return 'text-success shadow-glow-success'
        if (score >= 50) return 'text-warning shadow-glow-warning'
        return 'text-error shadow-glow-error'
    }

    return (
        <div className="forensic-causal-overview space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                
                {/* Score Gauge & Status */}
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="lg:col-span-4 glass-card p-6 flex flex-col items-center justify-center text-center relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 p-2 opacity-10">
                        <Scale size={80} />
                    </div>
                    
                    <div className="relative w-32 h-32 mb-4">
                        <svg className="w-full h-full transform -rotate-90">
                            <circle
                                cx="64"
                                cy="64"
                                r="58"
                                fill="transparent"
                                stroke="rgba(255,255,255,0.05)"
                                strokeWidth="8"
                            />
                            <motion.circle
                                cx="64"
                                cy="64"
                                r="58"
                                fill="transparent"
                                stroke="currentColor"
                                strokeWidth="8"
                                strokeDasharray={364}
                                initial={{ strokeDashoffset: 364 }}
                                animate={{ strokeDashoffset: 364 - (364 * analysis.score) / 100 }}
                                transition={{ duration: 1.5, ease: "easeOut" }}
                                className={getScoreColor(analysis.score)}
                                strokeLinecap="round"
                            />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <span className={`text-4xl font-black font-mono tracking-tighter ${getScoreColor(analysis.score)}`}>
                                {analysis.score}%
                            </span>
                            <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest">Integridade</span>
                        </div>
                    </div>

                    <div className={`px-4 py-1.5 rounded-full border ${getStatusColor(analysis.status)} mb-2`}>
                        <span className="text-[10px] font-black uppercase tracking-[0.2em]">{analysis.status}</span>
                    </div>
                    <p className="text-[9px] font-mono text-slate-500 uppercase tracking-widest">
                        Last Forensic Sync: {new Date(analysis.lastAudit).toLocaleTimeString()}
                    </p>
                </motion.div>

                {/* Gap Matrix */}
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="lg:col-span-8 glass-card p-6"
                >
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-xs font-black text-white uppercase tracking-[0.2em] flex items-center gap-2">
                            <ShieldAlert size={14} className="text-error" /> Lacunas de Conformidade (Gaps)
                        </h3>
                        <div className="flex gap-2">
                            <span className="px-2 py-0.5 bg-error/10 border border-error/20 rounded text-[9px] font-bold text-error uppercase">Crítico: {analysis.gaps.filter(g => g.severity === 'CRITICAL').length}</span>
                            <span className="px-2 py-0.5 bg-warning/10 border border-warning/20 rounded text-[9px] font-bold text-warning uppercase">Aviso: {analysis.gaps.filter(g => g.severity === 'HIGH').length}</span>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {analysis.gaps.length === 0 ? (
                            <div className="col-span-2 py-6 text-center border-2 border-dashed border-white/5 rounded-2xl">
                                <CheckCircle2 size={32} className="mx-auto text-success/40 mb-2" />
                                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Nenhuma lacuna crítica detectada</p>
                            </div>
                        ) : (
                            analysis.gaps.map((gap, idx) => (
                                <div key={idx} className="p-4 bg-white/5 border border-white/10 rounded-xl group hover:border-white/20 transition-all">
                                    <div className="flex justify-between items-start mb-2">
                                        <span className={`text-[8px] font-black uppercase tracking-widest px-2 py-0.5 rounded ${gap.type === 'SAFETY' ? 'bg-indigo-500/10 text-indigo-400' : 'bg-emerald-500/10 text-emerald-400'}`}>
                                            {gap.type}
                                        </span>
                                        <AlertCircle size={12} className={gap.severity === 'CRITICAL' ? 'text-error' : 'text-warning'} />
                                    </div>
                                    <p className="text-[11px] font-bold text-white mb-1">{gap.message}</p>
                                    {gap.risk && <p className="text-[9px] font-mono text-slate-500 uppercase">Contexto: {gap.risk}</p>}
                                </div>
                            ))
                        )}
                    </div>
                </motion.div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* AI Decision Cortex */}
                <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className="glass-card p-6 border-l-4 border-l-indigo-500"
                >
                    <h3 className="text-xs font-black text-white uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
                        <BrainCircuit size={16} className="text-indigo-400" /> AI Decision Cortex (RAG Insight)
                    </h3>
                    
                    {analysis.aiInsights.length > 0 ? (
                        <div className="space-y-4">
                            {analysis.aiInsights.map((insight, idx) => (
                                <div key={idx} className="space-y-3">
                                    <div className="flex items-center gap-2">
                                        <div className="w-1 h-4 bg-indigo-500"></div>
                                        <span className="text-[10px] font-black text-indigo-300 uppercase tracking-widest">NR-Context: {insight.context}</span>
                                    </div>
                                    <p className="text-xs leading-relaxed text-slate-300 bg-indigo-500/5 p-4 rounded-xl border border-indigo-500/10 italic">
                                        "{insight.content}"
                                    </p>
                                    <div className="flex flex-wrap gap-2">
                                        {insight.citations.map((cite: string, ci: number) => (
                                            <span key={ci} className="text-[8px] font-mono font-bold px-2 py-0.5 bg-black/40 text-slate-500 rounded border border-white/5 uppercase">
                                                Fonte: {cite}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="flex items-center gap-4 p-4 grayscale opacity-40 italic">
                            <Activity className="animate-pulse" />
                            <p className="text-[10px] font-bold text-slate-500 tracking-widest uppercase">Aguardando gatilhos de conformidade para análise profunda...</p>
                        </div>
                    )}
                </motion.div>

                {/* Recommendations & Action Plan */}
                <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                    className="glass-card p-6"
                >
                    <h3 className="text-xs font-black text-white uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
                        <Zap size={16} className="text-warning" /> Plano de Ação Forense
                    </h3>
                    <div className="space-y-3">
                        {analysis.recommendations.map((rec, idx) => (
                            <div key={idx} className="flex items-center justify-between p-3 bg-white/5 border border-white/10 rounded-xl group cursor-pointer hover:bg-white/10 transition-all">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-lg bg-black/40 flex items-center justify-center text-warning border border-warning/20">
                                        <TrendingUp size={14} />
                                    </div>
                                    <span className="text-[11px] font-bold text-slate-200">{rec}</span>
                                </div>
                                <ArrowRight size={14} className="text-slate-600 group-hover:translate-x-1 transition-transform" />
                            </div>
                        ))}
                        
                        <div className="mt-6 pt-6 border-t border-white/5">
                            <button className="w-full py-3 bg-white text-black rounded-xl font-black text-[10px] uppercase tracking-[0.2em] flex items-center justify-center gap-2 hover:bg-slate-200 transition-all">
                                <FileText size={14} /> Conciliar Todas as Lacunas
                            </button>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    )
}
