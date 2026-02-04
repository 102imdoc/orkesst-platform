'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
    Users,
    Search,
    Filter,
    UserPlus,
    ShieldCheck,
    ChevronRight,
    Activity,
    Mail,
    Phone,
    Briefcase,
    AlertCircle
} from 'lucide-react'

interface EmployeeDashboardProps {
    empresaId: string
    onAddEmployee: () => void
    onViewEmployee: (employee: any) => void
}

const containerVars = {
    hidden: { opacity: 0 },
    visible: { 
        opacity: 1,
        transition: { staggerChildren: 0.05 }
    }
}

const rowVars = {
    hidden: { opacity: 0, x: -10 },
    visible: { opacity: 1, x: 0 }
}

export function EmployeeDashboard({ empresaId, onAddEmployee, onViewEmployee }: EmployeeDashboardProps) {
    const [employees, setEmployees] = useState<any[]>([])
    const [loading, setLoading] = useState(true)
    const [searchTerm, setSearchTerm] = useState('')

    const fetchEmployees = async () => {
        setLoading(true)
        try {
            const res = await fetch(`/api/operational/employees?empresaId=${empresaId}`)
            const data = await res.json()
            setEmployees(data || [])
        } catch (err) {
            console.error(err)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchEmployees()
    }, [empresaId])

    const filteredEmployees = employees.filter(emp =>
        emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.cpf.includes(searchTerm)
    )

    return (
        <div className="employee-dashboard flex flex-col gap-8">
            <header className="dashboard-controls glass-card !p-8 shadow-glow flex flex-col lg:flex-row justify-between items-stretch lg:items-center gap-6">
                <div className="flex-1 max-w-2xl relative group">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-dim group-focus-within:text-primary transition-colors" size={20} />
                    <input
                        type="text"
                        placeholder="Buscar colaborador por nome, CPF ou matrícula..."
                        className="w-full bg-bg-hover border border-border-glass rounded-2xl py-4 pl-14 pr-6 text-sm font-bold text-white focus:outline-none focus:border-primary transition-all shadow-glow"
                        value={searchTerm}
                        onChange={e => setSearchTerm(e.target.value)}
                    />
                </div>
                
                <div className="flex items-center gap-4">
                    <button className="btn-base bg-bg-hover border border-border-glass font-black uppercase tracking-widest text-[10px] px-6 py-4 rounded-xl hover:bg-bg-card transition-all flex items-center gap-2">
                        <Filter size={16} /> Filtros Avançados
                    </button>
                    <div className="h-10 w-px bg-border-glass hidden lg:block mx-2"></div>
                    <div className="flex items-center gap-2 px-4 py-2 bg-primary/5 border border-primary/10 rounded-xl">
                        <Users size={16} className="text-primary" />
                        <span className="text-sm font-black text-white">{filteredEmployees.length}</span>
                        <span className="text-[9px] font-black text-text-dim uppercase tracking-widest ml-1">Vidas Ativas</span>
                    </div>
                </div>
            </header>

            <div className="employee-list-container glass-card !p-0 overflow-hidden shadow-glow">
                {loading ? (
                    <div className="p-24 text-center">
                        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-6 shadow-glow-primary/20"></div>
                        <p className="text-[10px] font-black uppercase text-primary tracking-widest animate-pulse">Sincronizando Base de Vidas...</p>
                    </div>
                ) : filteredEmployees.length === 0 ? (
                    <div className="p-24 text-center border-dashed border-border-glass">
                        <AlertCircle size={48} className="mx-auto mb-6 text-text-dim opacity-20" />
                        <p className="text-xl font-black text-text-dim uppercase tracking-tighter">Nenhum registro encontrado</p>
                        <p className="text-sm text-text-muted font-bold mt-2">Tente ajustar seus filtros ou cadastre um novo colaborador.</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="glass-table w-full text-left">
                            <thead className="bg-bg-hover/50">
                                <tr>
                                    <th className="!p-6"><span className="label-caps">Colaborador / Identificação</span></th>
                                    <th><span className="label-caps">Status Digital</span></th>
                                    <th><span className="label-caps">Engenharia Estrutural</span></th>
                                    <th><span className="label-caps">Compliance Temporal</span></th>
                                    <th className="!text-right !pr-10"><span className="label-caps">Ações</span></th>
                                </tr>
                            </thead>
                            <motion.tbody 
                                variants={containerVars}
                                initial="hidden"
                                animate="visible"
                            >
                                {filteredEmployees.map(emp => (
                                    <motion.tr 
                                        key={emp.id} 
                                        variants={rowVars}
                                        className="group hover:bg-white/[0.03] cursor-pointer transition-colors border-b border-border-glass/50"
                                        onClick={() => onViewEmployee(emp)}
                                    >
                                        <td className="!p-6">
                                            <div className="flex items-center gap-5">
                                                <div className="w-12 h-12 rounded-2xl bg-primary-glow/20 border border-primary/30 flex items-center justify-center text-primary font-black text-xl shadow-glow-primary/5 group-hover:scale-110 transition-transform">
                                                    {emp.name.charAt(0)}
                                                </div>
                                                <div>
                                                    <p className="text-sm font-black text-white group-hover:text-primary transition-colors tracking-tight !m-0">{emp.name}</p>
                                                    <div className="flex items-center gap-3 mt-1.5">
                                                        <span className="text-[10px] font-mono text-text-muted font-bold tracking-tight">CPF: {emp.cpf}</span>
                                                        <span className="w-1 h-1 rounded-full bg-border-glass"></span>
                                                        <span className="text-[10px] font-black text-text-dim uppercase tracking-widest leading-none">Mat: {emp.registrationId || '---'}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </td>
                                        <td>
                                            <span className={`pill text-[9px] font-black uppercase tracking-widest shadow-glow ${
                                                emp.status === 'ACTIVE' ? 'pill-success shadow-glow-success/10' : 'pill-warning shadow-glow-warning/10'
                                            }`}>
                                                {emp.status}
                                            </span>
                                        </td>
                                        <td>
                                            {emp.history?.[0] ? (
                                                <div className="flex flex-col gap-1.5">
                                                    <div className="flex items-center gap-2">
                                                        <div className="p-1 bg-secondary/10 rounded border border-secondary/20">
                                                            <Briefcase size={10} className="text-secondary" />
                                                        </div>
                                                        <span className="text-[11px] font-black text-white tracking-tight leading-none uppercase">{emp.history[0].gheId || 'GHE Central'}</span>
                                                    </div>
                                                    <div className="flex items-center gap-2 opacity-60">
                                                        <div className="p-1 bg-text-dim/10 rounded">
                                                            <Activity size={10} className="text-text-dim" />
                                                        </div>
                                                        <span className="text-[10px] font-bold text-text-muted leading-none">Cargo Técnico Ativo</span>
                                                    </div>
                                                </div>
                                            ) : (
                                                <div className="flex items-center gap-2 text-error">
                                                    <AlertCircle size={14} />
                                                    <span className="text-[10px] font-black uppercase tracking-widest">Sem Vínculo</span>
                                                </div>
                                            )}
                                        </td>
                                        <td>
                                            <div className="flex flex-col gap-1.5">
                                                <div className="flex items-center gap-2">
                                                    <span className="text-[11px] font-black text-white">{new Date(emp.admissionDate).toLocaleDateString('pt-BR')}</span>
                                                </div>
                                                <p className="text-[9px] font-black text-text-dim uppercase tracking-widest">Admissão Original</p>
                                            </div>
                                        </td>
                                        <td className="!text-right !pr-10">
                                            <div className="flex justify-end">
                                                <button className="w-10 h-10 rounded-xl bg-bg-hover border border-border-glass flex items-center justify-center text-text-dim group-hover:bg-primary group-hover:text-black group-hover:border-primary transition-all shadow-glow">
                                                    <ChevronRight size={20} />
                                                </button>
                                            </div>
                                        </td>
                                    </motion.tr>
                                ))}
                            </motion.tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    )
}
