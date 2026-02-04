'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
    ShieldAlert,
    Plus,
    Trash2,
    CheckCircle2,
    AlertTriangle,
    Zap,
    Info,
    ShieldCheck,
    ArrowRight,
    Search,
    Fingerprint,
    Wind,
    Sun,
    Volume2
} from 'lucide-react'

interface GHERiskEditorProps {
    ghe: any
    onSave: (risks: any[]) => void
}

export function GHERiskEditor({ ghe, onSave }: GHERiskEditorProps) {
    const [risks, setRisks] = useState<any[]>(ghe.riscos || [
        { id: '1', category: 'Físico', hazard: 'Ruído Gerado por Maquinário', risk: 'Surdez Programada / Estresse', severity: 'Alto', control: 'EPI: Protetor Auricular' },
        { id: '2', category: 'Químico', hazard: 'Poeira Mineral', risk: 'Pneumoconiose', severity: 'Médio', control: 'EPC: Exaustão Localizada' }
    ])
    const [searchTerm, setSearchTerm] = useState('')

    const hazardLibrary = [
        { category: 'Físico', hazard: 'Calor excessivo', icon: Sun },
        { category: 'Físico', hazard: 'Vibração', icon: Zap },
        { category: 'Químico', hazard: 'Nevas e Fumos', icon: Wind },
    ]

    return (
        <div className="flex flex-col gap-8 h-full">
            <header className="flex justify-between items-end border-b border-white/10 pb-6">
                <div>
                    <div className="flex items-center gap-3 mb-2">
                        <span className="text-[10px] font-black text-error uppercase tracking-[0.2em] px-2 py-0.5 bg-error/10 border border-error/20 rounded">Editor de Exposição</span>
                        <span className="w-1 h-1 rounded-full bg-border-glass"></span>
                        <span className="text-[10px] font-black text-text-dim uppercase tracking-widest">{ghe.name}</span>
                    </div>
                    <h4 className="text-2xl font-black text-white tracking-tighter">Matriz de <span className="text-error">Associação de Riscos</span></h4>
                </div>
                <div className="flex items-center gap-4">
                    <button 
                        className="bg-white/[0.03] border border-white/10 px-6 py-3 rounded-xl text-[10px] font-black text-white uppercase tracking-widest hover:bg-white/10 transition-all flex items-center gap-2"
                        onClick={() => onSave(risks)}
                    >
                        Sincronizar Protocolo <ShieldCheck size={14} className="text-success" />
                    </button>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 flex-1 overflow-hidden">
                {/* Hazard Library Panel */}
                <aside className="lg:col-span-4 flex flex-col gap-6">
                    <div className="p-6 glass-card !bg-white/[0.02] border-white/10">
                        <h5 className="text-[10px] font-black text-white uppercase tracking-[0.2em] mb-4">Livraria de Perigos</h5>
                        <div className="relative group mb-4">
                            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-dim group-focus-within:text-error transition-colors" />
                            <input 
                                type="text"
                                className="w-full bg-white/[0.05] border border-white/10 rounded-xl py-2.5 pl-9 pr-4 text-[11px] font-bold text-white outline-none focus:border-error/40 transition-all"
                                placeholder="Filtrar perigos..."
                                value={searchTerm}
                                onChange={e => setSearchTerm(e.target.value)}
                            />
                        </div>

                        <div className="space-y-2 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                            {hazardLibrary.map((h, idx) => (
                                <button
                                    key={idx}
                                    className="w-full p-4 bg-white/[0.01] border border-white/5 rounded-2xl hover:bg-white/5 hover:border-white/20 transition-all flex items-center justify-between group/h"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="p-2 bg-white/5 rounded-lg group-hover/h:bg-error/10 transition-colors">
                                            <h.icon size={16} className="text-text-dim group-hover/h:text-error" />
                                        </div>
                                        <div className="text-left">
                                            <span className="text-[9px] font-black text-text-dim uppercase tracking-tighter leading-none block">{h.category}</span>
                                            <span className="text-[11px] font-black text-white/80">{h.hazard}</span>
                                        </div>
                                    </div>
                                    <Plus size={14} className="text-text-dim opacity-0 group-hover/h:opacity-100 transition-opacity" />
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="p-6 glass-card !bg-error/5 border-error/20 flex gap-4 items-center">
                        <div className="p-3 bg-error/10 rounded-xl">
                            <AlertTriangle size={20} className="text-error animate-pulse" />
                        </div>
                        <p className="text-[10px] text-text-muted leading-relaxed font-bold">
                            Cada perigo adicionado deve ser acompanhado de sua <span className="text-white">Probabilidade x Severidade</span> para cálculo automático do eSocial.
                        </p>
                    </div>
                </aside>

                {/* Active Risk Association Table */}
                <main className="lg:col-span-8 flex flex-col gap-4">
                    <div className="flex items-center justify-between px-4">
                        <span className="text-[10px] font-black text-text-dim uppercase tracking-widest flex items-center gap-2">
                             <Fingerprint size={12} /> Riscos Ativos no Grupo
                        </span>
                        <span className="text-[10px] font-black text-white tracking-widest">{risks.length} Identificados</span>
                    </div>

                    <div className="space-y-4">
                        <AnimatePresence>
                            {risks.map((risk, idx) => (
                                <motion.div
                                    key={risk.id}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    className="glass-card !p-0 border-white/10 overflow-hidden group/ritem hover:border-error/30 transition-all"
                                >
                                    <div className="flex items-stretch">
                                        <div className={`w-1.5 ${risk.severity === 'Alto' ? 'bg-error' : risk.severity === 'Médio' ? 'bg-warning' : 'bg-success'}`} />
                                        <div className="flex-1 p-6 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                                            <div className="flex items-center gap-5">
                                                <div className="p-3 bg-white/5 rounded-2xl border border-white/10 group-hover/ritem:rotate-6 transition-transform">
                                                    <ShieldAlert size={20} className={risk.severity === 'Alto' ? 'text-error' : 'text-text-dim'} />
                                                </div>
                                                <div>
                                                    <div className="flex items-center gap-2 mb-1">
                                                        <span className="text-[8px] font-black text-error uppercase tracking-[0.2em]">{risk.category}</span>
                                                        <span className="w-1 h-1 rounded-full bg-border-glass"></span>
                                                        <span className="text-[8px] font-bold text-text-dim uppercase">{risk.hazard}</span>
                                                    </div>
                                                    <h6 className="text-sm font-black text-white uppercase tracking-tight">{risk.risk}</h6>
                                                </div>
                                            </div>

                                            <div className="flex items-center justify-end gap-10">
                                                <div className="flex flex-col items-end">
                                                    <span className="text-[8px] font-black text-text-dim uppercase tracking-widest mb-1 leading-none">Status de Mitigação</span>
                                                    <div className="flex items-center gap-2 px-3 py-1 bg-white/5 rounded-full border border-white/10">
                                                        <ShieldCheck size={10} className="text-success" />
                                                        <span className="text-[10px] font-black text-white uppercase tracking-tight">{risk.control}</span>
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-4">
                                                    <button className="p-2 text-text-dim hover:text-white transition-colors">
                                                        <Trash2 size={16} />
                                                    </button>
                                                    <div className="p-1 px-3 bg-error/10 border border-error/20 rounded-lg">
                                                        <span className="text-[9px] font-black text-error uppercase">{risk.severity}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>

                        <button className="w-full py-10 glass-card !bg-white/[0.01] border-dashed border-white/10 flex flex-col items-center justify-center gap-4 group/add transition-all hover:bg-white/[0.03]">
                            <div className="p-4 bg-white/5 rounded-full group-hover/add:scale-110 transition-transform">
                                <Plus size={24} className="text-text-dim group-hover:text-error" />
                            </div>
                            <span className="text-[10px] font-black text-text-dim uppercase tracking-[0.4em]">Anexar Novo Perigo ao GHE</span>
                        </button>
                    </div>
                </main>
            </div>
        </div>
    )
}
