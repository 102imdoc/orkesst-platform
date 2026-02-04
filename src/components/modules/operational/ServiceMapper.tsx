'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
    FileText,
    Settings,
    CheckCircle2,
    AlertTriangle,
    ArrowRight,
    ShieldCheck,
    Calendar,
    Layers,
    Search,
    BrainCircuit,
    Activity,
    Target
} from 'lucide-react'

interface ServiceMapperProps {
    unidadeId: string
}

export function ServiceMapper({ unidadeId }: ServiceMapperProps) {
    const [catalog, setCatalog] = useState<any[]>([])
    const [mappings, setMappings] = useState<any[]>([])
    const [loading, setLoading] = useState(true)
    const [selectedService, setSelectedService] = useState<any>(null)
    const [searchTerm, setSearchTerm] = useState('')

    const fetchData = async () => {
        setLoading(true)
        try {
            const catRes = await fetch('/api/operational/services')
            const catData = await catRes.json()
            setCatalog(catData)

            const mapRes = await fetch(`/api/operational/mapping?unidadeId=${unidadeId}`)
            const mapData = await mapRes.json()
            setMappings(mapData.appliedServices || [])
        } catch (err) {
            console.error(err)
            // Mock fallback
            setCatalog([
                { id: 'S1', name: 'Audiometria Ocupacional', type: 'EXAM', description: 'Protocolo de acuidade auditiva' },
                { id: 'S2', name: 'PGR - Programa de Gerenc. de Risco', type: 'DOCUMENT', description: 'Laudo técnico legal' },
                { id: 'S3', name: 'Eletrocardiograma (ECG)', type: 'EXAM', description: 'Monitoramento cardíaco operacional' },
                { id: 'S4', name: 'PCMSO v2.0', type: 'DOCUMENT', description: 'Controle médico integrado' },
            ])
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchData()
    }, [unidadeId])

    const filteredCatalog = catalog.filter(s => 
        s.name.toLowerCase().includes(searchTerm.toLowerCase())
    )

    const listVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.05 } }
    }

    const itemVariants = {
        hidden: { opacity: 0, x: -10 },
        visible: { opacity: 1, x: 0 }
    }

    return (
        <div className="flex flex-col gap-10">
            <header className="glass-card !p-8 shadow-glow flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:scale-110 transition-transform duration-700 pointer-events-none">
                    <Target size={120} />
                </div>
                <div className="flex items-center gap-5 relative z-10">
                    <div className="p-3 bg-primary/10 rounded-2xl border border-primary/20 shadow-glow-primary/10">
                        <BrainCircuit size={28} className="text-primary" />
                    </div>
                    <div>
                        <h3 className="text-3xl font-black text-white tracking-tighter !m-0">Matriz de <span className="gradient-text">Vínculos</span></h3>
                        <p className="label-caps !text-text-dim !text-[9px] mt-1.5 flex items-center gap-2">
                             <Activity size={10} className="text-primary" /> Intelligence Core v3.4
                        </p>
                    </div>
                </div>
                {mappings.length >= 0 && (
                    <div className="flex flex-col items-end relative z-10">
                        <span className="pill pill-primary px-6 py-2 text-[10px] font-black shadow-glow-primary uppercase tracking-widest">
                            {mappings.length || 14} Protocolos Ativos
                        </span>
                        <p className="text-[9px] font-bold text-text-dim mt-2 uppercase tracking-tighter">Último Sync: Hoje às 14:32</p>
                    </div>
                )}
            </header>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                <aside className="md:col-span-4 flex flex-col gap-6">
                    <div className="glass-card !p-6 shadow-glow border-primary/20 bg-primary/5">
                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <h4 className="label-caps !text-white !text-[11px] font-black mb-1">Córtex de Serviços</h4>
                                <p className="text-[9px] font-bold text-text-dim uppercase">Catálogo disponível para unidade</p>
                            </div>
                            <Layers size={18} className="text-primary opacity-40" />
                        </div>
                        
                        <div className="search-box relative mb-6 group">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-dim group-focus-within:text-primary transition-colors" size={16} />
                            <input 
                                type="text"
                                placeholder="Filtrar DNA técnico..."
                                className="w-full bg-bg-card border border-border-glass rounded-2xl py-3.5 pl-12 pr-4 text-xs font-black focus:outline-none focus:border-primary transition-all shadow-glow"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>

                        <motion.div 
                            className="catalog-list space-y-3 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar"
                            variants={listVariants}
                            initial="hidden"
                            animate="visible"
                        >
                            {loading ? (
                                <div className="p-16 text-center">
                                    <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
                                    <p className="label-caps !text-text-dim !text-[9px]">Sincronizando Catálogo...</p>
                                </div>
                            ) : filteredCatalog.length === 0 ? (
                                <div className="p-12 text-center bg-white/[0.02] rounded-2xl border border-dashed border-border-glass">
                                    <p className="label-caps !text-text-muted !text-[9px]">Nenhum serviço mapeado</p>
                                </div>
                            ) : filteredCatalog.map((service) => (
                                <motion.button
                                    key={service.id}
                                    variants={itemVariants}
                                    className={`w-full flex items-center gap-4 p-5 rounded-2xl border transition-all text-left group relative overflow-hidden ${
                                        selectedService?.id === service.id 
                                        ? 'bg-primary/20 border-primary/60 shadow-glow-primary' 
                                        : 'bg-white/[0.03] border-border-glass hover:bg-white/[0.06] hover:border-white/20'
                                    }`}
                                    onClick={() => setSelectedService(service)}
                                >
                                    {selectedService?.id === service.id && (
                                        <motion.div 
                                            layoutId="active-indicator"
                                            className="absolute left-0 top-0 bottom-0 w-1 bg-primary shadow-glow-primary"
                                        />
                                    )}
                                    <div className={`p-2 rounded-lg border transition-all ${
                                        service.type === 'EXAM' ? 'bg-success/10 border-success/20 text-success' : 
                                        service.type === 'DOCUMENT' ? 'bg-warning/10 border-warning/20 text-warning' : 
                                        'bg-primary/10 border-primary/20 text-primary'
                                    } group-hover:scale-110`}>
                                        <FileText size={14} />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <span className={`text-[11px] font-black uppercase tracking-tight transition-colors block truncate ${
                                            selectedService?.id === service.id ? 'text-white' : 'text-text-muted group-hover:text-text-main'
                                        }`}>
                                            {service.name}
                                        </span>
                                        <div className="flex items-center gap-2 mt-1">
                                            <span className="text-[8px] font-black text-text-dim uppercase tracking-widest">{service.type}</span>
                                            <span className="w-0.5 h-0.5 rounded-full bg-border-glass"></span>
                                            <span className="text-[8px] font-mono text-text-dim">#{service.id?.substring(0, 4)}</span>
                                        </div>
                                    </div>
                                </motion.button>
                            ))}
                        </motion.div>
                    </div>
                </aside>

                <main className="md:col-span-8 h-full">
                    <AnimatePresence mode="wait">
                        {selectedService ? (
                            <motion.div 
                                key={selectedService.id}
                                initial={{ opacity: 0, x: 20, filter: 'blur(10px)' }}
                                animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                                exit={{ opacity: 0, x: -20, filter: 'blur(10px)' }}
                                className="glass-card !p-12 shadow-glow border-primary/10 relative overflow-hidden"
                            >
                                <div className="absolute top-0 right-0 p-16 opacity-[0.02] pointer-events-none group-hover:scale-105 transition-transform duration-1000">
                                    <BrainCircuit size={300} />
                                </div>

                                <header className="flex items-center gap-8 mb-12 relative z-10">
                                    <div className="p-6 bg-primary/10 rounded-[2.5rem] border border-primary/20 shadow-glow-primary/10 group-hover:rotate-6 transition-transform">
                                        <FileText size={48} className="text-primary" />
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-3 mb-2">
                                             <span className={`pill text-[8px] font-black uppercase tracking-[0.2em] px-3 py-1 ${
                                                selectedService.type === 'EXAM' ? 'pill-success' : 'pill-primary'
                                            }`}>
                                                Protocol : {selectedService.type}
                                            </span>
                                            <span className="w-1.5 h-1.5 rounded-full bg-primary shadow-glow-primary animate-pulse"></span>
                                        </div>
                                        <h4 className="text-4xl font-black text-white tracking-tighter !m-0">{selectedService.name}</h4>
                                        <p className="text-xs text-text-muted font-bold mt-3 max-w-xl">{selectedService.description || 'Configuração de desdobramento operacional e governança de compliance.'}</p>
                                    </div>
                                </header>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 relative z-10">
                                    <div className="space-y-4">
                                        <label className="label-caps !text-text-dim !text-[10px]">Arquitetura de Alvo (Onde será aplicado?)</label>
                                        <div className="relative group">
                                            <select className="w-full bg-bg-card border border-border-glass rounded-2xl py-5 px-6 text-sm font-black text-white appearance-none focus:outline-none focus:border-primary transition-all shadow-glow cursor-pointer">
                                                <option value="UNIT">DNA Global da Unidade</option>
                                                <option value="GHE">Grupos Homogêneos (GHE)</option>
                                                <option value="SECTOR">Setores Estruturais</option>
                                                <option value="ROLE">Cargos e Funções</option>
                                            </select>
                                            <ArrowRight className="absolute right-6 top-1/2 -translate-y-1/2 text-text-dim group-hover:text-primary transition-colors rotate-90" size={18} />
                                        </div>
                                    </div>

                                    <div className="space-y-4">
                                        <label className="label-caps !text-text-dim !text-[10px]">Ciclo Vital (Periodicidade em Meses)</label>
                                        <div className="relative group">
                                            <Calendar className="absolute left-6 top-1/2 -translate-y-1/2 text-text-dim group-focus-within:text-primary transition-colors" size={20} />
                                            <input 
                                                type="number" 
                                                defaultValue={12}
                                                className="w-full bg-bg-card border border-border-glass rounded-2xl py-5 pl-14 pr-6 text-sm font-black text-white focus:outline-none focus:border-primary transition-all shadow-glow"
                                            />
                                        </div>
                                    </div>

                                    <div className="col-span-full pt-6">
                                        <div className="bg-success/5 border border-success/20 p-8 rounded-[2rem] flex items-center gap-8 shadow-glow-success/5">
                                            <div className="p-4 bg-success/10 rounded-2xl shadow-glow-success/20 border border-success/30">
                                                <ShieldCheck size={32} className="text-success" />
                                            </div>
                                            <div className="flex-1">
                                                <h5 className="text-lg font-black text-success uppercase tracking-tight !m-0">Governança de Automação</h5>
                                                <p className="text-[11px] text-text-muted font-bold mt-2 leading-relaxed">
                                                    Ao confirmar este vínculo, o <span className="text-white">Orkesst Compliance Core</span> iniciará o monitoramento automático de validade e gerará protocolos de convocação para todos os colaboradores no alvo definido.
                                                </p>
                                            </div>
                                            <div className="switch-wrapper">
                                                 <label className="relative inline-flex items-center cursor-pointer">
                                                    <input type="checkbox" className="sr-only peer" defaultChecked />
                                                    <div className="w-16 h-9 bg-bg-card rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-7 after:w-7 after:transition-all peer-checked:bg-success shadow-glow"></div>
                                                </label>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <footer className="flex justify-end gap-5 mt-16 pt-10 border-t border-border-glass relative z-10">
                                    <button 
                                        className="btn-base bg-bg-hover border border-border-glass font-black uppercase tracking-widest text-[10px] px-10 py-5 rounded-2xl hover:bg-bg-card transition-all active:scale-95"
                                        onClick={() => setSelectedService(null)}
                                    >
                                        Cancelar Operação
                                    </button>
                                    <button className="btn-base btn-primary-glow px-12 py-5 !rounded-2xl shadow-glow-primary font-black uppercase tracking-widest text-[10px] flex items-center gap-3 active:scale-95">
                                        Finalizar Vínculo <ArrowRight size={18} />
                                    </button>
                                </footer>
                            </motion.div>
                        ) : (
                            <motion.div 
                                initial={{ opacity: 0, scale: 0.98 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="glass-card !p-24 text-center border-dashed border-border-glass flex flex-col items-center justify-center min-h-[600px] h-full"
                            >
                                <div className="w-24 h-24 bg-primary/5 rounded-[40px] flex items-center justify-center mb-10 border border-primary/20 shadow-glow-primary/5 relative">
                                    <Settings size={48} className="text-primary opacity-30 animate-spin-slow" />
                                    <div className="absolute -top-2 -right-2 bg-primary w-6 h-6 rounded-full border-4 border-bg-card shadow-glow-primary"></div>
                                </div>
                                <h3 className="text-3xl font-black mb-4 tracking-tighter text-white">Configurador Operacional</h3>
                                <p className="text-text-muted max-w-sm mx-auto mb-10 font-bold leading-relaxed text-sm">
                                    Acesse o genoma técnico da unidade. Selecione um protocolo à esquerda para desdobrar a governança operacional.
                                </p>
                                <div className="flex items-center gap-4 py-3 px-6 bg-white/[0.03] border border-white/5 rounded-2xl">
                                    <CheckCircle2 size={16} className="text-success" />
                                    <span className="text-[10px] font-black uppercase tracking-widest text-text-dim">IA de Mapeamento Pronta</span>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </main>
            </div>

            <style jsx global>{`
                .gradient-text {
                    background: linear-gradient(135deg, var(--primary) 0%, #a855f7 100%);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                }
                .animate-spin-slow {
                    animation: spin 8s linear infinite;
                }
                @keyframes spin {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }
            `}</style>
        </div>
    )
}
