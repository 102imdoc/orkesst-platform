'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
    Dna,
    Wind,
    Sun,
    Maximize,
    Settings,
    Activity,
    ShieldAlert,
    Save,
    Plus,
    Trash2,
    Cpu,
    Zap,
    AlertTriangle,
    CheckCircle2,
    Info,
    Fingerprint,
    ArrowRight,
    Database,
    Binary
} from 'lucide-react'

interface WorkstationEditorProps {
    posto: any
    onSave: (data: any) => void
}

export function WorkstationEditor({ posto, onSave }: WorkstationEditorProps) {
    const [activeTab, setActiveTab] = useState<'env' | 'machines' | 'activities'>('env')
    const [formData, setFormData] = useState({
        floorType: posto.floorType || '',
        lighting: posto.lighting || '',
        ventilation: posto.ventilation || '',
        description: posto.description || '',
        activities: posto.activities || [],
        machines: posto.machines || []
    })

    const tabs = [
        { id: 'env', label: 'Ambiente (NR-17)', icon: Sun },
        { id: 'machines', label: 'Máquinas (NR-12)', icon: Settings },
        { id: 'activities', label: 'Atividades Técnicas', icon: Activity },
    ]

    return (
        <div className="glass-card !p-0 border-white/10 shadow-glow-white/5 relative overflow-hidden group/editor">
            {/* Background Decorator */}
            <div className="absolute -right-10 -bottom-10 opacity-[0.03] rotate-12 group-hover/editor:scale-110 transition-transform duration-[2000ms]">
                <Dna size={300} />
            </div>

            <header className="p-8 border-b border-white/10 flex justify-between items-center bg-white/[0.02] relative z-10">
                <div className="flex items-center gap-5">
                    <div className="p-3 bg-secondary/20 rounded-2xl border border-secondary/40 shadow-glow-secondary/20">
                        <Cpu size={26} className="text-secondary" />
                    </div>
                    <div>
                        <h4 className="text-xl font-black text-white tracking-tighter leading-none mb-2">Engenharia do Posto: <span className="text-secondary">{posto.name}</span></h4>
                        <div className="flex items-center gap-3">
                            <span className="text-[9px] font-black text-secondary/70 uppercase tracking-[0.2em]">DNA Técnico Operacional</span>
                            <span className="w-1 h-1 rounded-full bg-border-glass"></span>
                            <div className="flex items-center gap-1.5">
                                <Binary size={10} className="text-text-dim" />
                                <span className="text-[8px] font-mono text-text-dim">UUID: {posto.id || 'AUTO-GEN'}</span>
                            </div>
                        </div>
                    </div>
                </div>
                <button 
                    className="flex items-center gap-3 bg-secondary text-black px-8 py-3.5 rounded-2xl hover:bg-white hover:scale-105 active:scale-95 transition-all shadow-glow-secondary font-black uppercase text-[10px] tracking-widest"
                    onClick={() => onSave(formData)}
                >
                    <Save size={18} /> Salvar Matriz Técnica
                </button>
            </header>

            <div className="flex flex-col md:flex-row min-h-[600px] relative z-10">
                <nav className="w-full md:w-72 border-r border-white/10 bg-black/20 p-6 flex flex-col gap-3">
                    <p className="text-[9px] font-black text-text-dim uppercase tracking-[0.2em] mb-4 px-2">Modódulos de Inspeção</p>
                    {tabs.map(tab => (
                        <button
                            key={tab.id}
                            className={`flex items-center justify-between w-full px-5 py-4 rounded-2xl transition-all group/tab ${activeTab === tab.id ? 'bg-secondary text-black shadow-glow-secondary' : 'hover:bg-white/5 text-text-dim hover:text-white'}`}
                            onClick={() => setActiveTab(tab.id as any)}
                        >
                            <div className="flex items-center gap-4">
                                <tab.icon size={18} />
                                <span className="text-[10px] font-black uppercase tracking-widest">{tab.label}</span>
                            </div>
                            <ArrowRight size={14} className={`transition-transform ${activeTab === tab.id ? 'translate-x-0' : '-translate-x-4 opacity-0 group-hover/tab:translate-x-0 group-hover/tab:opacity-100'}`} />
                        </button>
                    ))}

                    <div className="mt-auto p-5 glass-card !bg-white/[0.02] border-white/5 rounded-3xl">
                        <div className="flex items-center gap-2 mb-3">
                            <Zap size={12} className="text-secondary animate-pulse" />
                            <span className="text-[8px] font-black text-secondary uppercase">Status de Conformidade</span>
                        </div>
                        <div className="flex items-center gap-2 text-[10px] font-bold text-white mb-2">
                            <CheckCircle2 size={12} className="text-success" />
                            Sincronizado eSocial
                        </div>
                        <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                            <div className="h-full bg-secondary w-[85%] shadow-glow-secondary"></div>
                        </div>
                    </div>
                </nav>

                <main className="flex-1 p-10 bg-black/10">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.3 }}
                            className="h-full"
                        >
                            {activeTab === 'env' && (
                                <div className="space-y-10">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                        <div className="space-y-3">
                                            <label className="text-[10px] font-black text-text-dim uppercase tracking-widest flex items-center gap-2">
                                                <Maximize size={14} className="text-secondary" /> Tipo de Pavimentação
                                            </label>
                                            <input
                                                type="text"
                                                className="w-full bg-white/[0.03] border border-white/10 rounded-2xl p-4 text-sm text-white focus:border-secondary transition-colors outline-none h-14"
                                                placeholder="Ex: Concreto usinado com acabamento vítreo"
                                                value={formData.floorType}
                                                onChange={e => setFormData({ ...formData, floorType: e.target.value })}
                                            />
                                        </div>
                                        <div className="space-y-3">
                                            <label className="text-[10px] font-black text-text-dim uppercase tracking-widest flex items-center gap-2">
                                                <Sun size={14} className="text-secondary" /> Luminosidade (Lux/M²)
                                            </label>
                                            <input
                                                type="text"
                                                className="w-full bg-white/[0.03] border border-white/10 rounded-2xl p-4 text-sm text-white focus:border-secondary transition-colors outline-none h-14"
                                                placeholder="Ex: 500 Lux - LED Direcional"
                                                value={formData.lighting}
                                                onChange={e => setFormData({ ...formData, lighting: e.target.value })}
                                            />
                                        </div>
                                        <div className="space-y-3 md:col-span-2">
                                            <label className="text-[10px] font-black text-text-dim uppercase tracking-widest flex items-center gap-2">
                                                <Wind size={14} className="text-secondary" /> Dinâmica de Ventilação
                                            </label>
                                            <input
                                                type="text"
                                                className="w-full bg-white/[0.03] border border-white/10 rounded-2xl p-4 text-sm text-white focus:border-secondary transition-colors outline-none h-14"
                                                placeholder="Ex: Ar Forçado Central / Renovação Natural via Claraboia"
                                                value={formData.ventilation}
                                                onChange={e => setFormData({ ...formData, ventilation: e.target.value })}
                                            />
                                        </div>
                                    </div>

                                    <div className="p-8 glass-card !bg-white/[0.02] border-dashed border-white/10 flex gap-6 items-center group/hint">
                                        <div className="p-4 bg-white/5 rounded-2xl group-hover/hint:rotate-12 transition-transform">
                                            <Info size={24} className="text-text-dim" />
                                        </div>
                                        <p className="text-xs text-text-muted leading-relaxed font-bold">
                                            Estes parâmetros influenciam diretamente o cálculo de <span className="text-white">Conforto Térmico e Ergonomia (NR-17)</span>. 
                                            Certifique-se de que os dados foram coletados via dosimetria/luxímetro calibrado.
                                        </p>
                                    </div>
                                </div>
                            )}

                            {activeTab === 'machines' && (
                                <div className="space-y-8">
                                    <div className="flex justify-between items-center px-4">
                                        <div>
                                            <h5 className="text-lg font-black text-white uppercase tracking-tight">Inventário NR-12</h5>
                                            <p className="text-[9px] font-black text-text-dim uppercase tracking-widest mt-1">Sincronizado com Matriz de Perigos</p>
                                        </div>
                                        <button className="flex items-center gap-2 bg-white/[0.03] border border-white/10 px-4 py-2 rounded-xl text-[9px] font-black text-white uppercase tracking-widest hover:bg-secondary hover:text-black transition-all">
                                            <Plus size={14} /> Registrar Equipamento
                                        </button>
                                    </div>

                                    <div className="grid grid-cols-1 gap-4">
                                        {formData.machines.length === 0 ? (
                                            <div className="flex flex-col items-center justify-center py-24 glass-card !bg-white/[0.01] border-dashed border-white/10 gap-4 opacity-40">
                                                <Database size={40} className="text-text-dim" />
                                                <p className="text-[10px] font-black uppercase tracking-[0.2em]">Córtex de Máquinas Vazio</p>
                                            </div>
                                        ) : (
                                            formData.machines.map((m: any, i: number) => (
                                                <div key={i} className="glass-card !p-5 border-white/5 hover:border-secondary/30 transition-all flex items-center justify-between group/machine">
                                                    <div className="flex items-center gap-5">
                                                        <div className="p-3 bg-white/5 rounded-2xl">
                                                            <Settings size={20} className="text-text-dim" />
                                                        </div>
                                                        <div>
                                                            <strong className="text-sm font-black text-white tracking-tight leading-none block mb-1">{m.name}</strong>
                                                            <span className="text-[9px] font-black text-text-dim uppercase tracking-widest">{m.type}</span>
                                                        </div>
                                                    </div>
                                                    <div className="flex items-center gap-6">
                                                        {m.priority === 'HIGH' && (
                                                            <div className="flex items-center gap-2 px-3 py-1 bg-error/10 border border-error/20 rounded-full">
                                                                <AlertTriangle size={12} className="text-error animate-pulse" />
                                                                <span className="text-[8px] font-black text-error uppercase">Risco Elevado</span>
                                                            </div>
                                                        )}
                                                        <button className="p-2.5 text-text-dim hover:text-error transition-colors">
                                                            <Trash2 size={16} />
                                                        </button>
                                                    </div>
                                                </div>
                                            ))
                                        )}
                                    </div>
                                </div>
                            )}

                            {activeTab === 'activities' && (
                                <div className="space-y-8 h-full flex flex-col">
                                    <div className="space-y-4">
                                        <label className="text-sm font-black text-white uppercase tracking-tight flex items-center gap-3">
                                            <Fingerprint size={18} className="text-secondary" /> Descritivo de Processo Operacional
                                        </label>
                                        <div className="relative group/area">
                                            <textarea
                                                className="w-full bg-white/[0.03] border border-white/10 rounded-[2.5rem] p-10 text-base text-white/80 focus:border-secondary transition-all outline-none resize-none min-h-[400px] leading-relaxed font-medium shadow-inner"
                                                placeholder="Especifique minuciosamente o ciclo de trabalho, ferramentas utilizadas e esforço físico aplicado..."
                                                value={formData.description}
                                                onChange={e => setFormData({ ...formData, description: e.target.value })}
                                            />
                                            <div className="absolute top-8 right-8 p-3 bg-secondary/10 rounded-2xl border border-secondary/20 shadow-glow-secondary/10">
                                                <Activity size={20} className="text-secondary animate-pulse" />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="mt-auto p-8 glass-card !bg-secondary/[0.03] border-secondary/20 flex gap-6 items-center">
                                        <div className="p-4 bg-secondary/10 rounded-2xl">
                                            <Zap size={28} className="text-secondary" />
                                        </div>
                                        <div>
                                            <p className="text-xs text-text-muted leading-relaxed font-bold">
                                                A <span className="text-white">Rede Neural Orkesst</span> processará este texto para validar heurísticas de agrupamento de GHE e preencher automaticamente a Matriz de Riscos Técnica (ART).
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </motion.div>
                    </AnimatePresence>
                </main>
            </div>

            <style jsx global>{`
                .shadow-glow-secondary {
                    box-shadow: 0 0 25px -5px rgba(234, 179, 8, 0.4);
                }
            `}</style>
        </div>
    )
}
