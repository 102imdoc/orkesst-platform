'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
    Building2,
    MapPin,
    FolderTree,
    UserCircle2,
    Plus,
    ChevronRight,
    ChevronDown,
    Home,
    ShieldAlert,
    ShieldCheck,
    Cpu,
    Fingerprint,
    Boxes,
    Settings,
    Activity,
    Info
} from 'lucide-react'

interface OrganogramViewProps {
    structure: any[]
    onAddNode: (type: 'UNIT' | 'SECTOR' | 'WORKSTATION' | 'ROLE', parentId?: string) => void
    onEditWorkstation?: (posto: any) => void
}

export function OrganogramView({ structure, onAddNode, onEditWorkstation }: OrganogramViewProps) {
    return (
        <div className="flex flex-col gap-8">
            <header className="flex justify-between items-center px-2">
                <div className="flex items-center gap-4">
                    <div className="p-2.5 bg-primary/10 rounded-xl border border-primary/20">
                        <Boxes size={22} className="text-primary" />
                    </div>
                    <div>
                        <h3 className="text-lg font-black text-white tracking-tight leading-none mb-1.5 uppercase">Mapeamento Estrutural</h3>
                        <p className="text-[10px] font-black text-text-dim uppercase tracking-widest flex items-center gap-2">
                            DNA Organizacional <div className="w-1 h-1 rounded-full bg-border-glass" /> Gestão de Hierarquia
                        </p>
                    </div>
                </div>
                <button 
                    className="flex items-center gap-2 bg-white/[0.03] border border-white/10 px-4 py-2 rounded-xl text-[10px] font-black text-white uppercase tracking-widest hover:bg-primary hover:text-black transition-all shadow-glow-primary/5"
                    onClick={() => onAddNode('UNIT')}
                >
                    <Plus size={14} /> Novo Estabelecimento
                </button>
            </header>

            <div className="space-y-4">
                {structure.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-24 glass-card !bg-white/[0.01] border-dashed border-white/10 gap-4 opacity-40">
                        <FolderTree size={48} className="text-text-dim" />
                        <p className="text-[11px] font-black uppercase tracking-[0.2em]">Nanhum registro técnico detectado</p>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {structure.map((unit, idx) => (
                            <UnitNode key={unit.id} unit={unit} onAdd={onAddNode} onEditWS={onEditWorkstation} index={idx} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}

function UnitNode({ unit, onAdd, onEditWS, index }: { unit: any; onAdd: any; onEditWS?: any, index: number }) {
    const [expanded, setExpanded] = useState(true)

    return (
        <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex flex-col gap-4"
        >
            <div 
                className={`glass-card !p-5 border-primary/20 hover:border-primary/40 transition-all cursor-pointer group/node relative overflow-hidden ${expanded ? 'shadow-glow-primary/5 bg-primary/[0.03]' : ''}`}
                onClick={() => setExpanded(!expanded)}
            >
                {/* Background Mask */}
                <div className="absolute -right-4 -top-4 opacity-[0.03] rotate-12 group-hover/node:rotate-[20deg] transition-transform duration-1000">
                    <Building2 size={120} />
                </div>

                <div className="flex justify-between items-center relative z-10">
                    <div className="flex items-center gap-4">
                        <div className={`p-2 rounded-xl transition-all duration-500 ${expanded ? 'bg-primary text-black' : 'bg-primary/20 text-primary border border-primary/40'}`}>
                            {expanded ? <ChevronDown size={20} /> : <ChevronRight size={20} />}
                        </div>
                        <div>
                            <span className="text-sm font-black text-white tracking-tight uppercase group-hover/node:text-primary transition-colors">{unit.name}</span>
                            <div className="flex items-center gap-2 mt-1">
                                <span className="text-[8px] font-black text-primary/60 uppercase tracking-widest bg-primary/5 px-1.5 py-0.5 rounded border border-primary/10">UNIDADE OPERACIONAL</span>
                                <span className="w-1 h-1 rounded-full bg-border-glass"></span>
                                <span className="text-[8px] font-mono text-text-muted">ID: {unit.id}</span>
                            </div>
                        </div>
                    </div>
                    <div className="flex items-center gap-6">
                        <div className="flex flex-col items-end">
                            <span className="text-[10px] font-black text-white leading-none">{unit.setores?.length || 0}</span>
                            <span className="text-[7px] font-black text-text-dim uppercase tracking-tighter mt-1">Setores</span>
                        </div>
                        <button 
                            className="p-2.5 bg-white/[0.03] border border-white/10 rounded-xl hover:bg-primary hover:text-black hover:scale-110 active:scale-95 transition-all shadow-glow-primary"
                            onClick={(e) => { e.stopPropagation(); onAdd('SECTOR', unit.id); }}
                        >
                            <Plus size={16} />
                        </button>
                    </div>
                </div>
            </div>

            <AnimatePresence>
                {expanded && unit.setores && (
                    <motion.div 
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden pl-8 ml-6 border-l-2 border-primary/10 flex flex-col gap-4 py-2"
                    >
                        {unit.setores.map((setor: any, sIdx: number) => (
                            <SectorNode key={setor.id} setor={setor} onAdd={onAdd} onEditWS={onEditWS} index={sIdx} />
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    )
}

function SectorNode({ setor, onAdd, onEditWS, index }: { setor: any; onAdd: any; onEditWS?: any, index: number }) {
    const [expanded, setExpanded] = useState(true)

    return (
        <motion.div 
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            className="flex flex-col gap-3"
        >
            <div 
                className={`glass-card !p-4 border-white/10 hover:border-white/20 transition-all cursor-pointer group/sec relative overflow-hidden ${expanded ? 'bg-white/[0.03]' : ''}`}
                onClick={() => setExpanded(!expanded)}
            >
                <div className="absolute -right-4 -top-4 opacity-[0.02] rotate-12">
                    <FolderTree size={80} />
                </div>

                <div className="flex justify-between items-center relative z-10">
                    <div className="flex items-center gap-4">
                        <div className="text-text-muted">
                            {expanded ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
                        </div>
                        <div className="p-2 bg-white/[0.05] rounded-xl border border-white/10">
                            <FolderTree size={16} className="text-white/60" />
                        </div>
                        <div>
                            <span className="text-xs font-black text-white/90 tracking-tight uppercase group-hover/sec:text-white transition-colors">{setor.name}</span>
                            <span className="text-[8px] font-black text-text-dim uppercase tracking-widest block mt-0.5">Setor / Ambiente</span>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="px-2 py-1 bg-white/5 rounded border border-white/5 flex flex-col items-center">
                            <span className="text-[9px] font-black text-white leading-none">{setor.postos?.length || 0}</span>
                            <span className="text-[6px] font-black text-text-dim uppercase mt-0.5 tracking-tighter">Postos</span>
                        </div>
                        <button 
                            className="p-2 bg-white/[0.03] border border-white/5 rounded-lg hover:bg-white/10 transition-all"
                            onClick={(e) => { e.stopPropagation(); onAdd('WORKSTATION', setor.id); }}
                        >
                            <Plus size={14} className="text-text-muted hover:text-white" />
                        </button>
                    </div>
                </div>
            </div>

            <AnimatePresence>
                {expanded && setor.postos && (
                    <motion.div 
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden pl-8 ml-4 border-l border-dashed border-white/10 flex flex-col gap-3 py-1"
                    >
                        {setor.postos.map((posto: any, pIdx: number) => (
                            <WorkstationNode key={posto.id} posto={posto} onAdd={onAdd} onEdit={onEditWS} index={pIdx} />
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    )
}

function WorkstationNode({ posto, onAdd, onEdit, index }: { posto: any; onAdd: any; onEdit?: any, index: number }) {
    const [expanded, setExpanded] = useState(true)

    return (
        <motion.div 
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.03 }}
            className="flex flex-col gap-2"
        >
            <div 
                className={`glass-card !p-3.5 border-warning/10 hover:border-warning/30 transition-all cursor-pointer group/ws relative overflow-hidden ${expanded ? 'bg-warning/[0.02]' : ''}`}
                onClick={() => setExpanded(!expanded)}
            >
                <div className="absolute -right-2 -top-2 opacity-[0.02] -rotate-12">
                    <Settings size={60} />
                </div>

                <div className="flex justify-between items-center relative z-10">
                    <div className="flex items-center gap-3">
                        <div className="text-warning/40">
                            {expanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                        </div>
                        <div 
                            className="p-1.5 bg-warning/10 rounded-lg border border-warning/20 hover:bg-warning hover:text-black transition-all shadow-glow-warning/10"
                            onClick={(e) => { if (onEdit) { e.stopPropagation(); onEdit(posto); } }}
                        >
                            <Activity size={14} />
                        </div>
                        <div>
                            <span className="text-[11px] font-black text-white/80 group-hover/ws:text-warning transition-colors">{posto.name}</span>
                            <div className="flex items-center gap-2">
                                <span className="text-[7px] font-black text-warning/50 uppercase tracking-widest font-mono">POSTO DE TRABALHO</span>
                                {posto.floorType && (
                                    <>
                                        <span className="w-0.5 h-0.5 rounded-full bg-border-glass"></span>
                                        <span className="text-[7px] font-bold text-text-dim lowercase tracking-tight italic">{posto.floorType}</span>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1.5 px-2 py-0.5 bg-warning/5 rounded-full border border-warning/10">
                            <Fingerprint size={8} className="text-warning" />
                            <span className="text-[8px] font-black text-warning/80">{posto.cargos?.length || 0}</span>
                        </div>
                        <button 
                            className="p-1.5 bg-warning/5 border border-warning/10 rounded-md hover:bg-warning/20 transition-all"
                            onClick={(e) => { e.stopPropagation(); onAdd('ROLE', posto.id); }}
                        >
                            <Plus size={12} className="text-warning" />
                        </button>
                    </div>
                </div>
            </div>

            <AnimatePresence>
                {expanded && posto.cargos && (
                    <motion.div 
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden pl-10 flex flex-col gap-2 py-1"
                    >
                        {posto.cargos.map((cargo: any, cIdx: number) => (
                            <RoleNode key={cargo.id} cargo={cargo} index={cIdx} />
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    )
}

function RoleNode({ cargo, index }: { cargo: any, index: number }) {
    return (
        <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.02 }}
            className="glass-card !p-2.5 border-success/10 bg-success/[0.01] hover:bg-success/[0.03] transition-all group/role"
        >
            <div className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                    <div className="p-1.5 bg-success/10 rounded-lg group-hover/role:rotate-12 transition-transform">
                        <UserCircle2 size={12} className="text-success" />
                    </div>
                    <div>
                        <span className="text-[10px] font-black text-white/70 group-hover/role:text-white transition-colors uppercase tracking-tight">{cargo.name}</span>
                        <div className="flex items-center gap-1.5 mt-0.5">
                            <span className="text-[7px] font-mono text-text-dim">CBO: {cargo.cbo || 'N/A'}</span>
                            <span className="w-0.5 h-0.5 rounded-full bg-border-glass"></span>
                            <span className="text-[7px] font-black text-success/40 uppercase tracking-widest">Cargo Técnico</span>
                        </div>
                    </div>
                </div>
                <div className="px-2 py-0.5 bg-success/5 rounded-full border border-success/10 opacity-40">
                    <ShieldCheck size={10} className="text-success" />
                </div>
            </div>
        </motion.div>
    )
}
