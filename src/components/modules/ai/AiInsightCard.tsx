'use client'

import React from 'react'
import { Lightbulb, BookOpen, AlertTriangle, Sparkles, ChevronRight, BrainCircuit, Activity, Fingerprint } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { BRAND } from '@/config/brand'

interface AiInsightCardProps {
    insights: any[]
}

export const AiInsightCard: React.FC<AiInsightCardProps> = ({ insights }) => {
    if (!insights || insights.length === 0) return null

    return (
        <section className="flex flex-col gap-8">
            <header className="flex items-center justify-between px-2">
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-primary/10 rounded-2xl border border-primary/20 shadow-glow-primary/10">
                        <BrainCircuit size={22} className="text-primary" />
                    </div>
                    <div>
                        <h4 className="text-sm font-black text-white uppercase tracking-tighter !m-0">Orkesst Intelligence</h4>
                        <p className="text-[9px] font-black text-primary/60 uppercase tracking-[0.2em] mt-1">Análise Preditiva & Governança Forense</p>
                    </div>
                </div>
                <div className="flex items-center gap-2 bg-primary/5 px-4 py-1.5 rounded-full border border-primary/10 shadow-inner">
                    <Sparkles size={12} className="text-primary animate-pulse" />
                    <span className="text-[9px] font-black text-primary uppercase tracking-widest leading-none">AI Live Core</span>
                </div>
            </header>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                {insights.map((insight, idx) => (
                    <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.1, duration: 0.5 }}
                        className="glass-card !p-8 border-border-glass/40 group hover:border-primary/40 hover:bg-primary/5 transition-all cursor-pointer relative overflow-hidden"
                    >
                        {/* Background Decorator */}
                        <div className="absolute -bottom-6 -right-6 opacity-[0.02] rotate-[25deg] pointer-events-none group-hover:scale-125 group-hover:opacity-[0.05] transition-all duration-700">
                            <BrainCircuit size={160} />
                        </div>

                        <div className="flex flex-col gap-6 relative z-10">
                            <div className="flex items-start justify-between gap-6">
                                <div className={`p-4 rounded-[1.25rem] border transition-all duration-500 group-hover:scale-110 ${
                                    insight.type === 'ALERT' 
                                    ? 'bg-error/10 border-error/20 text-error shadow-glow-error/10' 
                                    : 'bg-primary/10 border-primary/20 text-primary shadow-glow-primary/10'
                                }`}>
                                    {insight.type === 'ALERT' ? <AlertTriangle size={24} /> : <Lightbulb size={24} />}
                                </div>
                                <div className="flex-1">
                                    <h5 className="text-[15px] font-black text-white uppercase tracking-tight mb-2 leading-tight group-hover:text-primary transition-colors">
                                        {insight.title}
                                    </h5>
                                    <p className="text-[12px] text-text-dim leading-relaxed font-medium group-hover:text-text-muted transition-colors">
                                        {insight.description}
                                    </p>
                                </div>
                                <div className="p-2 rounded-xl bg-white/5 opacity-0 group-hover:opacity-100 transition-all self-start">
                                    <ChevronRight size={18} className="text-primary" />
                                </div>
                            </div>

                            <footer className="pt-6 border-t border-border-glass/20 flex flex-wrap items-center gap-6">
                                <div className="flex items-center gap-2">
                                    <Activity size={14} className="text-secondary opacity-60" />
                                    <span className="text-[9px] font-black text-text-dim uppercase tracking-widest">Confiança: <span className="text-white">98%</span></span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Fingerprint size={14} className="text-text-dim opacity-40" />
                                    <span className="text-[9px] font-mono font-bold text-text-dim/60">0xV{idx}A...I{idx}</span>
                                </div>
                            </footer>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    )
}
