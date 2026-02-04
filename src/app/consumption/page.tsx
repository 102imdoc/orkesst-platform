'use client'

import { useState, useEffect } from 'react'
import {
    Search,
    Filter,
    Activity,
    ChevronRight,
    ArrowUpRight,
    User,
    Zap,
    CheckCircle2,
    Clock,
    Lock,
    XCircle,
    RefreshCw,
    TrendingUp,
    ShieldCheck,
    Cpu,
    ExternalLink,
    Terminal,
    Fingerprint
} from 'lucide-react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { CopilotInsightCard } from '@/components/modules/ai/CopilotInsightCard'

export default function ConsumptionPage() {
    const [events, setEvents] = useState<any[]>([])
    const [summary, setSummary] = useState<any>({ totalEstimated: 4250.50, count: 124, quota: 68 })
    const [loading, setLoading] = useState(true)

    const fetchEvents = async () => {
        setLoading(true)
        try {
            const res = await fetch('/api/financial/consumption/events')
            const json = await res.json()
            if (json.events) {
                setEvents(json.events)
                setSummary(json.summary)
            }
        } catch (err) {
            console.error(err)
            // Fallback for demo
            setEvents([
                { id: 'EV-100', type: 'Dossiê Forense Certificado (SST+CAT)', date: 'Agora', origin: 'Módulo Legal', status: 'AUTHORIZED', impact: 'R$ 150,00', hash: 'SHA256-bd4a...7f12' },
                { id: 'EV-101', type: 'Envio eSocial S-2220', date: 'Hoje, 14:30', origin: 'Automação Corporativa', status: 'AUTHORIZED', impact: 'R$ 45,00', hash: '0x8f2d...4a12' },
                { id: 'EV-102', type: 'Processamento IA (PGR)', date: 'Hoje, 11:15', origin: 'OrkesstFlow Agent', status: 'PENDING_BILLING', impact: 'R$ 12,50', hash: '0x3c9a...9e77' },
                { id: 'EV-103', type: 'Exame ASO Digital', date: 'Ontem, 16:45', origin: 'Unidade Matriz', status: 'LOCKED', impact: 'R$ 85,00', hash: '0xb5e1...11d0' },
                { id: 'EV-104', type: 'Treinamento NR-35', date: 'Ontem, 10:00', origin: 'Portal Gestor', status: 'VOIDED', impact: 'R$ 0,00', hash: '---' },
                { id: 'EV-105', type: 'Assinatura Biométrica', date: '21 Jan, 09:20', origin: 'Terminal Remoto', status: 'REJECTED', impact: 'R$ 0,00', hash: '---' },
            ])
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchEvents()
    }, [])

    return (
        <div className="flex flex-col gap-10 p-8 max-w-[1600px] mx-auto min-h-screen bg-bg-card/20 pb-24">
            {/* Header: FinOps Intelligence */}
            <header className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
                <div>
                    <h1 className="text-4xl font-black text-white tracking-tighter !m-0 flex items-center gap-4">
                        FinOps Intelligence <span className="text-secondary opacity-20">/</span> Consumption
                    </h1>
                    <p className="text-[11px] font-black text-text-dim uppercase tracking-[0.3em] mt-3 flex items-center gap-3">
                        <span className="w-1.5 h-1.5 rounded-full bg-secondary shadow-glow-secondary animate-pulse"></span>
                        Monitoramento de Consumo em Tempo Real (S-2220 / AI Tokens)
                    </p>
                </div>

                <div className="flex items-center gap-4">
                    <button className="p-4 bg-white/5 border border-border-glass rounded-2xl hover:bg-white/10 transition-all text-text-dim hover:text-white" onClick={() => fetchEvents()}>
                        <RefreshCw size={20} className={loading ? 'animate-spin' : ''} />
                    </button>
                    <div className="h-10 w-px bg-border-glass"></div>
                    <Link href="/billing" className="btn-base bg-secondary text-black font-black uppercase tracking-widest text-[10px] px-8 py-5 rounded-2xl shadow-glow-secondary hover:scale-105 transition-all active:scale-95">
                        Central de Faturamento <ArrowUpRight size={16} />
                    </Link>
                </div>
            </header>

            {/* Content Grid */}
            <div className="grid grid-cols-1 xl:grid-cols-[1fr,380px] gap-10">
                
                {/* Main: Audit Timeline */}
                <main className="flex flex-col gap-8">
                    <div className="glass-card !p-0 border-border-glass overflow-hidden shadow-glow">
                        <header className="p-8 border-b border-border-glass/40 flex justify-between items-center bg-white/[0.01]">
                            <div className="flex items-center gap-4">
                                <div className="p-2.5 bg-secondary/10 rounded-xl border border-secondary/20">
                                    <Terminal size={18} className="text-secondary" />
                                </div>
                                <h3 className="label-caps !text-[12px] !m-0">Audit Timeline (Event Stream)</h3>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="relative group">
                                    <Search size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-dim group-focus-within:text-secondary transition-all" />
                                    <input 
                                        type="text" 
                                        placeholder="Filtrar eventos, ID ou hash..."
                                        className="bg-bg-hover/50 border border-border-glass rounded-xl py-3 pl-12 pr-6 text-[10px] font-black text-white focus:outline-none focus:border-secondary w-64 transition-all"
                                    />
                                </div>
                                <button className="p-3 bg-white/5 rounded-xl border border-border-glass/50 hover:bg-white/10 transition-all">
                                    <Filter size={14} className="text-text-dim" />
                                </button>
                            </div>
                        </header>

                        <div className="p-4">
                            <table className="glass-table w-full">
                                <thead>
                                    <tr className="bg-white/[0.02]">
                                        <th className="label-caps !text-[9px] py-4 px-6 text-left">Evento / Identificador</th>
                                        <th className="label-caps !text-[9px] py-4 px-6 text-left">Timestamp / Fingerprint</th>
                                        <th className="label-caps !text-[9px] py-4 px-6 text-left">Status Financeiro</th>
                                        <th className="label-caps !text-[9px] py-4 px-6 text-right">Impacto</th>
                                        <th className="w-10"></th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-border-glass/20">
                                    {loading ? (
                                        <tr>
                                            <td colSpan={5} className="py-24 text-center">
                                                <div className="flex flex-col items-center gap-4">
                                                    <RefreshCw size={32} className="text-secondary animate-spin" />
                                                    <span className="text-[10px] font-black uppercase text-secondary tracking-widest animate-pulse">Sincronizando Stream Financeiro...</span>
                                                </div>
                                            </td>
                                        </tr>
                                    ) : events.map((event, idx) => (
                                        <motion.tr 
                                            key={event.id}
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: idx * 0.05 }}
                                            className="group/row hover:bg-white/[0.02] transition-all cursor-default"
                                        >
                                            <td className="py-6 px-6">
                                                <div className="flex items-center gap-4">
                                                    <div className={`p-3 rounded-2xl border transition-all ${
                                                        event.status === 'AUTHORIZED' ? 'bg-success/10 border-success/20 text-success' : 
                                                        event.status === 'LOCKED' ? 'bg-primary/10 border-primary/20 text-primary' : 
                                                        'bg-bg-hover border-border-glass/40 text-text-dim'
                                                    }`}>
                                                        {event.type.includes('Dossiê') ? <ShieldCheck size={18} /> : 
                                                         event.type.includes('eSocial') ? <Activity size={18} /> :
                                                         event.type.includes('IA') ? <Cpu size={18} /> :
                                                         <Activity size={18} />}
                                                    </div>
                                                    <div>
                                                        <h4 className="text-sm font-black text-white uppercase tracking-tight leading-none mb-2">{event.type}</h4>
                                                        <div className="flex items-center gap-2">
                                                            <span className="text-[8px] font-black bg-bg-hover px-1.5 py-0.5 rounded border border-border-glass text-text-dim">{event.id}</span>
                                                            <span className="text-[9px] font-bold text-text-dim uppercase tracking-widest">{event.origin}</span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="py-6 px-6">
                                                <div className="flex flex-col gap-1.5">
                                                    <span className="text-[11px] font-mono font-bold text-text-muted flex items-center gap-2">
                                                        <Clock size={12} className="opacity-40" /> {event.date}
                                                    </span>
                                                    <span className="text-[9px] font-mono text-text-dim opacity-50 flex items-center gap-2">
                                                        <Fingerprint size={10} /> {event.hash}
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="py-6 px-6">
                                                <div className={`flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.2em] px-3 py-1 rounded-full border w-fit ${
                                                    event.status === 'AUTHORIZED' ? 'bg-success/5 border-success/20 text-success' : 
                                                    event.status === 'LOCKED' ? 'bg-primary/5 border-primary/20 text-primary' : 
                                                    event.status === 'PENDING_BILLING' ? 'bg-warning/5 border-warning/20 text-warning' : 
                                                    'bg-white/5 border-border-glass text-text-dim opacity-50'
                                                }`}>
                                                    <span className={`w-1.5 h-1.5 rounded-full ${
                                                        event.status === 'AUTHORIZED' ? 'bg-success' : 
                                                        event.status === 'LOCKED' ? 'bg-primary' : 
                                                        event.status === 'PENDING_BILLING' ? 'bg-warning animate-pulse' : 
                                                        'bg-text-dim'
                                                    }`}></span>
                                                    {event.status.replace('_', ' ')}
                                                </div>
                                            </td>
                                            <td className="py-6 px-6 text-right">
                                                <div className="flex flex-col items-end">
                                                    <span className="text-sm font-black text-white tracking-tighter">{event.impact}</span>
                                                    <span className="text-[8px] font-black text-text-dim uppercase tracking-widest mt-1 opacity-40">Provisão Estimada</span>
                                                </div>
                                            </td>
                                            <td className="py-6 px-6">
                                                <button className="p-2 rounded-lg opacity-0 group-hover/row:opacity-100 hover:bg-white/5 transition-all">
                                                    <ExternalLink size={14} className="text-text-dim hover:text-white" />
                                                </button>
                                            </td>
                                        </motion.tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        <footer className="p-8 border-t border-border-glass/40 bg-white/[0.01] flex justify-center">
                            <button className="text-[10px] font-black text-text-dim hover:text-white uppercase tracking-[0.3em] transition-colors flex items-center gap-4 group">
                                <span className="w-10 h-px bg-border-glass group-hover:bg-secondary transition-all"></span>
                                Carregar Mais Eventos
                                <span className="w-10 h-px bg-border-glass group-hover:bg-secondary transition-all"></span>
                            </button>
                        </footer>
                    </div>
                </main>

                {/* Sidebar: Executive Summaries */}
                <aside className="flex flex-col gap-8">
                    {/* Summary Card */}
                    <div className="glass-card !p-8 border-border-glass relative overflow-hidden group">
                        {/* Background Decorator */}
                        <div className="absolute -top-10 -right-10 opacity-[0.03] rotate-12 group-hover:rotate-[30deg] transition-transform duration-1000">
                             <TrendingUp size={240} />
                        </div>
                        
                        <h4 className="label-caps !text-[11px] mb-10 flex items-center gap-2">
                             Summary <span className="text-secondary opacity-30">/</span> Competência Jan
                        </h4>

                        <div className="space-y-10 relative z-10">
                            <div className="flex flex-col">
                                <span className="text-[10px] font-black text-text-dim uppercase tracking-[0.2em] mb-2">Total de Provisão</span>
                                <span className="text-4xl font-black text-white tracking-tighter leading-none flex items-center gap-3">
                                    R$ {summary.totalEstimated.toFixed(2)}
                                    <TrendingUp size={20} className="text-success" />
                                </span>
                            </div>

                            <div className="grid grid-cols-2 gap-8">
                                <div className="flex flex-col">
                                    <span className="text-[10px] font-black text-text-dim uppercase tracking-widest mb-1.5">Eventos</span>
                                    <span className="text-xl font-black text-white">{summary.count}</span>
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-[10px] font-black text-text-dim uppercase tracking-widest mb-1.5">Efficiency</span>
                                    <span className="text-xl font-black text-success">98.2%</span>
                                </div>
                            </div>

                            <div className="flex flex-col gap-4">
                                <div className="flex justify-between items-end">
                                    <span className="text-[10px] font-black text-secondary uppercase tracking-widest leading-none">Cota de Uso Corporativa</span>
                                    <span className="text-sm font-black text-white leading-none">{summary.quota}%</span>
                                </div>
                                <div className="h-2 bg-white/5 border border-border-glass rounded-full overflow-hidden shadow-inner">
                                    <motion.div 
                                        initial={{ width: 0 }}
                                        animate={{ width: `${summary.quota}%` }}
                                        transition={{ duration: 1.5, ease: 'easeOut' }}
                                        className="h-full bg-secondary shadow-glow-secondary"
                                    ></motion.div>
                                </div>
                                <p className="text-[9px] text-text-dim font-medium leading-relaxed opacity-60">
                                    O consumo atingiu o limiar de alerta. Recomendamos a revisão da política de processamento em lote.
                                </p>
                            </div>
                        </div>
                    </div>


                    {/* [Phase 47] FinOps AI Intelligence */}
                    <CopilotInsightCard 
                        intent="FINOPS_CONSUMPTION_INCREASE" 
                        title="AI FinOps Analyst"
                        variant="default"
                    />

                    {/* Operational Insights */}
                     <div className="glass-card !bg-primary-glow/5 !border-primary/20 !p-8">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-2 bg-primary/10 rounded-lg border border-primary/20">
                                <Cpu size={16} className="text-primary" />
                            </div>
                            <h4 className="text-[11px] font-black text-white uppercase tracking-[0.2em] !m-0">AI Optimization</h4>
                        </div>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-4 group cursor-help">
                                <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 group-hover:scale-125 transition-all"></div>
                                <p className="text-[11px] text-text-dim font-medium leading-tight">
                                    A otimização semântica de <span className="text-white font-bold">chunking</span> reduziu o consumo em 12% este mês.
                                </p>
                            </li>
                            <li className="flex items-start gap-4 group cursor-help">
                                <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 group-hover:scale-125 transition-all"></div>
                                <p className="text-[11px] text-text-dim font-medium leading-tight">
                                    85% dos eventos de eSocial foram processados via <span className="text-white font-bold">Smart Queue</span>.
                                </p>
                            </li>
                        </ul>
                    </div>

                    {/* Status Legend */}
                    <div className="glass-card !p-8 border-border-glass">
                        <h4 className="label-caps !text-[10px] mb-8">Glossário Forense</h4>
                        <div className="space-y-6">
                            {[
                                { status: 'AUTHORIZED', desc: 'Evento validado e aprovado pelo firewall de auditoria.', color: 'success' },
                                { status: 'PENDING', desc: 'Aguardando fechamento da competência para taxação final.', color: 'warning' },
                                { status: 'LOCKED', desc: 'Documento financeiro já emitido e imutável no ledger.', color: 'primary' }
                            ].map((item, i) => (
                                <div key={i} className="flex gap-4">
                                    <div className={`w-1.5 h-1.5 rounded-full mt-2 shrink-0 ${
                                        item.color === 'success' ? 'bg-success shadow-glow-success' : 
                                        item.color === 'warning' ? 'bg-warning shadow-glow-warning' : 
                                        'bg-primary shadow-glow-primary'
                                    }`}></div>
                                    <div>
                                        <span className="text-[10px] font-black text-white uppercase tracking-widest block mb-1">{item.status}</span>
                                        <p className="text-[10px] text-text-dim font-medium leading-tight opacity-60">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </aside>
            </div>

        </div>
    )
}
