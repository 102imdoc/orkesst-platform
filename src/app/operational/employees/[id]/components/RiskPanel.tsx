'use client'

import { AlertCircle, ShieldAlert, Zap, Search, ChevronRight, Layers, Trash2 } from 'lucide-react'
import { motion } from 'framer-motion'

interface RiskPanelProps {
    risks: any[]
}

export function RiskPanel({ risks }: RiskPanelProps) {
    return (
        <section className="glass-card !p-8 shadow-glow border-border-glass h-full relative overflow-hidden group">
            {/* Background Decorator */}
            <div className="absolute -top-10 -right-10 opacity-[0.03] rotate-12 pointer-events-none group-hover:scale-110 transition-transform duration-[2000ms]">
                <Layers size={240} />
            </div>

            <header className="flex justify-between items-center mb-10 relative z-10">
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-secondary/10 rounded-2xl border border-secondary/20 shadow-glow-secondary/10">
                        <AlertCircle size={22} className="text-secondary" />
                    </div>
                    <div>
                        <h4 className="text-sm font-black text-white uppercase tracking-[0.2em] !m-0 leading-none">Inventário de Riscos</h4>
                        <p className="text-[9px] font-black text-text-dim uppercase tracking-[0.15em] mt-2 flex items-center gap-2">
                            <span className="w-1 h-1 rounded-full bg-secondary/40 animate-pulse"></span> PGR • Matriz de Exposição (NR-01)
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
                            <th className="label-caps !text-[9px] py-4 px-6 text-left">Agente / Fator</th>
                            <th className="label-caps !text-[9px] py-4 px-6 text-left">Classificação</th>
                            <th className="label-caps !text-[9px] py-4 px-6 text-left">Intensidade / Nível</th>
                            <th className="label-caps !text-[9px] py-4 px-6 text-left">Status</th>
                            <th className="w-10"></th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border-glass/30">
                        {risks.length > 0 ? risks.map((risk, idx) => (
                            <tr key={idx} className="group/row hover:bg-white/[0.02] transition-colors">
                                <td className="py-5 px-6">
                                    <div className="flex items-center gap-4">
                                        <div className="p-2 bg-secondary/5 rounded-xl border border-secondary/10 group-hover/row:bg-secondary group-hover/row:text-black transition-all duration-300">
                                            <ShieldAlert size={14} className="text-secondary group-hover/row:text-black" />
                                        </div>
                                        <div className="flex flex-col">
                                            <span className="text-sm font-black text-white tracking-tight uppercase">{risk.agent}</span>
                                            <span className="text-[9px] font-bold text-text-dim uppercase tracking-widest mt-1">{risk.source || 'PROCESSOS'}</span>
                                        </div>
                                    </div>
                                </td>
                                <td className="py-5 px-6">
                                    <div className="flex flex-col">
                                        <span className="text-[10px] font-black text-text-main uppercase tracking-widest mb-1.5">{risk.category || 'TÉCNICO'}</span>
                                        <div className="flex items-center gap-1.5 opacity-40">
                                            <span className="w-1 h-1 rounded-full bg-white"></span>
                                            <span className="text-[8px] font-black text-text-dim uppercase tracking-widest leading-none">NR-15 Anexo 1</span>
                                        </div>
                                    </div>
                                </td>
                                <td className="py-5 px-6">
                                    <div className="flex flex-col gap-2 min-w-[120px]">
                                        <div className="flex justify-between items-center text-[10px] uppercase font-black">
                                            <span className="text-text-dim">Nível de Risco</span>
                                            <span className={risk.level === 'CRITICAL' ? 'text-error' : 'text-secondary'}>{risk.intensity || 'MÉDIO'}</span>
                                        </div>
                                        <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                                            <div 
                                                className={`h-full rounded-full transition-all duration-1000 ${risk.level === 'CRITICAL' ? 'bg-error shadow-glow-error' : 'bg-secondary shadow-glow-secondary'}`}
                                                style={{ width: risk.level === 'CRITICAL' ? '90%' : '45%' }}
                                            ></div>
                                        </div>
                                    </div>
                                </td>
                                <td className="py-5 px-6">
                                    <div className="flex items-center gap-2.5 text-[10px] font-black uppercase tracking-widest text-success">
                                        <div className="w-1.5 h-1.5 rounded-full bg-success shadow-glow-success animate-pulse"></div>
                                        Controlado
                                    </div>
                                </td>
                                <td className="py-5 px-6 text-right">
                                    <button className="p-2 rounded-lg opacity-0 group-hover/row:opacity-100 hover:bg-secondary/20 transition-all">
                                        <ChevronRight size={16} className="text-secondary" />
                                    </button>
                                </td>
                            </tr>
                        )) : (
                            <tr>
                                <td colSpan={5} className="py-20 text-center">
                                    <div className="flex flex-col items-center gap-5 opacity-30">
                                        <Trash2 size={40} className="text-text-dim" />
                                        <div className="text-[10px] font-black text-text-dim uppercase tracking-[0.2em]">Ausência de Riscos Mapeados</div>
                                    </div>
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            <div className="mt-10 p-8 rounded-[2rem] bg-secondary/5 border border-secondary/10 shadow-glow-secondary/5 flex items-center gap-6 group/adv hover:border-secondary/30 transition-all">
                <div className="p-4 bg-secondary/10 rounded-2xl group-hover/adv:rotate-12 transition-transform">
                    <Zap size={28} className="text-secondary" />
                </div>
                <div>
                    <p className="text-[11px] text-text-dim leading-relaxed !m-0 font-medium">
                        A atualização técnica da <span className="text-white font-black bg-white/10 px-1.5 py-0.5 rounded-md">NR-12</span> (Máquinas e Equipamentos) alterou parâmetros de conformidade. 
                        Recomendamos o agendamento de uma <span className="text-white font-black border-b border-secondary/40">Auditória de Campo</span> para validação dos novos controles e eSocial S-2240.
                    </p>
                </div>
            </div>
        </section>
    )
}
