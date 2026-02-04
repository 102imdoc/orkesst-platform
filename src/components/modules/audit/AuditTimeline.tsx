'use client'

import React from 'react'
import { Activity, Shield, Users, CreditCard, Code, Clock } from 'lucide-react'

interface AuditTimelineProps {
    logs: any[]
}

const categoryIcons: Record<string, any> = {
    'TECHNICAL': Code,
    'OPERATIONAL': Users,
    'FINANCIAL': CreditCard,
    'AUDIT': Shield,
    'DEFAULT': Activity
}

const categoryColors: Record<string, string> = {
    'TECHNICAL': 'var(--text-dim)',
    'OPERATIONAL': 'var(--primary)',
    'FINANCIAL': 'var(--success)',
    'AUDIT': 'var(--secondary)'
}

export const AuditTimeline: React.FC<AuditTimelineProps> = ({ logs }) => {
    if (!logs || logs.length === 0) return (
        <div className="empty-logs p-12 text-center rounded-2xl border border-dashed border-border-glass bg-bg-hover/20">
            <Clock size={32} className="mx-auto mb-4 text-text-dim opacity-30" />
            <p className="text-sm font-bold text-text-dim uppercase tracking-widest">Protocolo de Logs Vazio</p>
        </div>
    )

    return (
        <div className="audit-timeline relative pl-5 space-y-10">
            <div className="absolute left-[9px] top-4 bottom-4 w-[2px] bg-border-glass"></div>
            
            {logs.map((log, index) => {
                const Icon = categoryIcons[log.category] || categoryIcons.DEFAULT
                const iconColor = categoryColors[log.category] || 'var(--primary)'

                return (
                    <div key={`${log.id}-${index}`} className="timeline-item relative group">
                        {/* Dot/Icon */}
                        <div 
                            className="absolute -left-[27px] top-1.5 w-5 h-5 rounded-full bg-bg-main border-[3px] transition-all group-hover:scale-110 group-hover:border-white shadow-glow"
                            style={{ borderColor: iconColor, boxShadow: `0 0 15px ${iconColor}44` }}
                        ></div>

                        {/* Card */}
                        <div className="log-card glass-card !p-5 transition-all hover:bg-white/[0.04] border-l-4" style={{ borderLeftColor: iconColor }}>
                            <header className="flex justify-between items-start mb-4">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 rounded-xl bg-bg-hover shadow-inner border border-white/5">
                                        <Icon size={16} style={{ color: iconColor }} />
                                    </div>
                                    <div>
                                        <h3 className="text-sm font-black text-white uppercase tracking-tighter leading-none">
                                            {log.action.replace(/_/g, ' ')}
                                        </h3>
                                        <p className="text-[9px] font-black text-text-dim uppercase tracking-widest mt-1.5">{log.category}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <div className="flex items-center gap-1.5 text-[9px] font-black uppercase tracking-widest text-text-dim opacity-60">
                                        <Clock size={10} />
                                        <time suppressHydrationWarning>{log.createdAt ? new Date(log.createdAt).toLocaleTimeString() : '--:--'}</time>
                                    </div>
                                </div>
                            </header>

                            <div className="log-body space-y-3">
                                <p className="text-xs text-text-main font-medium leading-relaxed">
                                    Alteração detectada em <span className="font-black text-secondary uppercase tracking-tight">{log.entityType}</span> 
                                    <code className="ml-2 opacity-50 text-[10px] bg-bg-main border border-border-glass px-2 py-0.5 rounded-lg font-mono">#{log.entityId?.substring(0, 8)}</code>
                                </p>
                                
                                {log.reason && (
                                    <div className="p-3 rounded-xl bg-primary/5 border border-primary/10 shadow-inner">
                                        <p className="text-[11px] text-text-main font-bold italic opacity-90 leading-snug">
                                            "{log.reason}"
                                        </p>
                                    </div>
                                )}

                                {log.metadata && (
                                    <details className="mt-4 group/metadata">
                                        <summary className="text-[10px] font-black text-text-dim cursor-pointer hover:text-primary transition-colors flex items-center gap-2 uppercase tracking-widest">
                                            <Code size={12} className="text-secondary" /> Protocolo Técnico (Raw JSON)
                                        </summary>
                                        <div className="mt-3 p-4 text-[10px] font-mono bg-black/60 rounded-xl border border-border-glass text-text-muted overflow-x-auto shadow-inner">
                                            <pre className="!m-0">{JSON.stringify(log.metadata, null, 2)}</pre>
                                        </div>
                                    </details>
                                )}
                            </div>

                            <footer className="mt-5 pt-4 border-t border-border-glass flex justify-between items-center">
                                <p className="text-[9px] font-black text-text-dim uppercase tracking-widest">Operator Signature</p>
                                <span className="text-[10px] font-black text-white font-mono bg-bg-hover px-2 py-0.5 rounded border border-border-glass">
                                    {log.authorId?.substring(0, 8).toUpperCase() || 'SYSTEM-CORE'}
                                </span>
                            </footer>
                        </div>
                    </div>
                )
            })}
        </div>
    )
}
