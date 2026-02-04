'use client'

import { AlertTriangle, ShieldAlert, Zap, Clock, ChevronRight, Fingerprint, Shield } from 'lucide-react'
import { motion } from 'framer-motion'

interface AlertsPanelProps {
    alerts: any[]
}

export function AlertsPanel({ alerts }: AlertsPanelProps) {
    if (!alerts || alerts.length === 0) return null

    return (
        <section className="space-y-6">
            <header className="flex items-center gap-3 px-4">
                <div className="p-2 bg-error/10 rounded-lg border border-error/20">
                    <ShieldAlert size={18} className="text-error" />
                </div>
                <div>
                    <h4 className="text-sm font-black text-white uppercase tracking-widest !m-0">Alertas de Governança</h4>
                    <p className="text-[9px] font-black text-text-dim uppercase tracking-widest mt-1">Detecção Crítica de Riscos e Não-Conformidades</p>
                </div>
            </header>

            <div className="grid grid-cols-1 gap-4">
                {alerts.map((alert, idx) => (
                    <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="glass-card !p-6 border-error/20 bg-error-glow/5 shadow-glow-error/5 group hover:bg-error-glow/10 hover:border-error/40 transition-all cursor-pointer relative overflow-hidden"
                    >
                        {/* Background Decorator */}
                        <div className="absolute -bottom-4 -right-4 opacity-[0.05] rotate-12 pointer-events-none group-hover:scale-110 transition-transform">
                            <Shield size={120} />
                        </div>

                        <div className="flex items-start gap-6 relative z-10">
                            <div className="p-4 bg-error/10 rounded-2xl border border-error/20 group-hover:rotate-6 transition-transform">
                                <AlertTriangle size={24} className="text-error" />
                            </div>
                            <div className="flex-1">
                                <div className="flex justify-between items-start mb-3">
                                    <div className="flex items-center gap-2">
                                        <span className="text-[10px] font-black text-error uppercase tracking-[0.2em]">{alert.type || 'CRÍTICO'}</span>
                                        <span className="w-1 h-1 rounded-full bg-error/40"></span>
                                        <span className="text-[9px] font-bold text-text-dim uppercase tracking-widest">{alert.origin || 'SISTEMA'}</span>
                                    </div>
                                    <div className="px-3 py-1 rounded-full bg-error/10 border border-error/20 font-mono text-[8px] font-black text-error uppercase tracking-widest">
                                        Score: 9.8
                                    </div>
                                </div>
                                <h5 className="text-sm font-black text-white uppercase tracking-tight mb-2">{alert.message}</h5>
                                <p className="text-[11px] text-text-dim leading-relaxed !m-0 font-medium">{alert.impact || 'O descumprimento pode gerar autuações automáticas pelo eSocial.'}</p>
                            </div>
                            <div className="self-center">
                                <ChevronRight size={20} className="text-error opacity-20 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                            </div>
                        </div>

                        <footer className="mt-6 pt-4 border-t border-error/10 flex items-center justify-between">
                            <div className="flex items-center gap-2 text-[9px] font-bold text-text-dim">
                                <Clock size={12} /> Detectado há 2 horas • <span className="text-white">Auditado por AI</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Fingerprint size={12} className="text-error" />
                                <span className="text-[8px] font-black text-error uppercase tracking-widest">ID: {Math.random().toString(36).substr(2, 6).toUpperCase()}</span>
                            </div>
                        </footer>
                    </motion.div>
                ))}
            </div>
        </section>
    )
}
