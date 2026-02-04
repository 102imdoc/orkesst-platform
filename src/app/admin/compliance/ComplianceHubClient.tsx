'use client'

import React from 'react'
import { Search, ShieldCheck, FileSearch, AlertTriangle } from 'lucide-react'
import { DossierViewer } from '@/components/modules/audit/DossierViewer'
import { AuditTimeline } from '@/components/modules/audit/AuditTimeline'

interface ComplianceHubClientProps {
    employeeId?: string
    logs: any[]
    dossier: any
    error: string | null
}

export function ComplianceHubClient({ employeeId, logs, dossier, error }: ComplianceHubClientProps) {
    return (
        <div className="compliance-hub-container p-8 max-w-[1600px] mx-auto animate-in">
            <header className="page-header flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-8 pb-10 border-b border-border-glass">
                <div className="header-content">
                    <div className="flex items-center gap-3 mb-3">
                        <div className="p-2 bg-secondary-glow rounded-lg shadow-glow-secondary">
                            <ShieldCheck className="text-secondary" size={24} />
                        </div>
                        <span className="label-caps !text-secondary">Governança SST & Defesa</span>
                    </div>
                    <h1 className="text-5xl font-black gradient-text tracking-tighter !m-0">Compliance Hub</h1>
                    <p className="text-text-muted mt-3 max-w-xl font-medium">
                        Central de inteligência para auditoria e defesa jurídica. 
                        Dados imutáveis e trilhas de auditoria em conformidade normativa (NRs).
                    </p>
                </div>

                <div className="header-actions w-full md:w-auto">
                    <form action="/admin/compliance" method="GET" className="flex flex-col sm:flex-row gap-4">
                        <div className="search-input-wrapper relative group">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-dim group-focus-within:text-primary transition-colors" size={18} />
                            <input 
                                type="text" 
                                name="employeeId"
                                placeholder="ID do Colaborador (ex: maria-silva)" 
                                defaultValue={employeeId}
                                className="w-full sm:w-[320px] bg-bg-hover border border-border-glass rounded-2xl py-4 pl-12 pr-4 text-sm font-bold placeholder:text-text-dim focus:outline-none focus:border-primary focus:bg-bg-card transition-all shadow-glow"
                            />
                        </div>
                        <button type="submit" className="btn-base btn-primary-glow px-8 py-4 !rounded-2xl shadow-glow-primary">
                            <FileSearch size={18} /> Reconstruir Dossiê
                        </button>
                    </form>
                </div>
            </header>

            <div className="main-grid grid grid-cols-1 lg:grid-cols-12 gap-10">
                <div className="lg:col-span-8">
                    <section className="section-container">
                        <div className="section-header flex items-center justify-between mb-8">
                            <h2 className="text-xl font-black flex items-center gap-3 uppercase tracking-tight">
                                <FileSearch className="text-secondary" size={20} />
                                Visualizador de Dossiê Legal (Imutável)
                            </h2>
                            {employeeId && !error && (
                                <span className="pill pill-success shadow-glow-success">Escudo de Defesa Ativo</span>
                            )}
                        </div>
                        
                        {employeeId ? (
                            error ? (
                                <div className="p-8 glass-card border-error/20 bg-error/5 text-error flex items-center gap-6">
                                    <div className="p-4 bg-error/10 rounded-2xl">
                                        <AlertTriangle size={32} />
                                    </div>
                                    <div>
                                        <p className="text-lg font-black uppercase tracking-widest">Protocolo de Recuperação Falhou</p>
                                        <p className="text-sm opacity-80 mt-1 font-medium">{error}</p>
                                    </div>
                                </div>
                            ) : (
                                <DossierViewer dossier={dossier} />
                            )
                        ) : (
                            <div className="empty-state-card glass-card p-24 text-center border-dashed border-border-glass flex flex-col items-center">
                                <div className="w-24 h-24 bg-bg-hover rounded-[40px] flex items-center justify-center mb-8 border border-border-glass shadow-glow">
                                    <ShieldCheck size={48} className="text-text-dim opacity-30" />
                                </div>
                                <h3 className="text-2xl font-black mb-3 tracking-tight">Pronto para Reconstrução</h3>
                                <p className="text-text-dim max-w-sm mx-auto mb-10 font-bold leading-relaxed">
                                    Insira o identificador para reconstruir a linha do tempo técnica e os ativos de segurança do trabalho.
                                </p>
                                <div className="bg-primary/5 text-primary px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest inline-flex items-center gap-3 border border-primary/10 shadow-glow-primary/5">
                                    <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                                    <span>Trial sugerido: <code className="text-white font-mono lowercase">maria-silva</code></span>
                                </div>
                            </div>
                        )}
                    </section>
                </div>

                <div className="lg:col-span-4">
                    <div className="sidebar-section glass-card !p-0 sticky top-12 overflow-hidden">
                        <header className="p-6 border-b border-border-glass flex items-center justify-between">
                            <div>
                                <h2 className="text-lg font-black uppercase tracking-tight">Logs de Governança</h2>
                                <p className="text-[10px] text-text-dim font-black uppercase tracking-widest mt-1">Monitoramento Real-time</p>
                            </div>
                            <div className="flex items-center gap-2 bg-secondary-glow/20 px-3 py-1.5 rounded-full border border-secondary/20">
                                <span className="w-2 h-2 rounded-full bg-secondary shadow-glow-secondary animate-pulse"></span>
                                <span className="text-[9px] font-black text-secondary uppercase tracking-widest">Live</span>
                            </div>
                        </header>
                        
                        <div className="p-6">
                            <AuditTimeline logs={logs} />
                            
                            <button className="w-full mt-8 btn-base bg-bg-hover border border-border-glass font-black uppercase tracking-widest text-xs py-4 !rounded-xl hover:bg-bg-card transition-all">
                                Protocolo Completo de Auditoria
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
