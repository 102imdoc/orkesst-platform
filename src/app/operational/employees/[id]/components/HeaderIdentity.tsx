'use client'

import { Fingerprint, Calendar, Briefcase, MapPin, ShieldCheck, User } from 'lucide-react'
import { motion } from 'framer-motion'

interface HeaderIdentityProps {
    employee: any
}

export function HeaderIdentity({ employee }: HeaderIdentityProps) {
    return (
        <header className="glass-card !bg-bg-card/40 backdrop-blur-3xl sticky top-0 z-50 !mb-8 !p-8 border-border-glass shadow-glow-primary/5 flex items-center justify-between group">
            <div className="flex items-center gap-10">
                <div className="relative">
                    <div className="identity-avatar w-24 h-24 rounded-[2rem] bg-primary/10 border-2 border-primary/30 flex items-center justify-center text-5xl font-black text-primary shadow-glow-primary/20 transition-all group-hover:scale-105 group-hover:rotate-3">
                        {employee.name.charAt(0)}
                    </div>
                    <div className="absolute -bottom-2 -right-2 p-2.5 bg-success rounded-xl border-4 border-bg-main shadow-glow-success animate-bounce-subtle">
                        <ShieldCheck size={16} className="text-black" />
                    </div>
                </div>
                
                <div className="flex-1">
                    <div className="flex items-center gap-5 mb-4">
                        <h1 className="text-5xl font-black gradient-text tracking-tighter !m-0">
                            {employee.name}
                        </h1>
                        <span className="pill pill-success px-5 py-1.5 text-[11px] font-black tracking-widest shadow-glow-success/10 border-success/30">
                            {employee.status || 'ATIVO'}
                        </span>
                    </div>
                    
                    <div className="flex flex-wrap gap-8">
                        <div className="flex items-center gap-3">
                            <div className="p-1.5 bg-primary/10 rounded-lg border border-primary/20">
                                <Fingerprint size={14} className="text-primary" />
                            </div>
                            <div className="flex flex-col">
                                <span className="label-caps !text-[9px] opacity-40 leading-none mb-1">Registro Digital</span>
                                <span className="text-[11px] font-mono font-bold text-text-muted tracking-tight leading-none uppercase">{employee.cpf}</span>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <div className="p-1.5 bg-primary/10 rounded-lg border border-primary/20">
                                <Briefcase size={14} className="text-primary" />
                            </div>
                            <div className="flex flex-col">
                                <span className="label-caps !text-[9px] opacity-40 leading-none mb-1">Empresa Alocada</span>
                                <span className="text-[11px] font-black text-white tracking-tight leading-none uppercase">{employee.company}</span>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <div className="p-1.5 bg-primary/10 rounded-lg border border-primary/20">
                                <MapPin size={14} className="text-primary" />
                            </div>
                            <div className="flex flex-col">
                                <span className="label-caps !text-[9px] opacity-40 leading-none mb-1">Unidade Operacional</span>
                                <span className="text-[11px] font-black text-white tracking-tight leading-none uppercase">{employee.unit || 'Matriz Central'}</span>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <div className="p-1.5 bg-primary/10 rounded-lg border border-primary/20">
                                <Calendar size={14} className="text-primary" />
                            </div>
                            <div className="flex flex-col">
                                <span className="label-caps !text-[9px] opacity-40 leading-none mb-1">Protocolo Admissional</span>
                                <span className="text-[11px] font-black text-white tracking-tight leading-none uppercase">
                                    {employee.admissionDate ? new Date(employee.admissionDate).toLocaleDateString('pt-BR') : 'N/A'}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="badge-ghe glass-card !bg-secondary/5 !p-6 border-secondary/20 shadow-glow-secondary/5 text-right hidden xl:block min-w-[220px]">
                <div className="flex justify-end gap-2 mb-3">
                    <div className="p-1 bg-secondary/20 rounded border border-secondary/30">
                        <User size={12} className="text-secondary" />
                    </div>
                    <span className="label-caps !text-[9px] !text-secondary opacity-80 uppercase font-black tracking-widest leading-none">Cluster Ocupacional</span>
                </div>
                <div className="text-3xl font-black text-white tracking-tighter leading-none">{employee.currentGhe || 'ADM.001'}</div>
                <div className="text-[10px] font-bold text-text-dim uppercase tracking-widest mt-1.5">GHE Central Ativo</div>
            </div>
        </header>
    )
}
