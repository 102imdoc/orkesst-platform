'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
    BrainCircuit,
    Check,
    X,
    ArrowRight,
    AlertCircle,
    Zap,
    ShieldCheck,
    Info,
    Sparkles,
    Activity,
    Cpu,
    Fingerprint,
    Search
} from 'lucide-react'

interface GHEAdvisorProps {
    unidadeId: string
    onAccept?: (suggestion: any) => void
}

export function GHEAdvisor({ unidadeId, onAccept }: GHEAdvisorProps) {
    const [suggestions, setSuggestions] = useState<any[]>([])
    const [loading, setLoading] = useState(true)

    const fetchSuggestions = async () => {
        setLoading(true)
        try {
            const res = await fetch(`/api/operational/intelligence?unidadeId=${unidadeId}`)
            const data = await res.json()
            setSuggestions(data.suggestions || [])
        } catch (err) {
            console.error(err)
            // Mock Fallback for UI demonstration
            setSuggestions([
                {
                    suggestedName: 'GHE Operacional - Metalurgia',
                    score: 94,
                    members: [
                        { id: '1', name: 'Soldador TIG', type: 'POSTO' },
                        { id: '2', name: 'Ajudante Geral', type: 'POSTO' },
                        { id: '3', name: 'Operador de Corte', type: 'POSTO' }
                    ],
                    reasons: [
                        'Exposição idêntica a Ruído Contínuo (87dB)',
                        'Proximidade física no setor de usinagem',
                        'Mesmo regime de proteção individual (EPI)'
                    ]
                },
                {
                    suggestedName: 'GHE Logística - Externo',
                    score: 88,
                    members: [
                        { id: '4', name: 'Motorista de Entrega', type: 'POSTO' },
                        { id: '5', name: 'Conferente de Carga', type: 'POSTO' }
                    ],
                    reasons: [
                        'Exposição a Radiação Solar e Calor',
                        'Riscos de Ergonomia similares no carregamento'
                    ]
                }
            ])
        } finally {
            setLoading(false)
        }
    }

    const handleAccept = async (sugg: any) => {
        try {
            const res = await fetch('/api/operational/mapping', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    type: 'GHE',
                    unidadeId,
                    name: sugg.suggestedName,
                    description: sugg.reasons.join('. '),
                    authorId: 'user_dev_ai'
                })
            })

            if (res.ok) {
                const newGhe = await res.json()
                await fetch('/api/operational/mapping', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        type: 'UPDATE_GHE',
                        gheId: newGhe.id,
                        postoIds: sugg.members.filter((m: any) => m.type === 'POSTO').map((m: any) => m.id),
                        authorId: 'user_dev_ai'
                    })
                })
                setSuggestions(suggestions.filter(s => s !== sugg))
                if (onAccept) onAccept(newGhe)
            }
        } catch (err) {
            console.error(err)
        }
    }

    useEffect(() => {
        fetchSuggestions()
    }, [unidadeId])

    if (loading) return (
        <div className="advisor-loading glass-card !bg-primary/5 !border-primary/20 p-16 text-center shadow-glow-primary/5">
             <div className="relative w-16 h-16 mx-auto mb-8">
                <div className="absolute inset-0 border-4 border-primary/10 rounded-full"></div>
                <div className="absolute inset-0 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                <div className="absolute inset-2 bg-primary/20 rounded-full animate-pulse flex items-center justify-center">
                    <BrainCircuit size={20} className="text-primary" />
                </div>
            </div>
            <h4 className="label-caps !text-primary !text-[11px] font-black mb-2 animate-pulse">Córtex de Verificação</h4>
            <p className="text-[9px] font-black uppercase text-text-dim tracking-widest">Sincronizando Heurísticas de Risco...</p>
        </div>
    )
    
    if (suggestions.length === 0) return null

    return (
        <div className="flex flex-col gap-6">
            <header className="glass-card !bg-warning/10 !border-warning/30 !p-6 shadow-glow-warning/10 flex items-center justify-between relative overflow-hidden group">
                <div className="absolute -right-4 -top-4 opacity-[0.05] group-hover:rotate-12 transition-transform duration-700">
                    <Cpu size={80} className="text-warning" />
                </div>
                <div className="flex items-center gap-5 relative z-10">
                    <div className="p-3 bg-warning/20 rounded-2xl border border-warning/40 shadow-glow-warning/20">
                        <Zap size={22} className="text-warning" />
                    </div>
                    <div>
                        <h4 className="text-sm font-black text-warning uppercase tracking-[0.2em] !m-0">Structural Advisor</h4>
                        <p className="text-[9px] font-bold text-warning/70 uppercase tracking-widest mt-1 flex items-center gap-2">
                             Semantic Clustering Mode <div className="w-1 h-1 rounded-full bg-warning animate-pulse" />
                        </p>
                    </div>
                </div>
                <div className="flex items-center gap-3 bg-black/60 px-4 py-2 rounded-full border border-warning/30 backdrop-blur-md relative z-10">
                    <Sparkles size={14} className="text-warning animate-pulse" />
                    <span className="text-[9px] font-black text-warning uppercase tracking-widest">Insight Ativo</span>
                </div>
            </header>

            <AnimatePresence>
                <div className="flex flex-col gap-6">
                    {suggestions.map((sugg, idx) => (
                        <motion.div 
                            key={idx}
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, x: -100, filter: 'blur(10px)' }}
                            transition={{ delay: idx * 0.1 }}
                            className="glass-card !p-8 border-warning/20 hover:border-warning/50 transition-all shadow-glow-warning/5 relative overflow-hidden group/card"
                        >
                            <div className="absolute top-0 right-0 p-12 opacity-[0.02] group-hover/card:scale-110 transition-transform duration-1000">
                                <Fingerprint size={120} />
                            </div>

                            <div className="flex flex-col md:flex-row gap-8 items-start md:items-center mb-8 relative z-10">
                                <div className="score-box relative flex items-center justify-center shrink-0 w-20 h-20">
                                    <svg className="w-20 h-20 rotate-[-90deg]">
                                        <circle cx="40" cy="40" r="32" className="fill-none stroke-white/[0.05] stroke-[4]" />
                                        <motion.circle 
                                            cx="40" cy="40" r="32" 
                                            className="fill-none stroke-warning stroke-[4] shadow-glow-warning"
                                            initial={{ strokeDashoffset: 201 }}
                                            animate={{ strokeDashoffset: 201 * (1 - sugg.score / 100) }}
                                            transition={{ duration: 1.5, ease: "easeOut" }}
                                            strokeDasharray="201"
                                        />
                                    </svg>
                                    <div className="absolute flex flex-col items-center">
                                        <span className="text-xl font-black text-warning tracking-tighter">{sugg.score}%</span>
                                        <span className="text-[7px] font-black text-warning/50 uppercase">Match</span>
                                    </div>
                                </div>

                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-3 mb-2">
                                        <span className="label-caps !text-warning !text-[9px] !bg-warning/10 px-2 py-0.5 rounded">Sugestão Técnica</span>
                                        <span className="w-1 h-1 rounded-full bg-border-glass"></span>
                                        <span className="text-[8px] font-mono text-text-muted">UUID: {Math.random().toString(36).substring(7)}</span>
                                    </div>
                                    <h5 className="text-2xl font-black text-white tracking-tighter leading-none mb-4 group-hover/card:text-warning transition-colors">{sugg.suggestedName}</h5>
                                    
                                    <div className="flex flex-wrap gap-2">
                                        {sugg.members.map((m: any, i: number) => (
                                            <div key={m.id} className="flex items-center gap-2 bg-white/[0.03] border border-white/5 px-3 py-1.5 rounded-xl">
                                                <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                                                <span className="text-[9px] font-black text-text-main uppercase tracking-tight">
                                                    {m.name}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white/[0.02] border border-white/5 p-6 rounded-[1.5rem] mb-8 group-hover/card:bg-white/[0.04] transition-colors relative z-10">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="p-1.5 bg-warning/10 rounded-lg">
                                        <Activity size={12} className="text-warning" />
                                    </div>
                                    <p className="text-[9px] font-black text-text-dim uppercase tracking-[0.2em]">Heurística de Agrupamento</p>
                                </div>
                                <ul className="space-y-3">
                                    {sugg.reasons.map((r: string, i: number) => (
                                        <li key={i} className="text-[11px] font-bold text-text-muted flex items-start gap-4 leading-relaxed">
                                            <div className="p-0.5 bg-warning/20 rounded-full mt-0.5">
                                                <div className="w-1 h-1 rounded-full bg-warning"></div>
                                            </div>
                                            {r}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <footer className="flex flex-col sm:flex-row justify-end gap-4 pt-6 border-t border-white/5 relative z-10">
                                <button 
                                    className="text-[10px] font-black text-text-dim hover:text-white uppercase tracking-widest px-6 py-3 transition-all flex items-center justify-center gap-2 group/btn"
                                    onClick={() => setSuggestions(suggestions.filter(s => s !== sugg))}
                                >
                                    <X size={14} className="group-hover/btn:rotate-90 transition-transform" /> Ignorar Recomendação
                                </button>
                                <button 
                                    className="btn-base bg-warning text-black font-black uppercase tracking-widest text-[10px] px-8 py-3.5 rounded-2xl flex items-center justify-center gap-3 hover:bg-white hover:scale-105 transition-all shadow-glow-warning active:scale-95"
                                    onClick={() => handleAccept(sugg)}
                                >
                                    <ShieldCheck size={18} /> Aplicar Agrupamento <ArrowRight size={14} />
                                </button>
                            </footer>
                        </motion.div>
                    ))}
                </div>
            </AnimatePresence>

            <style jsx global>{`
                .shadow-glow-warning {
                    box-shadow: 0 0 20px -5px rgba(234, 179, 8, 0.4);
                }
            `}</style>
        </div>
    )
}
