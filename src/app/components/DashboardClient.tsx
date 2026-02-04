'use client'

import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
    Users, 
    FileCheck, 
    AlertTriangle, 
    TrendingUp, 
    MoreHorizontal, 
    ArrowUpRight, 
    ShieldAlert,
    Activity,
    Lock,
    Zap,
    ShieldCheck,
    Database,
    Fingerprint,
    Info,
    Network
} from 'lucide-react'
import Link from 'next/link'
import { GlobalComplianceHeatmap } from '@/components/modules/audit/GlobalComplianceHeatmap'
import { ForensicActionCenter } from '@/components/modules/audit/ForensicActionCenter'

const stats = [
    { id: 1, label: 'Contratos Ativos', value: '12', icon: FileCheck, trend: '+2 este mês', color: 'var(--primary)', glow: 'var(--primary-glow)', code: 'SYS-CTR-01' },
    { id: 2, label: 'Vidas Monitoradas', value: '1.240', icon: Users, trend: '+45 desde ontem', color: 'var(--secondary)', glow: 'var(--secondary-glow)', code: 'SYS-USR-42' },
    { id: 3, label: 'Faturamento Aberto', value: 'R$ 45.300', icon: TrendingUp, trend: 'Vence em 5 dias', color: '#10b981', glow: 'rgba(16, 185, 129, 0.4)', code: 'SYS-FIN-99' },
    { id: 4, label: 'Alertas de Limite', value: '3', icon: AlertTriangle, trend: 'Crítico: eSocial', color: 'var(--accent)', glow: 'var(--accent-glow)', code: 'SYS-ERR-07' },
]

const recentContracts = [
    { id: '1', cliente: 'Logística Global S.A.', status: 'ACTIVE', valor: 'R$ 12.500/mês', vigencia: 'Dez/2026', integrity: 98 },
    { id: '2', cliente: 'Indústrias Metal-X', status: 'SUSPENDED', valor: 'R$ 8.900/mês', vigencia: 'Jan/2026', integrity: 42 },
    { id: '3', cliente: 'Tech Solutions Ltda', status: 'DRAFT', valor: 'R$ 4.200/mês', vigencia: 'Em análise', integrity: 100 },
]

export function DashboardClient() {
    const [trustScore, setTrustScore] = useState(94.2)
    const [actions, setActions] = useState<any[]>([])

    useEffect(() => {
        const fetchActions = async () => {
            try {
                const res = await fetch('/api/audit/actions')
                const data = await res.json()
                setActions(data)
            } catch (err) {
                console.error('Failed to fetch actions:', err)
            }
        }
        fetchActions()
    }, [])

    const handleResolve = async (ids: string[]) => {
        try {
            const res = await fetch('/api/audit/actions', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ actionIds: ids })
            })
            const result = await res.json()
            if (result.success) {
                setActions(prev => prev.filter(a => !ids.includes(a.id)))
                alert(`${result.resolved} ações resolvidas com sucesso!`)
            }
        } catch (err) {
            console.error('Failed to resolve actions:', err)
        }
    }

    // Framer Motion Variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1, delayChildren: 0.2 }
        }
    }

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { 
            opacity: 1, 
            y: 0,
            transition: { type: 'spring', stiffness: 100, damping: 20 } as const
        }
    }

    return (
        <motion.div 
            initial="hidden" 
            animate="visible" 
            variants={containerVariants}
            className="flex flex-col gap-10"
        >
            {/* Page Header with Trust Score */}
            <motion.header variants={itemVariants} className="flex justify-between items-center bg-white/[0.02] border border-border-glass p-8 rounded-3xl relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-1 h-full bg-primary shadow-glow-primary"></div>
                <div className="flex items-center gap-8">
                    <div className="relative">
                         <div className="w-24 h-24 rounded-2xl bg-black/40 border border-primary/20 flex flex-col items-center justify-center relative overflow-hidden group-hover:border-primary/40 transition-all duration-500">
                            <div className="absolute inset-0 bg-primary/5 animate-pulse"></div>
                            <span className="text-2xl font-black text-primary tracking-tighter relative z-10">{trustScore}%</span>
                            <span className="text-[7px] font-black text-primary/60 uppercase tracking-widest relative z-10">Integrity</span>
                            <div className="absolute bottom-0 left-0 w-full h-1 bg-primary/20">
                                <motion.div 
                                    initial={{ width: 0 }}
                                    animate={{ width: `${trustScore}%` }}
                                    className="h-full bg-primary shadow-glow-primary"
                                />
                            </div>
                        </div>
                    </div>
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                             <div className="flex items-center gap-2 group/status">
                                <div className="w-2 h-2 rounded-full bg-success animate-pulse shadow-glow-success"></div>
                                <span className="text-[10px] font-black text-white uppercase tracking-[0.2em]">Célula de Auditoria Multi-Tenant Ativa</span>
                            </div>
                        </div>
                        <h1 className="text-5xl font-black text-white tracking-tighter !m-0">Global <span className="gradient-text">Forensic Hub</span></h1>
                        <p className="text-text-dim text-sm mt-1 font-bold uppercase tracking-widest opacity-60">Monitoramento de Governança corporativa em Tempo Real</p>
                    </div>
                </div>
                
                <div className="flex gap-4">
                    <button className="flex items-center gap-3 bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 px-6 py-3 rounded-2xl transition-all group/btn shadow-glow-primary/5">
                        <Database size={18} className="text-primary group-hover/btn:scale-110 transition-transform" />
                        <div className="text-left">
                            <p className="text-[8px] font-black text-white/40 uppercase tracking-widest leading-none mb-1">Backup Sincronizado</p>
                            <p className="text-[10px] font-black text-white uppercase tracking-tighter">Prova Imutável v2.4</p>
                        </div>
                    </button>
                    <button className="btn-base btn-primary-glow px-8 py-4 !rounded-2xl shadow-glow-primary hover:scale-[1.02] active:scale-95 transition-all">
                        <Zap size={18} /> Novo Contrato
                    </button>
                </div>
            </motion.header>

            {/* Stats Grid */}
            <motion.section variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat) => (
                    <div key={stat.id} className="glass-card !p-6 flex items-center gap-6 hover:border-white/20 transition-all group cursor-default relative overflow-hidden">
                        <div className="absolute top-2 right-3 text-[8px] font-mono text-white/10">{stat.code}</div>
                        <div 
                            className="w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-700 group-hover:rotate-12 group-hover:scale-110"
                            style={{ 
                                background: `linear-gradient(135deg, ${stat.color}15, ${stat.color}30)`, 
                                color: stat.color, 
                                boxShadow: `0 0 20px ${stat.glow}`,
                                border: `1px solid ${stat.color}30`
                            }}
                        >
                            <stat.icon size={26} />
                        </div>
                        <div className="flex flex-col gap-1">
                            <h3 className="text-3xl font-black text-white tracking-tighter !m-0">{stat.value}</h3>
                            <p className="text-[9px] font-black text-white/40 uppercase tracking-[0.2em] !m-0">{stat.label}</p>
                            <span className={`text-[9px] font-black uppercase tracking-tighter mt-1 flex items-center gap-1 ${stat.trend.includes('este mês') ? 'text-success' : 'text-warning'}`}>
                                {stat.trend} <ArrowUpRight size={10} className="opacity-40" />
                            </span>
                        </div>
                    </div>
                ))}
            </motion.section>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Main Content: Heatmap & Contracts */}
                <div className="lg:col-span-8 flex flex-col gap-8">
                    {/* Global Compliance Heatmap */}
                    <motion.section variants={itemVariants} className="glass-card !p-8 border-white/5 bg-white/[0.01]">
                         <GlobalComplianceHeatmap />
                    </motion.section>

                    {/* Forensic Action Center */}
                    <motion.section variants={itemVariants}>
                        <ForensicActionCenter actions={actions} onResolve={handleResolve} />
                    </motion.section>

                    {/* Governance Table */}
                    <motion.section variants={itemVariants} className="glass-card !p-0 overflow-hidden border-white/5">
                        <header className="p-8 border-b border-white/5 flex justify-between items-center bg-white/[0.02]">
                            <div>
                                <h3 className="text-xl font-black text-white tracking-tighter flex items-center gap-3">
                                    <Lock className="text-secondary" size={20} />
                                    Governança de Contratos <span className="text-[10px] font-mono text-white/20 ml-2">v2.5</span>
                                </h3>
                                <p className="text-[10px] font-bold text-text-dim/60 uppercase tracking-widest mt-1">Gestão de Integridade Multi-Tenant</p>
                            </div>
                            <button className="p-2 hover:bg-white/10 rounded-xl transition-all text-text-dim"><MoreHorizontal size={20} /></button>
                        </header>
                        <div className="overflow-x-auto">
                            <table className="glass-table">
                                <thead>
                                    <tr>
                                        <th>Empresa Cliente</th>
                                        <th>Status Legal</th>
                                        <th>Integridade</th>
                                        <th>Valor Base</th>
                                        <th>Vigência</th>
                                        <th />
                                    </tr>
                                </thead>
                                <tbody>
                                    {recentContracts.map((c) => (
                                        <tr key={c.id} className="hover:bg-white/[0.03] transition-colors group">
                                            <td>
                                                <div className="flex items-center gap-4">
                                                    <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-black text-sm group-hover:scale-110 transition-transform">
                                                        {c.cliente[0]}
                                                    </div>
                                                    <div className="flex flex-col">
                                                        <span className="font-black text-white tracking-tight">{c.cliente}</span>
                                                        <span className="text-[8px] font-mono text-white/20 tracking-tighter">SHA256: {Math.random().toString(16).substring(2, 10)}...</span>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>
                                                <div className={`p-1 px-3 rounded-md border text-[9px] font-black uppercase tracking-widest inline-flex items-center gap-2 ${
                                                    c.status === 'ACTIVE' ? 'bg-success/10 border-success/30 text-success' : 
                                                    c.status === 'SUSPENDED' ? 'bg-error/10 border-error/30 text-error' : 'bg-warning/10 border-warning/30 text-warning'
                                                }`}>
                                                    <div className={`w-1 h-1 rounded-full ${c.status === 'ACTIVE' ? 'bg-success shadow-glow-success' : 'bg-current'}`}></div>
                                                    {c.status}
                                                </div>
                                            </td>
                                            <td>
                                                <div className="flex items-center gap-3">
                                                    <div className="w-20 h-1.5 bg-white/5 rounded-full overflow-hidden border border-white/5">
                                                        <div className={`h-full ${c.integrity > 80 ? 'bg-success shadow-glow-success' : 'bg-error shadow-glow-error'}`} style={{ width: `${c.integrity}%` }}></div>
                                                    </div>
                                                    <span className="text-[10px] font-black text-white/40">{c.integrity}%</span>
                                                </div>
                                            </td>
                                            <td className="font-mono text-[10px] font-bold text-white/60">{c.valor}</td>
                                            <td><span className="text-[9px] font-black text-text-dim uppercase tracking-widest">{c.vigencia}</span></td>
                                            <td className="text-right">
                                                <Link href={`/audit/dossier/demo-${c.id}`}>
                                                    <button className="p-2 bg-white/5 border border-white/10 rounded-lg opacity-0 group-hover:opacity-100 transition-all hover:bg-primary/20 hover:text-primary">
                                                        <ArrowUpRight size={18} />
                                                    </button>
                                                </Link>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </motion.section>
                </div>

                {/* Sidebar: Alertas & Saúde */}
                <aside className="lg:col-span-4 flex flex-col gap-8">
                    <motion.div variants={itemVariants} className="glass-card !bg-accent/[0.02] border-accent/20 shadow-glow-error/5">
                        <header className="flex items-center justify-between mb-8">
                            <div className="flex items-center gap-3">
                                <ShieldAlert className="text-accent" size={20} />
                                <h4 className="text-lg font-black text-white tracking-tight uppercase">Critical Alerts</h4>
                            </div>
                            <div className="w-8 h-8 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center text-accent">
                                <span className="text-[10px] font-black">2</span>
                            </div>
                        </header>
                        <div className="flex flex-col gap-4">
                            <div className="p-4 rounded-2xl bg-accent/5 border border-accent/10 hover:bg-accent/10 transition-all group/alert cursor-pointer">
                                <div className="flex justify-between items-start mb-2">
                                    <span className="text-[8px] font-black text-accent uppercase tracking-widest py-0.5 px-2 bg-accent/10 rounded-md">eSocial Error</span>
                                    <span className="text-[8px] font-mono text-white/20">EVENT S-2240</span>
                                </div>
                                <p className="text-sm font-black text-white tracking-tight group-hover:text-accent transition-colors">Quota de eSocial atingida</p>
                                <p className="text-[9px] text-text-dim font-bold uppercase tracking-widest mt-1">Indústrias Metal-X (Contrato #202)</p>
                            </div>
                            <div className="p-4 rounded-2xl bg-secondary/5 border border-secondary/10 hover:bg-secondary/10 transition-all group/alert cursor-pointer">
                                <div className="flex justify-between items-start mb-2">
                                    <span className="text-[8px] font-black text-secondary uppercase tracking-widest py-0.5 px-2 bg-secondary/10 rounded-md">Billing Warning</span>
                                    <span className="text-[8px] font-mono text-white/20">INV-9942</span>
                                </div>
                                <p className="text-sm font-black text-white tracking-tight group-hover:text-secondary transition-colors">Inadimplência Detectada</p>
                                <p className="text-[9px] text-text-dim font-bold uppercase tracking-widest mt-1">Tech Solutions • Atraso 4 dias</p>
                            </div>
                        </div>
                        <button className="w-full mt-8 py-4 rounded-2xl border border-white/5 bg-white/[0.02] text-[9px] font-black uppercase tracking-[0.2em] text-white/40 hover:bg-white/5 hover:text-white transition-all">
                            Review All Governance Nodes
                        </button>
                    </motion.div>

                    <motion.div variants={itemVariants} className="glass-card !bg-secondary/[0.03] border-secondary/20 shadow-glow-secondary/10 relative overflow-hidden group">
                         <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-110 transition-transform duration-[3s]">
                            <Network size={120} />
                        </div>

                        <header className="flex items-center justify-between mb-10 relative z-10">
                            <div>
                                <h4 className="text-lg font-black text-white tracking-tighter uppercase">Health Monitor</h4>
                                <p className="text-[8px] font-mono text-secondary/60 tracking-widest">REAL-TIME TELEMETRY</p>
                            </div>
                            <div className="flex items-center gap-2 px-3 py-1 bg-secondary/10 border border-secondary/20 rounded-full">
                                <span className="w-1.5 h-1.5 rounded-full bg-secondary shadow-glow-secondary animate-pulse"></span>
                                <span className="text-[9px] font-black text-secondary uppercase tracking-widest">Operational</span>
                            </div>
                        </header>
                        
                        <div className="space-y-10 relative z-10">
                            <div className="space-y-6">
                                <div>
                                    <div className="flex justify-between mb-2">
                                        <div className="flex items-center gap-2">
                                            <Lock size={12} className="text-white/40" />
                                            <span className="text-[9px] font-black text-white/40 uppercase tracking-widest">Platform Uptime</span>
                                        </div>
                                        <span className="text-[10px] font-mono text-secondary">99.982%</span>
                                    </div>
                                    <div className="h-1.5 bg-white/5 border border-white/5 rounded-full overflow-hidden">
                                        <motion.div 
                                            initial={{ width: 0 }}
                                            animate={{ width: '99.98%' }}
                                            transition={{ duration: 1.5, ease: "easeOut" }}
                                            className="h-full bg-secondary shadow-glow-secondary"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <div className="flex justify-between mb-2">
                                        <div className="flex items-center gap-2">
                                            <Fingerprint size={12} className="text-white/40" />
                                            <span className="text-[9px] font-black text-white/40 uppercase tracking-widest">Hash Integrity</span>
                                        </div>
                                        <span className="text-[10px] font-mono text-success tracking-widest">VERIFIED</span>
                                    </div>
                                    <div className="h-1.5 bg-white/5 border border-white/5 rounded-full overflow-hidden">
                                        <motion.div 
                                            initial={{ width: 0 }}
                                            animate={{ width: '100%' }}
                                            transition={{ duration: 1.5, ease: "easeOut" }}
                                            className="h-full bg-success shadow-glow-success"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="p-4 rounded-2xl bg-black/40 border border-white/5 group/m hover:border-secondary/30 transition-all">
                                    <span className="text-[8px] font-black text-white/20 uppercase tracking-[0.2em] block mb-2">Proofs / 24h</span>
                                    <div className="flex items-baseline gap-2">
                                        <span className="text-3xl font-black text-white tracking-tighter">1.4k</span>
                                        <span className="text-[9px] font-black text-success">+12%</span>
                                    </div>
                                </div>
                                <div className="p-4 rounded-2xl bg-black/40 border border-white/5 group/m hover:border-secondary/30 transition-all">
                                    <span className="text-[8px] font-black text-white/20 uppercase tracking-[0.2em] block mb-2">End-to-End Latency</span>
                                    <div className="flex items-baseline gap-2">
                                        <span className="text-3xl font-black text-secondary tracking-tighter">42</span>
                                        <span className="text-[8px] font-black text-secondary/40">MS</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <footer className="mt-10 pt-6 border-t border-white/5 relative z-10">
                             <div className="flex items-center gap-3">
                                <Info size={14} className="text-white/20" />
                                <p className="text-[9px] text-text-dim/40 font-bold uppercase tracking-widest leading-relaxed italic">
                                    Nodes distributed across 12 zones. Evidence encryption verified.
                                </p>
                             </div>
                        </footer>
                    </motion.div>
                </aside>
            </div>

            <style jsx global>{`
                .shadow-glow-success {
                    box-shadow: 0 0 20px -5px rgba(16, 185, 129, 0.3);
                }
                .shadow-glow-error {
                    box-shadow: 0 0 20px -5px rgba(239, 68, 68, 0.3);
                }
                .shadow-glow-error\/10 {
                    box-shadow: 0 0 10px rgba(239, 68, 68, 0.1);
                }
            `}</style>
        </motion.div>
    )
}
