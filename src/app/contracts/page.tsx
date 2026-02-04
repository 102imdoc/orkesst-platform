'use client'

import { ShieldCheck, FileText, Activity, AlertTriangle, CheckCircle, Download, ExternalLink, Calendar, Building2, Zap, Lock, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function ContractsPage() {
    // MOCK DATA (Virá do ContractService)
    const contract = {
        id: 'CTR-2026-ALPHA',
        client: 'Indústrias Alpha S.A.',
        status: 'ACTIVE',
        plan: 'ENTERPRISE',
        validUntil: '31 Dez • 2026',
        services: ['SST Intelligence', 'eSocial Automation', 'Forensic AI', 'Gupshup WhatsApp'],
        signatureDate: '10 Jan 2026'
    };

    const quota = {
        used: 85,
        limit: 100,
        unit: 'Análises/Mês',
        percentage: 85
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };

    return (
        <motion.div 
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="flex flex-col gap-10 p-8 max-w-[1600px] mx-auto min-h-screen bg-bg-card/20 pb-24"
        >
            {/* Header: Contract Governance */}
            <header className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
                <motion.div variants={itemVariants}>
                    <h1 className="text-4xl font-black text-white tracking-tighter !m-0 flex items-center gap-4">
                        Governance <span className="text-accent opacity-20">/</span> Contracts
                    </h1>
                    <p className="text-[11px] font-black text-text-dim uppercase tracking-[0.3em] mt-3 flex items-center gap-3">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent shadow-glow-error animate-pulse"></span>
                        Gestão de Licenciamento, SLAs e Limites Operacionais
                    </p>
                </motion.div>

                <motion.div variants={itemVariants} className="flex items-center gap-4">
                    <div className="px-6 py-3 bg-success/10 border border-success/20 rounded-2xl flex items-center gap-3 shadow-glow-success/10">
                        <CheckCircle size={16} className="text-success" />
                        <span className="text-[10px] font-black text-success uppercase tracking-widest">Contrato Ativo</span>
                    </div>
                </motion.div>
            </header>

            {/* Dashboard Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
                
                {/* Layer 1: Contract Main Card */}
                <motion.div variants={itemVariants} className="glass-card !p-8 border-border-glass relative overflow-hidden group">
                    <div className="absolute -top-10 -right-10 opacity-[0.03] rotate-12 group-hover:scale-110 transition-transform duration-1000">
                        <FileText size={200} />
                    </div>
                    
                    <header className="flex items-center gap-4 mb-10 relative z-10">
                        <div className="p-3 bg-primary/10 rounded-2xl border border-primary/20">
                            <Building2 size={20} className="text-primary" />
                        </div>
                        <h3 className="label-caps !text-[11px] !m-0">Contrato Principal</h3>
                    </header>

                    <div className="space-y-6 relative z-10">
                        <div className="p-4 bg-white/[0.02] border border-border-glass/40 rounded-2xl">
                            <span className="text-[9px] font-black text-text-dim uppercase tracking-widest block mb-1">Cliente / Razão Social</span>
                            <span className="text-sm font-black text-white uppercase tracking-tight">{contract.client}</span>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="p-4 bg-white/[0.02] border border-border-glass/40 rounded-2xl">
                                <span className="text-[9px] font-black text-text-dim uppercase tracking-widest block mb-1">Plano</span>
                                <span className="text-sm font-black text-white uppercase tracking-tight">{contract.plan}</span>
                            </div>
                            <div className="p-4 bg-white/[0.02] border border-border-glass/40 rounded-2xl">
                                <span className="text-[9px] font-black text-text-dim uppercase tracking-widest block mb-1">Vigência Até</span>
                                <span className="text-sm font-black text-white uppercase tracking-tight">{contract.validUntil}</span>
                            </div>
                        </div>

                        <div className="space-y-3">
                            <span className="text-[9px] font-black text-text-dim uppercase tracking-widest block">Serviços Habilitados</span>
                            <div className="flex flex-wrap gap-2">
                                {contract.services.map(s => (
                                    <span key={s} className="px-3 py-1.5 bg-bg-hover/50 border border-border-glass/40 rounded-xl text-[9px] font-black text-text-muted uppercase tracking-wider">
                                        {s}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>

                    <footer className="mt-10 pt-8 border-t border-border-glass/20 flex justify-between items-center relative z-10">
                        <div className="flex flex-col">
                            <span className="text-[8px] font-black text-text-dim uppercase tracking-widest">ID do Contrato</span>
                            <span className="text-[10px] font-mono font-bold text-white">{contract.id}</span>
                        </div>
                        <button className="p-3 bg-white/5 border border-border-glass rounded-xl hover:bg-white/10 transition-all">
                            <Download size={16} className="text-text-dim" />
                        </button>
                    </footer>
                </motion.div>

                {/* Layer 2: Quota & Usage */}
                <motion.div variants={itemVariants} className="glass-card !p-8 border-border-glass relative overflow-hidden group">
                    <div className="absolute -top-10 -right-10 opacity-[0.03] rotate-12 group-hover:scale-110 transition-transform duration-1000">
                        <Zap size={200} />
                    </div>

                    <header className="flex items-center gap-4 mb-10 relative z-10">
                        <div className="p-3 bg-secondary/10 rounded-2xl border border-secondary/20">
                            <Activity size={20} className="text-secondary" />
                        </div>
                        <h3 className="label-caps !text-[11px] !m-0">AI Metering & Usage</h3>
                    </header>

                    <div className="flex flex-col items-center justify-center py-4 relative z-10">
                        <div className="relative w-48 h-48 flex items-center justify-center">
                            <svg className="w-full h-full transform -rotate-90">
                                <circle 
                                    cx="96" cy="96" r="80" 
                                    className="stroke-white/5 fill-none" 
                                    strokeWidth="12" 
                                />
                                <motion.circle 
                                    cx="96" cy="96" r="80" 
                                    className="stroke-secondary fill-none" 
                                    strokeWidth="12" 
                                    strokeDasharray="502.65"
                                    initial={{ strokeDashoffset: 502.65 }}
                                    animate={{ strokeDashoffset: 502.65 - (502.65 * (quota.percentage / 100)) }}
                                    transition={{ duration: 2, ease: "easeOut" }}
                                    strokeLinecap="round"
                                />
                            </svg>
                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                                <span className="text-4xl font-black text-white tracking-tighter leading-none">{quota.percentage}%</span>
                                <span className="text-[10px] font-black text-text-dim uppercase tracking-widest mt-2">Utilizado</span>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-10 mt-10 w-full">
                            <div className="text-center group/metric">
                                <span className="text-[9px] font-black text-text-dim uppercase tracking-widest block mb-2 group-hover:text-secondary transition-colors">Consumido</span>
                                <span className="text-2xl font-black text-white tracking-tighter">{quota.used}</span>
                            </div>
                            <div className="text-center group/metric">
                                <span className="text-[9px] font-black text-text-dim uppercase tracking-widest block mb-2 group-hover:text-secondary transition-colors">Limite Contratual</span>
                                <span className="text-2xl font-black text-white tracking-tighter">{quota.limit}</span>
                            </div>
                        </div>
                    </div>

                    {quota.percentage > 80 && (
                        <div className="mt-8 p-4 bg-warning/10 border border-warning/20 rounded-2xl flex items-center gap-3">
                            <AlertTriangle size={16} className="text-warning animate-pulse" />
                            <span className="text-[9px] font-black text-warning uppercase tracking-widest">Cota próxima do limite de faturamento</span>
                        </div>
                    )}
                </motion.div>

                {/* Layer 3: Compliance & SLA */}
                <motion.div variants={itemVariants} className="glass-card !p-8 border-border-glass relative overflow-hidden group">
                    <div className="absolute -top-10 -right-10 opacity-[0.03] rotate-12 group-hover:scale-110 transition-transform duration-1000">
                        <Lock size={200} />
                    </div>

                    <header className="flex items-center gap-4 mb-10 relative z-10">
                        <div className="p-3 bg-accent/10 rounded-2xl border border-accent/20">
                            <ShieldCheck size={20} className="text-accent" />
                        </div>
                        <h3 className="label-caps !text-[11px] !m-0">Compliance & SLA Ledger</h3>
                    </header>

                    <div className="space-y-4 relative z-10">
                        {[
                            { label: 'Uptime Garantido', value: '99.9% / High-Availability' },
                            { label: 'Suporte Técnico', value: 'Platinum 24/7 (SLA 2h)' },
                            { label: 'Residência de Dados', value: 'Brasil (LGPD Compliant)' },
                            { label: 'Backup Forense', value: 'Georedundante (Imutável)' }
                        ].map((m, i) => (
                            <div key={i} className="flex justify-between items-center p-5 bg-white/[0.02] border border-border-glass/30 rounded-2xl group/m hover:bg-white/[0.04] transition-all">
                                <span className="text-[10px] font-black text-text-dim uppercase tracking-widest group-hover:text-accent transition-colors">{m.label}</span>
                                <span className="text-[11px] font-black text-white uppercase tracking-tight">{m.value}</span>
                            </div>
                        ))}
                    </div>

                    <div className="mt-10 p-6 bg-accent/5 border border-accent/10 rounded-[2rem] flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-accent/10 rounded-xl">
                                <Calendar size={18} className="text-accent" />
                            </div>
                            <div>
                                <span className="text-[9px] font-black text-text-dim uppercase tracking-widest block mb-1">Última Revisão</span>
                                <span className="text-[11px] font-black text-white uppercase">{contract.signatureDate}</span>
                            </div>
                        </div>
                        <button className="flex items-center gap-2 text-[10px] font-black text-accent uppercase tracking-widest hover:translate-x-1 transition-transform">
                            Ver PDF <ArrowUpRight size={14} />
                        </button>
                    </div>
                </motion.div>
            </div>

            {/* Layer 4: Audit Trace (Summary) */}
            <motion.div variants={itemVariants} className="glass-card !p-8 border-border-glass">
                <header className="flex justify-between items-center mb-10">
                    <h3 className="label-caps !text-[11px] flex items-center gap-2">
                        <Activity size={14} className="text-primary" /> Recentes Aditivos & Reajustes
                    </h3>
                    <Link href="/audit" className="text-[10px] font-black text-text-dim hover:text-white uppercase tracking-widest transition-colors flex items-center gap-2">
                        Ver Log Completo <ExternalLink size={14} />
                    </Link>
                </header>

                <div className="overflow-hidden rounded-2xl border border-border-glass bg-bg-hover/20">
                    <table className="glass-table w-full">
                        <thead>
                            <tr className="bg-white/[0.02]">
                                <th className="label-caps !text-[9px] py-4 px-6 text-left">Documento / Tipo</th>
                                <th className="label-caps !text-[9px] py-4 px-6 text-left">Data de Registro</th>
                                <th className="label-caps !text-[9px] py-4 px-6 text-left">Resumo da Alteração</th>
                                <th className="label-caps !text-[9px] py-4 px-6 text-right">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border-glass/20">
                            {[
                                { name: 'Aditivo #004 - LGPD Integration', date: '20 Jan 2026', desc: 'Inclusão de cláusulas específicas para processamento de biometria facial.', status: 'SIGNED' },
                                { name: 'Update de Quota - AI Premium', date: '15 Jan 2026', desc: 'Alteração do limite de 50 para 100 análises por competência.', status: 'ACTIVE' },
                                { name: 'Reajuste IPC-A / 2026', date: '01 Jan 2026', desc: 'Reajuste anual de 4.5% aplicado sobre o valor base do plano Enterprise.', status: 'ARCHIVED' }
                            ].map((row, i) => (
                                <tr key={i} className="group/row hover:bg-white/[0.03] transition-colors">
                                    <td className="py-5 px-6">
                                        <div className="flex items-center gap-4">
                                            <FileText size={16} className="text-primary/60 group-hover/row:text-primary transition-colors" />
                                            <span className="text-[11px] font-black text-white uppercase tracking-tight">{row.name}</span>
                                        </div>
                                    </td>
                                    <td className="py-5 px-6">
                                        <span className="text-[10px] font-mono font-bold text-text-dim">{row.date}</span>
                                    </td>
                                    <td className="py-5 px-6">
                                        <p className="text-[10px] font-medium text-text-muted max-w-md leading-relaxed">{row.desc}</p>
                                    </td>
                                    <td className="py-5 px-6 text-right">
                                        <span className={`px-2.5 py-1 rounded-lg border text-[8px] font-black uppercase tracking-widest ${
                                            row.status === 'SIGNED' ? 'border-success/30 text-success bg-success/5' : 
                                            row.status === 'ACTIVE' ? 'border-primary/30 text-primary bg-primary/5' : 
                                            'border-border-glass text-text-dim'
                                        }`}>
                                            {row.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </motion.div>

        </motion.div>
    );
}
