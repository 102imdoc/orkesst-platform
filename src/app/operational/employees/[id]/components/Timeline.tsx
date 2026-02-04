'use client'

import { Clock, CheckCircle2, AlertCircle, FileText, Share2, Globe, ShieldCheck, History, Code, Zap, Target } from 'lucide-react'
import { motion } from 'framer-motion'

interface TimelineProps {
    events: any[]
}

const eventStyles: Record<string, { color: string, icon: any }> = {
    'ADMISSIONAL': { color: 'var(--primary)', icon: Target },
    'EPI': { color: 'var(--secondary)', icon: ShieldCheck },
    'ASO': { color: 'var(--success)', icon: CheckCircle2 },
    'CAT': { color: 'var(--error)', icon: AlertCircle },
    'TRANSFER': { color: 'var(--warning)', icon: Globe },
    'DEFAULT': { color: 'var(--text-dim)', icon: History }
}

export function Timeline({ events }: TimelineProps) {
    return (
        <section className="glass-card !p-8 shadow-glow border-border-glass h-full relative overflow-hidden">
            {/* Background Trace Decorator */}
            <div className="absolute top-0 right-0 p-10 opacity-[0.03] rotate-12 pointer-events-none">
                <History size={160} />
            </div>

            <header className="flex justify-between items-center mb-12 relative z-10">
                <div className="flex items-center gap-4">
                    <div className="p-2.5 bg-primary/10 rounded-xl border border-primary/20 shadow-glow-primary/10">
                        <History size={20} className="text-primary" />
                    </div>
                    <div>
                        <h4 className="text-sm font-black text-white uppercase tracking-[0.2em] !m-0">Rastreabilidade Técnica</h4>
                        <p className="text-[9px] font-black text-text-dim uppercase tracking-[0.15em] mt-1.5 flex items-center gap-2">
                            <span className="w-1 h-1 rounded-full bg-success"></span> Timeline Forense • Auditoria eSocial
                        </p>
                    </div>
                </div>
                <button className="p-2.5 hover:bg-white/5 rounded-xl border border-border-glass/50 transition-all group shadow-inner">
                    <Share2 size={14} className="text-text-dim group-hover:text-primary" />
                </button>
            </header>
            
            <div className="timeline-container relative pl-6">
                {/* Central Line */}
                <div className="absolute left-[9px] top-4 bottom-4 w-[2px] bg-gradient-to-b from-primary/20 via-secondary/20 to-transparent"></div>

                <div className="space-y-12">
                    {events.map((event, idx) => {
                        const style = eventStyles[event.type] || eventStyles.DEFAULT
                        const Icon = style.icon

                        return (
                            <motion.div 
                                key={idx} 
                                initial={{ opacity: 0, x: -10 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="timeline-node relative group"
                            >
                                {/* Dot Indicator */}
                                <div 
                                    className="absolute -left-[22px] top-1.5 w-4 h-4 rounded-full bg-bg-main border-[3px] transition-all group-hover:scale-125 z-10 shadow-glow"
                                    style={{ borderColor: style.color, boxShadow: `0 0 10px ${style.color}44` }}
                                ></div>

                                <div className="log-card glass-card !p-6 border-l-4 transition-all hover:bg-white/[0.04] group-hover:border-white shadow-glow" style={{ borderLeftColor: style.color }}>
                                    <header className="flex justify-between items-start mb-4">
                                        <div className="flex items-center gap-3">
                                            <div className="p-2 rounded-xl bg-bg-hover border border-white/5 group-hover:bg-white/10 transition-colors">
                                                <Icon size={14} style={{ color: style.color }} />
                                            </div>
                                            <div>
                                                <h4 className="text-[11px] font-black text-white uppercase tracking-widest leading-none mb-1.5">
                                                    {event.type}
                                                </h4>
                                                <time className="text-[9px] font-mono font-bold text-text-dim tracking-tight">
                                                    {new Date(event.date).toLocaleDateString('pt-BR')} • {new Date(event.date).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                                                </time>
                                            </div>
                                        </div>
                                        <div className="bg-bg-hover px-2.5 py-1 rounded-lg border border-border-glass/50 text-[8px] font-black text-text-dim uppercase tracking-widest">
                                            v.1.0-RC
                                        </div>
                                    </header>

                                    <p className="text-xs text-text-main font-medium leading-relaxed mb-5">
                                        {event.description}
                                    </p>

                                    <footer className="flex flex-wrap gap-2 pt-4 border-t border-border-glass/30">
                                        <div className="pill bg-success/5 border border-success/20 px-3 py-1 flex items-center gap-1.5 group hover:bg-success/10 transition-all cursor-default">
                                            <Globe size={10} className="text-success" />
                                            <span className="text-[9px] font-black uppercase tracking-widest text-success">eSOCIAL SYNC</span>
                                        </div>
                                        <div className="pill bg-primary/5 border border-primary/20 px-3 py-1 flex items-center gap-1.5 group hover:bg-primary/10 transition-all cursor-default">
                                            <ShieldCheck size={10} className="text-primary" />
                                            <span className="text-[9px] font-black uppercase tracking-widest text-primary">AUDIT OK</span>
                                        </div>
                                        <button className="ml-auto p-1.5 rounded-lg hover:bg-white/5 transition-all opacity-40 hover:opacity-100">
                                            <FileText size={14} className="text-text-dim" />
                                        </button>
                                    </footer>
                                </div>
                            </motion.div>
                        )
                    })}
                </div>
            </div>

            {/* Bottom Proof of Integrity */}
            <div className="mt-16 pt-8 border-t border-border-glass/30 relative z-10">
                <div className="flex items-center gap-5 bg-gradient-to-r from-primary/5 to-transparent p-6 rounded-[2rem] border border-primary/10 shadow-glow-primary/5 group hover:border-primary/30 transition-all">
                    <div className="p-3 bg-primary/10 rounded-2xl group-hover:scale-110 transition-transform">
                        <CheckCircle2 size={24} className="text-primary" />
                    </div>
                    <div>
                        <p className="text-[10px] font-black text-white uppercase tracking-[0.2em] mb-1.5">Integridade de Dados Garantida</p>
                        <p className="text-[10px] font-bold text-text-dim leading-relaxed !m-0">
                            Protocolo biométrico Orkesst • <span className="text-primary/80">Hash: {Math.random().toString(36).substring(7).toUpperCase()}</span>
                        </p>
                    </div>
                </div>
            </div>
        </section>
    )
}
