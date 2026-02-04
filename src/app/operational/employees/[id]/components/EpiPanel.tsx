'use client'

import { HardHat, ShieldCheck, ClipboardCheck, History, Search, ChevronRight, Package, Truck } from 'lucide-react'
import { motion } from 'framer-motion'

interface EpiPanelProps {
    evidence: {
        epis: any[]
    }
}

export function EpiPanel({ evidence }: EpiPanelProps) {
    const requiredEpis = [
        { id: 1, name: 'Protetor Auricular', ca: '15.221', status: 'OK' },
        { id: 2, name: 'Bota de Segurança', ca: '42.330', status: 'EXPIRED' },
        { id: 3, name: 'Luva de Raspa', ca: '10.500', status: 'PENDING' }
    ]

    return (
        <section className="glass-card !p-8 shadow-glow border-border-glass h-full relative overflow-hidden group">
            {/* Background Decorator */}
            <div className="absolute -top-10 -right-10 opacity-[0.03] rotate-12 pointer-events-none group-hover:scale-110 transition-transform duration-[2000ms]">
                <Package size={240} />
            </div>

            <header className="flex justify-between items-center mb-10 relative z-10">
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-secondary/10 rounded-2xl border border-secondary/20 shadow-glow-secondary/10">
                        <HardHat size={22} className="text-secondary" />
                    </div>
                    <div>
                        <h4 className="text-sm font-black text-white uppercase tracking-[0.2em] !m-0 leading-none">Gestão de EPIs</h4>
                        <p className="text-[9px] font-black text-text-dim uppercase tracking-[0.15em] mt-2 flex items-center gap-2">
                            <span className="w-1 h-1 rounded-full bg-secondary/40 animate-pulse"></span> Conformidade NR-06 • S-2240
                        </p>
                    </div>
                </div>
            </header>
            
            <div className="grid grid-cols-1 xl:grid-cols-[1fr,1.5fr] gap-12 relative z-10">
                {/* Column 1: Required EPIs */}
                <div className="space-y-6">
                    <h5 className="label-caps !text-[10px] mb-6 flex items-center gap-2">
                        <Package size={14} className="text-secondary" /> Exigências GHE (NR-06)
                    </h5>
                    
                    <div className="grid grid-cols-1 gap-4">
                        {requiredEpis.map((epi) => (
                            <div key={epi.id} className="p-5 rounded-2xl bg-bg-hover/30 border border-border-glass/40 flex items-center justify-between group hover:border-secondary transition-all cursor-default">
                                <div className="flex items-center gap-4">
                                    <div className={`p-2.5 rounded-xl transition-all ${
                                        epi.status === 'OK' ? 'bg-success/10 text-success' : 'bg-error/10 text-error'
                                    }`}>
                                        <ShieldCheck size={16} />
                                    </div>
                                    <div>
                                        <div className="text-sm font-black text-white leading-none tracking-tight">{epi.name}</div>
                                        <div className="text-[9px] font-black text-text-dim uppercase tracking-widest mt-1.5 opacity-60">C.A: {epi.ca}</div>
                                    </div>
                                </div>
                                <div className={`px-2.5 py-1 rounded-lg border text-[8px] font-black uppercase tracking-widest ${
                                    epi.status === 'OK' ? 'border-success/30 text-success bg-success/5' : 'border-error/30 text-error bg-error/5'
                                }`}>
                                    {epi.status}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Column 2: Delivery History */}
                <div>
                    <h5 className="label-caps !text-[10px] mb-6 flex items-center gap-2">
                        <History size={14} className="text-secondary" /> Histórico de Entregas Forense
                    </h5>
                    
                    <div className="overflow-hidden rounded-2xl border border-border-glass bg-bg-hover/20">
                        <table className="glass-table w-full">
                            <thead>
                                <tr className="bg-white/[0.02]">
                                    <th className="label-caps !text-[9px] py-4 px-6 text-left">Equipamento</th>
                                    <th className="label-caps !text-[9px] py-4 px-6 text-left">Data</th>
                                    <th className="label-caps !text-[9px] py-4 px-6 text-left">Protocolo Biométrico</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border-glass/20">
                                {evidence?.epis?.length > 0 ? evidence.epis.map((log, idx) => (
                                    <tr key={idx} className="group/row hover:bg-white/[0.03] transition-colors">
                                        <td className="py-4 px-6">
                                            <div className="flex flex-col">
                                                <span className="text-xs font-black text-white uppercase tracking-tight">{log.epiName}</span>
                                                <span className="text-[9px] font-bold text-text-dim uppercase mt-1">C.A {log.caNumber}</span>
                                            </div>
                                        </td>
                                        <td className="py-4 px-6">
                                            <span className="text-[10px] font-mono font-bold text-text-muted">{new Date(log.deliveryDate).toLocaleDateString('pt-BR')}</span>
                                        </td>
                                        <td className="py-4 px-6">
                                            <div className="flex items-center gap-2 text-[10px] font-black text-success uppercase tracking-widest">
                                                <ClipboardCheck size={12} />
                                                Assinado
                                            </div>
                                        </td>
                                    </tr>
                                )) : (
                                    <tr>
                                        <td colSpan={3} className="py-12 text-center text-text-dim text-[10px] font-black uppercase tracking-widest opacity-30">
                                            Aguardando carga inicial de evidências.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            <footer className="mt-12 p-8 rounded-[2rem] bg-secondary/5 border border-secondary/10 shadow-glow-secondary/5 flex items-center justify-between group/audit hover:border-secondary/30 transition-all">
                <div className="flex items-center gap-6">
                    <div className="p-4 bg-secondary/10 rounded-2xl group-hover/audit:rotate-6 transition-transform">
                        <Truck size={24} className="text-secondary" />
                    </div>
                    <div>
                        <h6 className="text-[11px] font-black text-white uppercase tracking-[0.22em] mb-1.5 leading-none">Vigilância de Substituição</h6>
                        <p className="text-[10px] text-text-dim !m-0 font-medium">O algoritmo de durabilidade estima que a bota de segurança deve ser substituída em <span className="text-secondary font-black">15 dias</span>.</p>
                    </div>
                </div>
                <button className="flex items-center gap-2 py-3 px-6 rounded-xl bg-secondary text-black text-[10px] font-black uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-glow-secondary/40">
                    Solicitar <ChevronRight size={14} />
                </button>
            </footer>
        </section>
    )
}
