'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { GHEManager } from '@/components/modules/operational/GHEManager'
import { ServiceMapper } from '@/components/modules/operational/ServiceMapper'
import { GHEAdvisor } from '@/components/modules/operational/GHEAdvisor'
import { RiskMatrixDashboard } from '@/components/modules/operational/RiskMatrixDashboard'
import { GHERiskEditor } from '@/components/modules/operational/GHERiskEditor'
import {
    Network,
    BrainCircuit,
    ArrowLeftRight,
    Database,
    Binary,
    Activity,
    ShieldCheck,
    ShieldAlert,
    Workflow
} from 'lucide-react'

type TabType = 'ghe' | 'mapping' | 'risk'

export default function MappingPage() {
    const [activeTab, setActiveTab] = useState<TabType>('risk')
    const [selectedGhe, setSelectedGhe] = useState<any>(null)

    // Mock unidadeId - No futuro virá de um seletor global ou contexto
    const unidadeId = 'unit_mock_001'

    return (
        <div className="flex flex-col gap-10 p-8 max-w-[1700px] mx-auto min-h-screen pb-24 relative">
            {/* Aesthetic Background */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-secondary/5 blur-[120px] rounded-full -z-10 pointer-events-none"></div>

            <header className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8 pb-10 border-b border-border-glass">
                <motion.div 
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    className="header-left"
                >
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-secondary/10 rounded-lg border border-secondary/20 shadow-glow-secondary/10">
                            <Binary className="text-secondary" size={20} />
                        </div>
                        <span className="label-caps !text-secondary !text-[9px]">Operational Engineering / Protocol OP-3</span>
                    </div>
                    <h1 className="text-5xl font-black text-white tracking-tighter !m-0">
                        Inteligência de <span className="gradient-text-secondary">Serviços</span>
                    </h1>
                    <p className="text-[11px] font-black text-text-dim uppercase tracking-[0.3em] mt-4 flex items-center gap-3">
                        <span className="w-1.5 h-1.5 rounded-full bg-secondary shadow-glow-secondary animate-pulse"></span>
                        Desdobramento Técnico e Arquitetura de Exposição
                    </p>
                </motion.div>

                <motion.div 
                    initial={{ x: 20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    className="flex items-center gap-4 w-full md:w-auto"
                >
                    {selectedGhe && activeTab === 'ghe' && (
                        <button 
                            onClick={() => setSelectedGhe(null)}
                            className="btn-base bg-white/[0.03] border border-white/10 font-black uppercase tracking-widest text-[10px] px-8 py-5 rounded-2xl hover:bg-bg-card transition-all flex items-center gap-3 active:scale-95"
                        >
                            <ArrowLeftRight size={16} className="text-error" /> Voltar para Lista
                        </button>
                    )}
                    <button className="btn-base bg-bg-hover border border-border-glass font-black uppercase tracking-widest text-[10px] px-8 py-5 rounded-2xl hover:bg-bg-card transition-all flex items-center gap-3 active:scale-95">
                        <Activity size={16} className="text-secondary" /> Logs de Alteração
                    </button>
                    <button className="btn-base btn-secondary-glow px-10 py-5 !rounded-2xl shadow-glow-secondary font-black uppercase tracking-widest text-[10px] active:scale-95">
                        <Database size={16} /> Exportar Matriz
                    </button>
                </motion.div>
            </header>

            <nav className="flex p-2 bg-bg-hover/50 rounded-[2rem] border border-border-glass w-fit mb-4">
                {[
                    { id: 'risk', label: 'Matriz de Riscos', icon: ShieldAlert, color: 'error' },
                    { id: 'mapping', label: 'Matriz de Serviços', icon: BrainCircuit, color: 'primary' },
                    { id: 'ghe', label: 'Gestão de GHE', icon: Network, color: 'secondary' }
                ].map((tab) => (
                    <button
                        key={tab.id}
                        className={`flex items-center gap-3 px-10 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${
                            activeTab === tab.id 
                            ? `bg-${tab.color}/10 text-${tab.color} border border-${tab.color}/30 shadow-glow-${tab.color}/10` 
                            : 'text-text-dim hover:text-white hover:bg-white/5 border border-transparent'
                        }`}
                        onClick={() => {
                            setActiveTab(tab.id as TabType)
                            if (tab.id !== 'ghe') setSelectedGhe(null)
                        }}
                    >
                        <tab.icon size={18} /> {tab.label}
                    </button>
                ))}
            </nav>

            <main className="min-h-[600px]">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                    <div className="lg:col-span-8">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={`${activeTab}-${selectedGhe?.id || 'none'}`}
                                initial={{ opacity: 0, y: 10, filter: 'blur(10px)' }}
                                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                                exit={{ opacity: 0, y: -10, filter: 'blur(10px)' }}
                                transition={{ duration: 0.4, ease: 'easeOut' }}
                            >
                                {activeTab === 'risk' ? (
                                    <RiskMatrixDashboard unidadeId={unidadeId} />
                                ) : activeTab === 'mapping' ? (
                                    <ServiceMapper unidadeId={unidadeId} />
                                ) : selectedGhe ? (
                                    <GHERiskEditor ghe={selectedGhe} onSave={() => setSelectedGhe(null)} />
                                ) : (
                                    <GHEManager unidadeId={unidadeId} onEdit={setSelectedGhe} />
                                )}
                            </motion.div>
                        </AnimatePresence>
                    </div>
                    <aside className="lg:col-span-4 self-start">
                        <div className="sticky top-12 space-y-8">
                             <div className="glass-card !bg-secondary/5 border-secondary/20 !p-8 relative overflow-hidden group">
                                <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:scale-110 transition-transform duration-700">
                                    <ShieldCheck size={120} />
                                </div>
                                <h4 className="label-caps !text-secondary !text-[10px] mb-2">Compliance Health</h4>
                                <div className="flex items-end gap-4">
                                    <span className="text-4xl font-black text-white tracking-tighter">94%</span>
                                    <span className="text-[10px] font-bold text-success uppercase mb-1.5 flex items-center gap-1">
                                        <Activity size={10} /> +2.4% este mês
                                    </span>
                                </div>
                                <div className="mt-6 w-full h-1.5 bg-bg-card rounded-full overflow-hidden border border-border-glass">
                                    <motion.div 
                                        initial={{ width: 0 }}
                                        animate={{ width: '94%' }}
                                        className="h-full bg-secondary shadow-glow-secondary"
                                    />
                                </div>
                             </div>
                             <GHEAdvisor unidadeId={unidadeId} />
                        </div>
                    </aside>
                </div>
            </main>

            <style jsx global>{`
                .gradient-text-secondary {
                    background: linear-gradient(135deg, var(--secondary) 0%, #00f2fe 100%);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                }
            `}</style>
        </div>
    )
}
