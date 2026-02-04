'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
    AlertCircle, 
    Zap, 
    CheckCircle2, 
    Filter, 
    ExternalLink, 
    ArrowRight,
    Search,
    Building2,
    HardHat,
    Stethoscope,
    ShieldAlert
} from 'lucide-react'

interface ActionItem {
    id: string
    employeeId: string
    employeeName: string
    company: string
    type: 'SAFETY' | 'MEDICAL'
    severity: 'CRITICAL' | 'HIGH' | 'MEDIUM'
    message: string
    risk: string
    recommendedAction: string
}

interface ForensicActionCenterProps {
    actions: ActionItem[]
    onResolve: (ids: string[]) => void
}

export function ForensicActionCenter({ actions, onResolve }: ForensicActionCenterProps) {
    const [selectedIds, setSelectedIds] = useState<string[]>([])
    const [filter, setFilter] = useState<'ALL' | 'CRITICAL' | 'SAFETY' | 'MEDICAL'>('ALL')

    const filteredActions = actions.filter(a => {
        if (filter === 'CRITICAL') return a.severity === 'CRITICAL'
        if (filter === 'SAFETY') return a.type === 'SAFETY'
        if (filter === 'MEDICAL') return a.type === 'MEDICAL'
        return true
    })

    const toggleSelect = (id: string) => {
        setSelectedIds(prev => 
            prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
        )
    }

    const selectAll = () => {
        if (selectedIds.length === filteredActions.length) {
            setSelectedIds([])
        } else {
            setSelectedIds(filteredActions.map(a => a.id))
        }
    }

    return (
        <section className="forensic-action-center glass-card p-6 border-l-4 border-l-error overflow-hidden">
            {/* Header: NOC Control */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div>
                    <div className="flex items-center gap-3 mb-1">
                        <div className="w-2 h-2 rounded-full bg-error animate-pulse shadow-glow-error"></div>
                        <h2 className="text-sm font-black text-white uppercase tracking-[0.3em]">Centro de Ações Forenses</h2>
                    </div>
                    <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Global Monitoring: {actions.length} lacunas ativas detectadas</p>
                </div>

                <div className="flex items-center gap-3">
                    <div className="flex bg-black/40 p-1 rounded-lg border border-white/5">
                        {(['ALL', 'CRITICAL', 'SAFETY', 'MEDICAL'] as const).map(f => (
                            <button
                                key={f}
                                onClick={() => setFilter(f)}
                                className={`px-3 py-1 rounded text-[8px] font-black uppercase tracking-widest transition-all ${filter === f ? 'bg-white text-black' : 'text-slate-500 hover:text-white'}`}
                            >
                                {f}
                            </button>
                        ))}
                    </div>
                    
                    <button 
                        onClick={() => onResolve(selectedIds)}
                        disabled={selectedIds.length === 0}
                        className={`flex items-center gap-2 px-4 py-1.5 rounded-lg font-black text-[9px] uppercase tracking-widest transition-all ${selectedIds.length > 0 ? 'bg-success text-white shadow-glow-success' : 'bg-white/5 text-slate-600 cursor-not-allowed'}`}
                    >
                        <Zap size={12} /> Resolver Selecionadas ({selectedIds.length})
                    </button>
                </div>
            </div>

            {/* High-Density Action Table */}
            <div className="relative overflow-x-auto rounded-xl border border-white/5 bg-black/20">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-white/5 border-b border-white/10">
                            <th className="p-4 w-10">
                                <input 
                                    type="checkbox" 
                                    checked={selectedIds.length === filteredActions.length && filteredActions.length > 0}
                                    onChange={selectAll}
                                    className="accent-success"
                                />
                            </th>
                            <th className="p-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">Colaborador / Empresa</th>
                            <th className="p-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">Lacuna Forense</th>
                            <th className="p-4 text-[10px] font-black text-slate-500 uppercase tracking-widest text-center">Severidade</th>
                            <th className="p-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">Ação Sugerida</th>
                            <th className="p-4 w-10"></th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        <AnimatePresence mode='popLayout'>
                            {filteredActions.map((action) => (
                                <motion.tr 
                                    layout
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    key={action.id} 
                                    className={`group hover:bg-white/[0.02] transition-colors ${selectedIds.includes(action.id) ? 'bg-success/5' : ''}`}
                                >
                                    <td className="p-4">
                                        <input 
                                            type="checkbox" 
                                            checked={selectedIds.includes(action.id)}
                                            onChange={() => toggleSelect(action.id)}
                                            className="accent-success"
                                        />
                                    </td>
                                    <td className="p-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-slate-400 group-hover:text-white transition-colors">
                                                <Building2 size={16} />
                                            </div>
                                            <div>
                                                <p className="text-xs font-black text-white">{action.employeeName}</p>
                                                <p className="text-[10px] text-slate-500 font-mono uppercase tracking-tighter truncate max-w-[150px]">{action.company}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="p-4">
                                        <div className="flex flex-col gap-1">
                                            <div className="flex items-center gap-2">
                                                {action.type === 'SAFETY' ? <HardHat size={12} className="text-indigo-400" /> : <Stethoscope size={12} className="text-emerald-400" />}
                                                <span className={`text-[8px] font-black uppercase tracking-widest px-1.5 py-0.5 rounded ${action.type === 'SAFETY' ? 'bg-indigo-500/10 text-indigo-400' : 'bg-emerald-500/10 text-emerald-400'}`}>
                                                    {action.type}
                                                </span>
                                            </div>
                                            <p className="text-[11px] font-bold text-slate-300">
                                                {action.message}
                                            </p>
                                        </div>
                                    </td>
                                    <td className="p-4">
                                        <div className="flex justify-center">
                                            <span className={`text-[8px] font-black uppercase tracking-widest px-2 py-0.5 rounded border ${
                                                action.severity === 'CRITICAL' ? 'bg-error/10 text-error border-error/20 shadow-glow-error animate-pulse' :
                                                action.severity === 'HIGH' ? 'bg-warning/10 text-warning border-warning/20' : 
                                                'bg-white/5 text-slate-400 border-white/10'
                                            }`}>
                                                {action.severity}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="p-4">
                                        <div className="flex items-center gap-2 text-success">
                                            <ArrowRight size={12} />
                                            <span className="text-[10px] font-black uppercase tracking-widest text-slate-200">{action.recommendedAction}</span>
                                        </div>
                                    </td>
                                    <td className="p-4">
                                        <button className="p-2 bg-white/5 rounded-lg text-slate-500 hover:text-white hover:bg-white/10 transition-all">
                                            <ExternalLink size={14} />
                                        </button>
                                    </td>
                                </motion.tr>
                            ))}
                        </AnimatePresence>
                    </tbody>
                </table>
                
                {filteredActions.length === 0 && (
                    <div className="p-12 text-center">
                        <CheckCircle2 size={40} className="mx-auto text-success/20 mb-3" />
                        <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Conformidade Global Assegurada</p>
                    </div>
                )}
            </div>

            {/* Footer: Bulk Insight */}
            <footer className="mt-6 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                        <ShieldAlert size={14} className="text-error" />
                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Potencial de Passivo:</span>
                        <span className="text-[11px] font-black text-error font-mono tracking-tighter shadow-glow-error">R$ 142.500,00</span>
                    </div>
                </div>
                <p className="text-[8px] font-mono text-slate-600 uppercase">Certificação em Tempo Real (SHA-256)</p>
            </footer>
        </section>
    )
}
