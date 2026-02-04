'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { OrganogramView } from '@/components/modules/operational/OrganogramView'
import { NodeForm } from '@/components/modules/operational/NodeForm'
import { WorkstationEditor } from '@/components/modules/operational/WorkstationEditor'
import { 
    History, 
    LayoutDashboard, 
    X, 
    Network, 
    Activity, 
    ShieldCheck, 
    Plus,
    Box
} from 'lucide-react'

export default function StructurePage() {
    const [structure, setStructure] = useState<any[]>([])
    const [loading, setLoading] = useState(true)
    const [editingWS, setEditingWS] = useState<any>(null)
    const [modalConfig, setModalConfig] = useState<{
        show: boolean
        type: 'UNIT' | 'SECTOR' | 'WORKSTATION' | 'ROLE'
        parentId?: string
    }>({ show: false, type: 'UNIT' })

    // Mock companyId - In a real scenario, this comes from context/selection
    const companyId = 'comp_mock_001'

    const fetchStructure = async () => {
        setLoading(true)
        try {
            const res = await fetch(`/api/operational/structure?companyId=${companyId}`)
            const data = await res.json()
            setStructure(data)
        } catch (err) {
            console.error(err)
            // Mock Fallback for UI demonstration
            setStructure([
                {
                    id: 'unit_1',
                    name: 'Planta Industrial - Joinville',
                    type: 'UNIT',
                    setores: [
                        {
                            id: 'sec_1',
                            name: 'Usinagem de Precisão',
                            postos: [
                                { id: 'ws_1', name: 'Operador CNC A1', floorType: 'Epóxi', cargos: [{ id: 'role_1', name: 'Torneiro Mecânico', cbo: '721215' }] }
                            ]
                        }
                    ]
                }
            ])
        } finally {
            setLoading(false)
        }
    }

    const handleSaveWorkstation = async (data: any) => {
        try {
            const res = await fetch('/api/operational/structure', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    type: 'UPDATE_WORKSTATION',
                    id: editingWS.id,
                    ...data,
                    authorId: 'user_dev_01'
                })
            })
            if (res.ok) {
                setEditingWS(null)
                fetchStructure()
            }
        } catch (err) {
            console.error(err)
        }
    }

    useEffect(() => {
        fetchStructure()
    }, [])

    return (
        <div className="flex flex-col gap-10 p-10 min-h-screen relative overflow-hidden">
            {/* Background Decorator */}
            <div className="absolute top-0 right-0 p-24 opacity-[0.03] rotate-12 pointer-events-none">
                <Network size={400} />
            </div>

            <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative z-10">
                <div className="space-y-2">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-primary/20 rounded-lg border border-primary/30 shadow-glow-primary/20">
                            <Box size={20} className="text-primary" />
                        </div>
                        <span className="label-caps !text-primary !text-[10px] !bg-primary/10 px-2 py-0.5 rounded">Engenharia de Risco</span>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black text-white tracking-tighter leading-tight">
                        Estrutura <span className="gradient-text">Organizacional</span>
                    </h1>
                    <p className="text-sm font-bold text-text-dim uppercase tracking-widest flex items-center gap-2">
                        Gestão da Árvore Técnica <div className="w-1.5 h-1.5 rounded-full bg-border-glass" /> Hierarquia Operacional
                    </p>
                </div>
                
                <div className="flex items-center gap-4">
                    <button className="flex items-center gap-3 bg-white/[0.03] border border-white/10 px-5 py-2.5 rounded-xl hover:bg-white/[0.06] transition-all group">
                        <History size={18} className="text-text-dim group-hover:text-primary transition-colors" />
                        <span className="text-[10px] font-black text-white uppercase tracking-widest">Controle de Versões</span>
                    </button>
                    <button className="flex items-center gap-3 bg-primary text-black px-6 py-3 rounded-xl hover:scale-105 active:scale-95 transition-all shadow-glow-primary">
                        <LayoutDashboard size={18} />
                        <span className="text-[10px] font-black uppercase tracking-widest">Painel de Alocação</span>
                    </button>
                </div>
            </header>

            <main className="relative z-10">
                {loading ? (
                    <div className="flex flex-col items-center justify-center py-40 glass-card !bg-white/[0.02] border-white/10 gap-6">
                        <div className="relative w-16 h-16">
                            <div className="absolute inset-0 border-4 border-primary/10 rounded-full"></div>
                            <div className="absolute inset-0 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                        </div>
                        <p className="text-[11px] font-black text-text-dim uppercase tracking-[0.3em] animate-pulse">Sincronizando Arvore Técnica...</p>
                    </div>
                ) : (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <OrganogramView
                            structure={structure}
                            onAddNode={(type, parentId) => setModalConfig({ show: true, type, parentId })}
                            onEditWorkstation={(posto) => setEditingWS(posto)}
                        />
                    </motion.div>
                )}
            </main>

            <AnimatePresence>
                {modalConfig.show && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 sm:p-24">
                        <motion.div 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-black/80 backdrop-blur-xl"
                            onClick={() => setModalConfig({ ...modalConfig, show: false })}
                        />
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="relative w-full max-w-xl z-10"
                        >
                            <NodeForm
                                type={modalConfig.type}
                                parentId={modalConfig.parentId}
                                companyId={companyId}
                                onClose={() => setModalConfig({ ...modalConfig, show: false })}
                                onSuccess={() => {
                                    setModalConfig({ ...modalConfig, show: false })
                                    fetchStructure()
                                }}
                            />
                        </motion.div>
                    </div>
                )}

                {editingWS && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 sm:p-24">
                        <motion.div 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-black/80 backdrop-blur-xl"
                            onClick={() => setEditingWS(null)}
                        />
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.95, y: 30 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 30 }}
                            className="relative w-full max-w-5xl z-10"
                        >
                            <div className="absolute -top-16 right-0">
                                <button 
                                    className="p-3 bg-white/5 hover:bg-white/10 rounded-full transition-all text-white border border-white/10 hover:border-white/20"
                                    onClick={() => setEditingWS(null)}
                                >
                                    <X size={24} />
                                </button>
                            </div>
                            <WorkstationEditor
                                posto={editingWS}
                                onSave={handleSaveWorkstation}
                            />
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            <style jsx global>{`
                .gradient-text {
                    background: linear-gradient(135deg, var(--primary) 0%, #fff 100%);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                }
            `}</style>
        </div>
    )
}
