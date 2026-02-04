'use client'

import { Stethoscope, Calendar, AlertCircle, Clock, Search, ChevronRight, Activity, ClipboardList } from 'lucide-react'
import { motion } from 'framer-motion'

interface ExamsPanelProps {
    exams: any[]
}

export function ExamsPanel({ exams }: ExamsPanelProps) {
    return (
        <section className="glass-card !p-8 shadow-glow border-border-glass h-full relative overflow-hidden group">
            {/* Background Decorator */}
            <div className="absolute -top-10 -right-10 opacity-[0.03] rotate-12 pointer-events-none group-hover:scale-110 transition-transform duration-[2000ms]">
                <Activity size={240} />
            </div>

            <header className="flex justify-between items-center mb-10 relative z-10">
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-primary/10 rounded-2xl border border-primary/20 shadow-glow-primary/10">
                        <Stethoscope size={22} className="text-primary" />
                    </div>
                    <div>
                        <h4 className="text-sm font-black text-white uppercase tracking-[0.2em] !m-0 leading-none">Monitoramento Clínico</h4>
                        <p className="text-[9px] font-black text-text-dim uppercase tracking-[0.15em] mt-2 flex items-center gap-2">
                            <span className="w-1 h-1 rounded-full bg-primary/40 animate-pulse"></span> NR-07 • Protocolo de Vigilância
                        </p>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <div className="px-4 py-1.5 rounded-full bg-white/5 border border-border-glass font-mono text-[9px] font-bold text-text-dim hover:text-white transition-colors cursor-help">
                        GHE-A1.0
                    </div>
                    <button className="p-2.5 hover:bg-white/5 rounded-xl border border-border-glass/50 transition-all shadow-inner group/search">
                        <Search size={14} className="text-text-dim group-hover/search:text-primary" />
                    </button>
                </div>
            </header>
            
            <div className="overflow-x-auto relative z-10">
                <table className="glass-table w-full">
                    <thead>
                        <tr>
                            <th className="label-caps !text-[9px] py-4 px-6 text-left">Indicador</th>
                            <th className="label-caps !text-[9px] py-4 px-6 text-left">Tipo / Natureza</th>
                            <th className="label-caps !text-[9px] py-4 px-6 text-left">Última Realização</th>
                            <th className="label-caps !text-[9px] py-4 px-6 text-left">Vencimento</th>
                            <th className="w-10"></th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border-glass/30">
                        {exams.length > 0 ? exams.map((exam, idx) => (
                            <tr key={idx} className="group/row hover:bg-white/[0.02] transition-colors">
                                <td className="py-5 px-6">
                                    <div className="flex items-center gap-4">
                                        <div className="p-2 bg-primary/5 rounded-xl border border-primary/10 group-hover/row:bg-primary group-hover/row:text-black transition-all duration-300">
                                            <ClipboardList size={14} className="text-primary group-hover/row:text-black" />
                                        </div>
                                        <div className="flex flex-col">
                                            <span className="text-sm font-black text-white tracking-tight uppercase">{exam.name}</span>
                                            <span className="text-[9px] font-bold text-text-dim uppercase tracking-widest mt-1">Ref: {exam.code || 'SERIE-7'}</span>
                                        </div>
                                    </div>
                                </td>
                                <td className="py-5 px-6">
                                    <div className="flex flex-col">
                                        <span className="text-[10px] font-black text-secondary uppercase tracking-widest mb-1.5">Ocupacional</span>
                                        <div className="flex items-center gap-1.5 opacity-40">
                                            <span className="w-1 h-1 rounded-full bg-white"></span>
                                            <span className="text-[8px] font-black text-text-dim uppercase tracking-widest leading-none">Análise NR-07</span>
                                        </div>
                                    </div>
                                </td>
                                <td className="py-5 px-6">
                                    <div className="flex items-center gap-2.5 text-[11px] font-mono font-bold text-text-muted">
                                        <div className="w-1.5 h-1.5 rounded-full bg-success/40"></div>
                                        {new Date(exam.lastDate).toLocaleDateString('pt-BR')}
                                    </div>
                                </td>
                                <td className="py-5 px-6">
                                    <div className="flex flex-col gap-2">
                                        <div className="flex items-center gap-2 text-[11px] font-mono font-bold text-white">
                                            <Calendar size={12} className="text-primary/70" />
                                            {new Date(exam.nextDate).toLocaleDateString('pt-BR')}
                                        </div>
                                        <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                                            <div className="h-full bg-primary/40 w-3/4 rounded-full"></div>
                                        </div>
                                    </div>
                                </td>
                                <td className="py-5 px-6 text-right">
                                    <button className="p-2 rounded-lg opacity-0 group-hover/row:opacity-100 hover:bg-primary/20 transition-all">
                                        <ChevronRight size={16} className="text-primary" />
                                    </button>
                                </td>
                            </tr>
                        )) : (
                            <tr>
                                <td colSpan={5} className="py-20 text-center">
                                    <div className="flex flex-col items-center gap-5 opacity-30">
                                        <Activity size={40} className="text-text-dim animate-pulse" />
                                        <div className="text-[10px] font-black text-text-dim uppercase tracking-[0.2em]">Cadeia de Vigilância Vazia</div>
                                    </div>
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            <footer className="mt-10 pt-8 border-t border-border-glass/30 flex justify-between items-center relative z-10">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-success/10 rounded-xl border border-success/20">
                        <Clock size={16} className="text-success" />
                    </div>
                    <p className="text-[10px] font-bold text-text-dim !m-0">Próxima janela de exames em <span className="text-white font-black">MARÇO/2026</span></p>
                </div>
                <div className="bg-bg-hover px-4 py-2 rounded-2xl border border-border-glass/50 flex items-center gap-3 group hover:border-primary/30 cursor-pointer transition-all">
                    <AlertCircle size={14} className="text-primary" />
                    <span className="text-[9px] font-black text-white uppercase tracking-widest">Protocolo de Segurança Ativo</span>
                </div>
            </footer>
        </section>
    )
}
