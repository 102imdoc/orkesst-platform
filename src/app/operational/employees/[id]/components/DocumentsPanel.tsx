'use client'

import { FileText, Download, Eye, Clock, CheckCircle2, ChevronRight, Files, ShieldCheck, Search } from 'lucide-react'
import { motion } from 'framer-motion'

interface DocumentsPanelProps {
    documents: any[]
}

export function DocumentsPanel({ documents }: DocumentsPanelProps) {
    return (
        <section className="glass-card !p-8 shadow-glow border-border-glass h-full relative overflow-hidden group">
            {/* Background Decorator */}
            <div className="absolute -top-10 -right-10 opacity-[0.03] rotate-12 pointer-events-none group-hover:scale-110 transition-transform duration-[2000ms]">
                <Files size={240} />
            </div>

            <header className="flex justify-between items-center mb-10 relative z-10">
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-secondary/10 rounded-2xl border border-secondary/20 shadow-glow-secondary/10">
                        <FileText size={22} className="text-secondary" />
                    </div>
                    <div>
                        <h4 className="text-sm font-black text-white uppercase tracking-[0.2em] !m-0 leading-none">Ativos Legais & SST</h4>
                        <p className="text-[9px] font-black text-text-dim uppercase tracking-[0.15em] mt-2 flex items-center gap-2">
                            <span className="w-1 h-1 rounded-full bg-secondary/40 animate-pulse"></span> Dossiê Eletrônico • Repositório Auditável
                        </p>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <button className="p-2.5 hover:bg-white/5 rounded-xl border border-border-glass/50 transition-all shadow-inner group/search">
                        <Search size={14} className="text-text-dim group-hover/search:text-secondary" />
                    </button>
                </div>
            </header>
            
            <div className="overflow-x-auto relative z-10">
                <table className="glass-table w-full">
                    <thead>
                        <tr>
                            <th className="label-caps !text-[9px] py-4 px-6 text-left">Documento</th>
                            <th className="label-caps !text-[9px] py-4 px-6 text-left">Tamanho / Versão</th>
                            <th className="label-caps !text-[9px] py-4 px-6 text-left">Emissão</th>
                            <th className="label-caps !text-[9px] py-4 px-6 text-left">Vulnerabilidade</th>
                            <th className="w-10"></th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border-glass/30">
                        {documents.length > 0 ? documents.map((doc, idx) => (
                            <tr key={idx} className="group/row hover:bg-white/[0.02] transition-colors">
                                <td className="py-5 px-6">
                                    <div className="flex items-center gap-4">
                                        <div className="p-2 bg-secondary/5 rounded-xl border border-secondary/10 group-hover/row:bg-secondary group-hover/row:text-black transition-all duration-300">
                                            <FileText size={14} className="text-secondary group-hover/row:text-black" />
                                        </div>
                                        <div className="flex flex-col">
                                            <span className="text-sm font-black text-white tracking-tight uppercase hover:text-secondary cursor-pointer transition-colors">{doc.name}</span>
                                            <span className="text-[9px] font-bold text-text-dim uppercase tracking-widest mt-1">Ref: {doc.id.substr(0, 8).toUpperCase()}</span>
                                        </div>
                                    </div>
                                </td>
                                <td className="py-5 px-6">
                                    <div className="flex flex-col">
                                        <span className="text-[10px] font-black text-white uppercase tracking-widest mb-1.5">{doc.size || '1.2 MB'}</span>
                                        <div className="flex items-center gap-1.5 opacity-40">
                                            <span className="w-1 h-1 rounded-full bg-white"></span>
                                            <span className="text-[8px] font-black text-text-dim uppercase tracking-widest leading-none">v1.0 • Finalizado</span>
                                        </div>
                                    </div>
                                </td>
                                <td className="py-5 px-6">
                                    <div className="flex items-center gap-2.5 text-[11px] font-mono font-bold text-text-muted">
                                        <div className="w-1.5 h-1.5 rounded-full bg-success/40"></div>
                                        {new Date(doc.date).toLocaleDateString('pt-BR')}
                                    </div>
                                </td>
                                <td className="py-5 px-6">
                                    <div className="flex items-center gap-2.5 text-[10px] font-black uppercase tracking-widest text-success">
                                        <div className="w-1.5 h-1.5 rounded-full bg-success shadow-glow-success"></div>
                                        {doc.status || 'CONFORME'}
                                    </div>
                                </td>
                                <td className="py-5 px-6 text-right">
                                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover/row:opacity-100 transition-all">
                                        <button className="p-2 rounded-lg hover:bg-white/5 transition-all">
                                            <Eye size={16} className="text-text-dim" />
                                        </button>
                                        <button className="p-2 rounded-lg hover:bg-secondary/20 transition-all">
                                            <Download size={16} className="text-secondary" />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        )) : (
                            <tr>
                                <td colSpan={5} className="py-20 text-center">
                                    <div className="flex flex-col items-center gap-5 opacity-30">
                                        <Files size={40} className="text-text-dim" />
                                        <div className="text-[10px] font-black text-text-dim uppercase tracking-[0.2em]">Repositório Vazio</div>
                                    </div>
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            <footer className="mt-10 pt-8 border-t border-border-glass/30 flex justify-between items-center relative z-10">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-secondary/10 rounded-xl border border-secondary/20">
                        <ShieldCheck size={16} className="text-secondary" />
                    </div>
                    <p className="text-[10px] font-bold text-text-dim !m-0">Custódia digital garantida por <span className="text-white font-black">ShieldCheck Engine</span></p>
                </div>
                <button className="bg-bg-hover px-4 py-2 rounded-2xl border border-border-glass/50 flex items-center gap-3 group hover:border-secondary/30 cursor-pointer transition-all">
                    <span className="text-[9px] font-black text-white uppercase tracking-widest">Acessar Dossiê Completo</span>
                    <ChevronRight size={14} className="text-text-dim group-hover:translate-x-1 transition-transform" />
                </button>
            </footer>
        </section>
    )
}
