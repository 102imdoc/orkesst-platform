'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
    Plus, 
    Search, 
    Trash2, 
    ChevronRight, 
    Layers, 
    ShieldCheck, 
    AlertCircle, 
    Copy, 
    Info, 
    LayoutGrid, 
    Users,
    MoreVertical,
    ShieldAlert,
    Box,
    FileText,
    History,
    ArrowRight,
    Zap
} from 'lucide-react'

interface GHEManagerProps {
    unidadeId: string
    onEdit?: (ghe: any) => void
}

export function GHEManager({ unidadeId, onEdit }: GHEManagerProps) {
    const [ghes, setGhes] = useState<any[]>([])
    const [loading, setLoading] = useState(true)
    const [showCreate, setShowCreate] = useState(false)
    const [newGhe, setNewGhe] = useState({ name: '', description: '' })
    const [searchTerm, setSearchTerm] = useState('')

    const fetchGhes = async () => {
        setLoading(true)
        try {
            const res = await fetch(`/api/operational/mapping?unidadeId=${unidadeId}`)
            const data = await res.json()
            setGhes(data.ghes || [])
        } catch (err) {
            console.error(err)
            // Mock de fallback para demonstração High-Fidelity
            setGhes([
                { id: '1', name: 'Administrativo Central', description: 'Logística e gestão de backoffice', employeeCount: 12, riskLevel: 'Baixo', lastAudit: '2024-01-15' },
                { id: '2', name: 'Operação de Logística', description: 'Carga, descarga e movimentação interna', employeeCount: 45, riskLevel: 'Médio', lastAudit: '2024-02-01' },
                { id: '3', name: 'Manutenção Pesada', description: 'Engenharia de precisão e reparos mecânicos', employeeCount: 8, riskLevel: 'Alto', lastAudit: '2024-02-10' },
            ])
        } finally {
            setLoading(false)
        }
    }

    const handleCreate = async (e: React.FormEvent) => {
        e.preventDefault()
        try {
            const res = await fetch('/api/operational/mapping', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    type: 'GHE',
                    unidadeId,
                    name: newGhe.name,
                    description: newGhe.description,
                    authorId: 'user_dev_01'
                })
            })
            if (res.ok) {
                setShowCreate(false)
                setNewGhe({ name: '', description: '' })
                fetchGhes()
            }
        } catch (err) {
            console.error(err)
        }
    }

    useEffect(() => {
        fetchGhes()
    }, [unidadeId])

    const filteredGhes = ghes.filter(g => 
        g.name.toLowerCase().includes(searchTerm.toLowerCase())
    )

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    }

    const itemVariants = {
        hidden: { opacity: 0, scale: 0.95, y: 10 },
        visible: { opacity: 1, scale: 1, y: 0 }
    }

    return (
        <div className="flex flex-col gap-8">
            <header className="flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="search-bar relative w-full md:w-[450px] group">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-dim group-focus-within:text-secondary transition-colors" size={20} />
                    <input
                        type="text"
                        placeholder="Pesquisar GHE por nome ou estrutura..."
                        className="w-full bg-bg-card border border-border-glass rounded-2xl py-4 pl-12 pr-6 text-sm font-bold text-white outline-none focus:border-secondary transition-all shadow-glow hover:bg-bg-hover"
                        value={searchTerm}
                        onChange={e => setSearchTerm(e.target.value)}
                    />
                </div>

                <button 
                   onClick={() => setShowCreate(true)}
                   className="btn-base bg-secondary text-black px-10 py-4 !rounded-2xl font-black uppercase tracking-widest text-[10px] shadow-glow-secondary hover:scale-105 active:scale-95 transition-all flex items-center gap-3"
                >
                    <Plus size={18} /> Novo Protocolo GHE
                </button>
            </header>

            <AnimatePresence>
                {showCreate && (
                    <motion.div 
                        initial={{ opacity: 0, y: -20, height: 0 }}
                        animate={{ opacity: 1, y: 0, height: 'auto' }}
                        exit={{ opacity: 0, y: -20, height: 0 }}
                        className="glass-card !bg-secondary/5 border-secondary/20 !p-10 shadow-glow-secondary/5 overflow-hidden mb-8"
                    >
                        <header className="flex justify-between items-start mb-10">
                            <div>
                                <h3 className="text-3xl font-black text-white tracking-tighter !m-0">Novo <span className="gradient-text-secondary">GHE</span></h3>
                                <p className="label-caps !text-text-dim !text-[9px] mt-2">Arquiteto de Exposição SST</p>
                            </div>
                            <button 
                                onClick={() => setShowCreate(false)}
                                className="p-3 bg-white/5 border border-border-glass rounded-xl hover:bg-error/20 hover:text-error transition-all"
                            >
                                <Plus size={20} className="rotate-45" />
                            </button>
                        </header>

                        <form onSubmit={handleCreate} className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-3">
                                <label className="label-caps !text-text-dim !text-[10px]">Nome do Grupo</label>
                                <input
                                    type="text"
                                    placeholder="Ex: Operação Forno 01"
                                    className="w-full bg-bg-card border border-border-glass rounded-xl py-4 px-6 text-sm font-black text-white focus:outline-none focus:border-secondary transition-all shadow-glow"
                                    value={newGhe.name}
                                    onChange={e => setNewGhe({ ...newGhe, name: e.target.value })}
                                />
                            </div>
                            <div className="space-y-3">
                                <label className="label-caps !text-text-dim !text-[10px]">Setor de Referência</label>
                                <select className="w-full bg-bg-card border border-border-glass rounded-xl py-4 px-6 text-sm font-black text-white focus:outline-none focus:border-secondary transition-all shadow-glow appearance-none cursor-pointer">
                                    <option>Selecione um Setor...</option>
                                    <option>Operacional Primário</option>
                                    <option>Logística</option>
                                </select>
                            </div>
                            <div className="space-y-3 col-span-full">
                                <label className="label-caps !text-text-dim !text-[10px]">Descrição Técnica</label>
                                <textarea
                                    rows={3}
                                    placeholder="Descreva as características técnicas do grupo..."
                                    className="w-full bg-bg-card border border-border-glass rounded-xl py-4 px-6 text-sm font-medium text-white focus:outline-none focus:border-secondary transition-all shadow-glow resize-none"
                                    value={newGhe.description}
                                    onChange={e => setNewGhe({ ...newGhe, description: e.target.value })}
                                />
                            </div>
                            <div className="col-span-full flex justify-end gap-4 pt-4">
                                <button type="submit" className="btn-base bg-secondary text-black px-12 py-5 !rounded-2xl font-black uppercase tracking-widest text-[11px] shadow-glow-secondary">
                                    Registrar Grupo Técnico
                                </button>
                            </div>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>

            {loading ? (
                <div className="flex flex-col items-center justify-center py-32 gap-6 glass-card border-dashed border-border-glass">
                    <div className="w-12 h-12 border-4 border-secondary border-t-transparent rounded-full animate-spin"></div>
                    <p className="label-caps !text-text-dim !text-[10px]">Indexando Grupos Homogêneos...</p>
                </div>
            ) : filteredGhes.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-32 opacity-20 grayscale scale-90 glass-card border-dashed border-border-glass">
                  <Box size={80} className="mb-6" />
                  <p className="label-caps !text-lg">Matriz de GHEs vazia</p>
                </div>
            ) : (
                <motion.div 
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
                >
                    {filteredGhes.map((ghe) => (
                        <motion.div 
                            key={ghe.id}
                            variants={itemVariants}
                            className="glass-card !p-0 group hover:border-secondary/40 transition-all shadow-glow hover:bg-white/[0.03] overflow-hidden flex flex-col"
                        >
                            <div className="p-8 flex-1">
                                <header className="flex justify-between items-start mb-6">
                                    <div className="flex items-center gap-4">
                                        <div className={`p-3 rounded-xl border transition-all duration-500 shadow-glow group-hover:scale-110 ${
                                            ghe.riskLevel === 'Alto' ? 'bg-error/10 border-error/20 text-error' :
                                            ghe.riskLevel === 'Médio' ? 'bg-warning/10 border-warning/20 text-warning' :
                                            'bg-success/10 border-success/20 text-success'
                                        }`}>
                                            <Box size={20} />
                                        </div>
                                        <div>
                                            <div className="flex items-center gap-2 mb-1">
                                                <span className="text-[8px] font-black text-text-dim uppercase tracking-widest">Protocol Index</span>
                                                <span className="w-1 h-1 rounded-full bg-border-glass"></span>
                                                <span className="text-[8px] font-mono font-bold text-secondary">#{ghe.id?.substring(0, 5).toUpperCase() || 'SYS-01'}</span>
                                            </div>
                                            <h3 className="text-xl font-black text-white tracking-tighter !m-0 group-hover:text-secondary transition-colors line-clamp-1">{ghe.name}</h3>
                                        </div>
                                    </div>
                                    <div className="flex gap-1 items-center">
                                         <button className="p-2 text-text-dim hover:text-white transition-colors">
                                            <Copy size={16} />
                                         </button>
                                         <button className="p-2 text-text-dim hover:text-white transition-colors">
                                            <MoreVertical size={20} />
                                         </button>
                                    </div>
                                </header>

                                <p className="text-[11px] font-medium text-text-muted leading-relaxed line-clamp-2 h-[2.2rem] mb-6">
                                    {ghe.description || 'Este grupo de exposição ainda não possui uma tese técnica detalhada.'}
                                </p>

                                <div className="grid grid-cols-2 gap-3 mb-6">
                                    <div className="p-4 bg-white/[0.02] border border-white/5 rounded-2xl">
                                        <p className="label-caps !text-[8px] !text-text-dim !mb-1">Population</p>
                                        <div className="flex items-center gap-2">
                                            <Users size={14} className="text-secondary" />
                                            <span className="text-lg font-black text-white">{ghe.employeeCount || 0}</span>
                                            <span className="text-[9px] font-bold text-text-dim uppercase opacity-60">vidas</span>
                                        </div>
                                    </div>
                                    <div className="p-4 bg-white/[0.02] border border-white/5 rounded-2xl">
                                        <p className="label-caps !text-[8px] !text-text-dim !mb-1">Compliance Status</p>
                                        <div className="flex items-center gap-2">
                                            <ShieldAlert size={14} className={ghe.riskLevel === 'Alto' ? 'text-error' : ghe.riskLevel === 'Médio' ? 'text-warning' : 'text-success'} />
                                            <span className="text-sm font-black text-white uppercase tracking-tight">{ghe.riskLevel || 'Safe'}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <div className="flex items-center justify-between text-[10px] font-bold">
                                        <div className="flex items-center gap-2 text-text-dim uppercase tracking-widest">
                                            <FileText size={12} className="opacity-50" /> Layered Risks
                                        </div>
                                        <span className="text-white">{(ghe.riscos?.length || 4)} detectados</span>
                                    </div>
                                    <div className="flex items-center justify-between text-[10px] font-bold">
                                        <div className="flex items-center gap-2 text-text-dim uppercase tracking-widest">
                                            <Zap size={12} className="opacity-50" /> Protocol Health
                                        </div>
                                        <span className="text-success">Válido</span>
                                    </div>
                                </div>
                            </div>

                            <footer className="p-6 bg-white/[0.02] border-t border-border-glass flex justify-between items-center">
                                <div className="flex -space-x-2">
                                    {[1, 2, 3].map(i => (
                                        <div key={i} className="w-7 h-7 rounded-full border-2 border-bg-card bg-bg-hover flex items-center justify-center overflow-hidden">
                                            <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=ghe-${ghe.id}-${i}`} alt="avatar" />
                                        </div>
                                    ))}
                                    <div className="w-7 h-7 rounded-full border-2 border-bg-card bg-bg-card flex items-center justify-center text-[8px] font-black text-text-dim">
                                        +{(ghe.employeeCount || 0) > 3 ? (ghe.employeeCount - 3) : 0}
                                    </div>
                                </div>
                                <button 
                                    onClick={() => onEdit?.(ghe)}
                                    className="flex items-center gap-2 text-[10px] font-black text-error uppercase tracking-widest hover:translate-x-1 transition-transform group-hover:shadow-glow-error"
                                >
                                    Gerenciar Matriz <ShieldAlert size={14} />
                                </button>
                            </footer>
                        </motion.div>
                    ))}
                </motion.div>
            )}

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
