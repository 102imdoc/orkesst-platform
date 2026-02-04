'use client'

import { MapPin, Briefcase, Building2, UserCircle, Search, ChevronRight, Fingerprint, Activity } from 'lucide-react'
import { motion } from 'framer-motion'

interface OperationalContextProps {
    data: {
        unidadeName: string
        setorName: string
        postoName: string
        gheName: string
    }
}

export function OperationalContext({ data }: OperationalContextProps) {
    const contextMap = [
        { label: 'Unidade Operacional', value: data.unidadeName || 'Matriz Central', icon: Building2, color: 'primary' },
        { label: 'Setor / Departamento', value: data.setorName || 'Engenharia Operacional', icon: MapPin, color: 'secondary' },
        { label: 'Posto de Trabalho', value: data.postoName || 'Técnico de Campo Senior', icon: Briefcase, color: 'primary' },
        { label: 'Grupo de Exposição (GHE)', value: data.gheName || 'GHE-A1.0 (Ruído/Químico)', icon: Fingerprint, color: 'secondary' }
    ]

    return (
        <section className="glass-card !p-8 shadow-glow border-border-glass h-full relative overflow-hidden group">
            {/* Background Decorator */}
            <div className="absolute -top-10 -right-10 opacity-[0.03] rotate-12 pointer-events-none group-hover:scale-110 transition-transform duration-[2000ms]">
                <Activity size={240} />
            </div>

            <header className="flex justify-between items-center mb-10 relative z-10">
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-primary/10 rounded-2xl border border-primary/20 shadow-glow-primary/10">
                        <UserCircle size={22} className="text-primary" />
                    </div>
                    <div>
                        <h4 className="text-sm font-black text-white uppercase tracking-[0.2em] !m-0 leading-none">Contexto Estrutural</h4>
                        <p className="text-[9px] font-black text-text-dim uppercase tracking-[0.15em] mt-2 flex items-center gap-2">
                            <span className="w-1 h-1 rounded-full bg-primary/40 animate-pulse"></span> Engenharia de Postos • Matriz Ativa
                        </p>
                    </div>
                </div>
            </header>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
                {contextMap.map((item, idx) => (
                    <div key={idx} className="p-6 rounded-[2rem] bg-bg-hover/30 border border-border-glass/40 group/item hover:border-primary/40 hover:bg-primary-glow/5 transition-all shadow-inner">
                        <div className="flex items-start gap-5">
                            <div className={`p-4 rounded-2xl border transition-all ${
                                item.color === 'primary' 
                                ? 'bg-primary/10 border-primary/20 text-primary group-hover/item:bg-primary group-hover/item:text-black' 
                                : 'bg-secondary/10 border-secondary/20 text-secondary group-hover/item:bg-secondary group-hover/item:text-black'
                            }`}>
                                <item.icon size={20} />
                            </div>
                            <div className="flex-1">
                                <p className="text-[10px] font-black text-text-dim uppercase tracking-[0.15em] mb-2">{item.label}</p>
                                <h5 className="text-sm font-black text-white uppercase tracking-tight leading-tight">{item.value}</h5>
                                
                                <div className="mt-4 flex items-center gap-2">
                                    <div className="h-0.5 flex-1 bg-border-glass/30 overflow-hidden">
                                        <div className={`h-full opacity-40 ${item.color === 'primary' ? 'bg-primary' : 'bg-secondary'}`} style={{ width: '100%' }}></div>
                                    </div>
                                    <span className="text-[8px] font-mono font-bold text-text-dim uppercase tracking-widest">Verificado</span>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <footer className="mt-10 pt-8 border-t border-border-glass/30 flex justify-between items-center relative z-10">
                <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-success shadow-glow-success animate-pulse"></div>
                    <p className="text-[10px] font-bold text-white uppercase tracking-widest">Sincronização em Tempo Real Ativa</p>
                </div>
                <button className="flex items-center gap-2 text-[9px] font-black text-text-dim hover:text-white uppercase tracking-widest transition-colors">
                    Histórico de Alocações <ChevronRight size={14} />
                </button>
            </footer>
        </section>
    )
}
