'use client'

import React from 'react'
import { FileText, Calendar, Shield, AlertTriangle, CheckCircle, Info, Download, Fingerprint, Activity } from 'lucide-react'
import { motion } from 'framer-motion'

interface DossierViewerProps {
    dossier: any
}

const containerVars = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
        opacity: 1, 
        y: 0,
        transition: {
            staggerChildren: 0.1
        }
    }
}

const itemVars = {
    hidden: { opacity: 0, x: -10 },
    visible: { opacity: 1, x: 0 }
}

export const DossierViewer: React.FC<DossierViewerProps> = ({ dossier }) => {
    if (!dossier) return null

    const { employee, timeline, evidence, legalAssets, metadata } = dossier

    return (
        <motion.div 
            className="dossier-viewer flex flex-col gap-10"
            variants={containerVars}
            initial="hidden"
            animate="visible"
        >
            {/* Header: Identity & Status */}
            <header className="glass-card flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 shadow-glow">
                <div className="flex items-center gap-5">
                    <div className="identity-badge bg-primary-glow/20 p-4 rounded-2xl shadow-glow-primary/20 border border-primary/20">
                        <Fingerprint className="text-primary" size={32} />
                    </div>
                    <div>
                        <h1 className="text-3xl font-black text-white tracking-tighter !m-0">{metadata.title}</h1>
                        <p className="text-[10px] text-text-dim mt-2 flex items-center gap-2 font-black uppercase tracking-widest">
                            <Info size={12} className="text-primary" /> ID: {employee.id} <span className="text-border-glass">|</span> REV: {metadata.version || '1.0'}
                        </p>
                    </div>
                </div>
                <div className="flex flex-col items-end gap-3 text-right">
                    <span className="pill pill-success px-6 py-2 text-[10px] font-black shadow-glow-success">
                        {metadata.status}
                    </span>
                    <p className="text-[9px] text-text-dim uppercase font-black tracking-widest bg-bg-hover px-2 py-1 rounded border border-border-glass" suppressHydrationWarning>
                        Timestamp: {new Date(metadata.generatedAt).toISOString()}
                    </p>
                </div>
            </header>

            {/* Core Data Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <motion.div variants={itemVars} className="glass-card transition-all hover:bg-white/[0.03]">
                    <span className="label-caps mb-4 block text-primary">Informações do Titular</span>
                    <div className="space-y-2">
                        <p className="text-2xl font-black text-white tracking-tight">{employee.name}</p>
                        <p className="text-xs font-bold text-text-muted uppercase tracking-widest">Documento: <span className="text-text-main font-mono">{employee.cpf}</span></p>
                    </div>
                </motion.div>
                <motion.div variants={itemVars} className="glass-card transition-all hover:bg-white/[0.03]">
                    <span className="label-caps mb-4 block text-secondary">Vínculo Contratual</span>
                    <div className="space-y-2">
                        <p className="text-2xl font-black text-white tracking-tight">{employee.company}</p>
                        <p className="text-xs font-bold text-text-muted uppercase tracking-widest">Status: <span className="text-success font-black">Ativo na Operação</span></p>
                    </div>
                </motion.div>
            </div>

            {/* Occupational Timeline */}
            <motion.section variants={itemVars} className="glass-card">
                <div className="flex items-center gap-3 mb-10">
                    <div className="p-2 bg-primary/10 rounded-lg">
                        <Calendar size={20} className="text-primary" />
                    </div>
                    <h3 className="section-title text-xl font-black uppercase tracking-tight">
                        Histórico Técnico de Exposição (GHE)
                    </h3>
                </div>

                <div className="timeline-flow space-y-12 relative pl-10">
                    <div className="absolute left-[9px] top-4 bottom-4 w-0.5 bg-border-glass"></div>
                    
                    {timeline.map((period: any, idx: number) => (
                        <div key={idx} className="timeline-period relative">
                            <span className="absolute -left-[37px] top-2 w-5 h-5 rounded-full bg-bg-main border-[3px] border-primary shadow-glow-primary"></span>
                            <div className="period-content bg-bg-hover/30 p-8 rounded-2xl border border-border-glass hover:border-primary/40 transition-all hover:bg-bg-hover/50">
                                <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
                                    <h4 className="font-black text-white text-2xl tracking-tighter">{period.period}</h4>
                                    <span className="pill bg-bg-card border border-border-glass text-[9px] font-black shadow-glow">Sincro eSocial Activo</span>
                                </header>
                                
                                <div className="flex items-center gap-4 mb-8 p-4 bg-bg-card/50 rounded-xl border border-border-glass">
                                    <Activity className="text-secondary" size={20} />
                                    <p className="text-sm font-bold text-text-muted uppercase tracking-widest">
                                        Grupo Homogêneo: <span className="text-secondary font-black text-xl ml-2 tracking-tight">{period.ghe}</span>
                                    </p>
                                </div>
                                
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {/* Risks */}
                                    <div className="risk-container bg-error/5 border border-error/10 p-5 rounded-xl">
                                        <p className="label-caps mb-4 text-error opacity-70">Agentes de Risco Identificados</p>
                                        {period.risks.length > 0 ? (
                                            <div className="space-y-3">
                                                {period.risks.map((r: any, rIdx: number) => (
                                                    <div key={rIdx} className="flex justify-between items-center text-xs bg-bg-card/30 p-3 rounded-lg border border-error/5">
                                                        <span className="text-white font-black uppercase tracking-tight">{r.agent}</span>
                                                        <span className="pill pill-error !py-0.5 !text-[9px]">Severidade: {r.severity}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        ) : (
                                            <p className="text-xs italic opacity-40 font-bold">Ausente de riscos normatizados</p>
                                        )}
                                    </div>

                                    {/* EPIs */}
                                    <div className="epi-container bg-primary/5 border border-primary/10 p-5 rounded-xl">
                                        <p className="label-caps mb-4 text-primary opacity-70">Medidas de Proteção (EPC/EPI)</p>
                                        <div className="flex gap-2 flex-wrap">
                                            {period.epiRequirements.map((epi: string, eIdx: number) => (
                                                <span key={eIdx} className="pill bg-primary/10 text-primary border border-primary/20 text-[10px] font-black">
                                                    {epi}
                                                </span>
                                            ))}
                                            {period.epiRequirements.length === 0 && <p className="text-xs italic opacity-40 font-bold">Nenhum requisito ativo</p>}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </motion.section>

            {/* Evidence Block */}
            <motion.section variants={itemVars} className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                <div className="evidence-card glass-card !p-8 shadow-glow-primary/5">
                    <div className="flex items-center gap-3 mb-8">
                        <div className="p-2 bg-primary/10 rounded-lg">
                            <Activity size={20} className="text-primary" />
                        </div>
                        <h3 className="text-lg font-black uppercase tracking-tight">Saúde Ocupacional (ASO)</h3>
                    </div>
                    <div className="space-y-4">
                        {evidence.asos.map((aso: any, idx: number) => (
                            <div key={idx} className="flex justify-between items-center bg-bg-hover/50 p-5 rounded-2xl border border-border-glass hover:bg-bg-hover transition-all">
                                <div>
                                    <p className="text-sm font-black text-white uppercase tracking-tight">{aso.type}</p>
                                    <time className="text-[10px] text-text-dim font-bold uppercase tracking-widest mt-1 block">Realizado em: {new Date(aso.date).toLocaleDateString()}</time>
                                </div>
                                <span className={`pill ${aso.result === 'APTO' ? 'pill-success' : 'pill-error'} px-4 py-1.5 shadow-glow`}>
                                    {aso.result}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="evidence-card glass-card !p-8 shadow-glow-secondary/5">
                    <div className="flex items-center gap-3 mb-8">
                        <div className="p-2 bg-secondary/10 rounded-lg">
                            <Shield size={20} className="text-secondary" />
                        </div>
                        <h3 className="text-lg font-black uppercase tracking-tight">Trilha de Entrega de EPI</h3>
                    </div>
                    <div className="space-y-4">
                         {evidence.epis.map((epi: any, idx: number) => (
                            <div key={idx} className="bg-bg-hover/50 p-5 rounded-2xl border border-border-glass flex justify-between items-center group cursor-default hover:bg-bg-hover transition-all">
                                <div>
                                    <p className="text-sm font-black text-white uppercase tracking-tight">{epi.epi}</p>
                                    <p className="text-[10px] text-text-dim font-medium mt-1">
                                        CA Certificado: <span className="text-secondary font-black">{epi.ca}</span> <span className="mx-2 opacity-20">|</span> 
                                        Entrega: <span className="text-text-main font-bold">{new Date(epi.deliveryDate).toLocaleDateString()}</span>
                                    </p>
                                </div>
                                <div className="p-2 bg-success/10 rounded-full">
                                    <CheckCircle size={18} className="text-success shadow-glow-success" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </motion.section>

            {/* Compliance Assets */}
            <motion.section variants={itemVars}>
                <div className="assets-grid glass-card !bg-amber-500/5 !border-amber-500/20 shadow-glow-warning/10 relative overflow-hidden group">
                    <div className="absolute -top-10 -right-10 p-20 opacity-[0.03] group-hover:opacity-[0.05] transition-opacity">
                        <Shield className="text-amber-500" size={240} />
                    </div>
                    <div className="flex items-center gap-3 mb-10 relative z-10">
                        <div className="p-2 bg-amber-500/10 rounded-lg">
                            <AlertTriangle size={20} className="text-amber-500" />
                        </div>
                        <h3 className="text-lg font-black text-amber-500 uppercase tracking-tight">
                            Dossiê Probatório (Legal Assets Imutáveis)
                        </h3>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
                        {legalAssets.map((asset: any, idx: number) => (
                            <div key={idx} className="asset-btn p-6 bg-bg-card border border-amber-500/10 rounded-2xl flex flex-col items-center justify-center text-center group/btn hover:border-amber-500/40 hover:bg-amber-500/10 transition-all shadow-glow">
                                <FileText className="text-amber-500 mb-4 opacity-40 group-hover/btn:opacity-100 transition-opacity" size={32} />
                                <p className="font-black text-amber-500 text-sm mb-1 uppercase tracking-tight">{asset.docType}</p>
                                <p className="text-[10px] text-amber-400 font-bold opacity-60 uppercase tracking-widest">v{asset.version} • {asset.status}</p>
                                <div className="mt-6 flex items-center gap-2 text-[9px] font-black text-amber-500 opacity-0 group-hover/btn:opacity-100 transition-all transform translate-y-2 group-hover/btn:translate-y-0 uppercase tracking-widest">
                                    <Download size={14} /> Baixar Ativo Legal
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </motion.section>
        </motion.div>
    )
}
