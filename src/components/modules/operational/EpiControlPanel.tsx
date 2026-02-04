'use client'

import { motion } from 'framer-motion'
import { 
    HardHat, 
    ShieldCheck, 
    Calendar, 
    AlertTriangle, 
    CheckCircle2, 
    Flame, 
    Wind, 
    Zap,
    ExternalLink,
    Clock,
    History
} from 'lucide-react'

interface DeliveredEpi {
    id: string
    name: string
    ca: string
    deliveryDate: string
    expirationDate: string
    status: 'EFETIVO' | 'VENCIDO' | 'SUBSTITUICAO'
    type: 'HEAD' | 'EYE' | 'EAR' | 'RESPIRATORY' | 'BODY' | 'HAND' | 'FOOT'
}

interface EpiControlPanelProps {
    epis: DeliveredEpi[]
}

export function EpiControlPanel({ epis }: EpiControlPanelProps) {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    }

    const itemVariants = {
        hidden: { opacity: 0, y: 15 },
        visible: { opacity: 1, y: 0 }
    }

    const getStatusStyles = (status: DeliveredEpi['status']) => {
        switch (status) {
            case 'EFETIVO': return 'bg-success/10 border-success/30 text-success shadow-glow-success/10'
            case 'SUBSTITUICAO': return 'bg-warning/10 border-warning/30 text-warning shadow-glow-warning/10'
            case 'VENCIDO': return 'bg-error/10 border-error/30 text-error shadow-glow-error/10'
        }
    }

    return (
        <div className="flex flex-col gap-6">
            <header className="flex justify-between items-center bg-white/[0.02] border border-border-glass p-6 rounded-2xl relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-1 h-full bg-primary shadow-glow-primary"></div>
                <div className="flex items-center gap-5">
                    <div className="p-3 bg-primary/10 rounded-xl border border-primary/20 shadow-glow-primary/10 group-hover:scale-110 transition-transform duration-500">
                        <HardHat size={24} className="text-primary" />
                    </div>
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <span className="text-[9px] font-black text-white/40 uppercase tracking-[0.2em]">Normativa NR-06</span>
                            <span className="w-1 h-1 rounded-full bg-white/20"></span>
                            <span className="text-[9px] font-black text-primary uppercase tracking-widest">Proteção Técnica Individual</span>
                        </div>
                        <h3 className="text-2xl font-black text-white tracking-tighter leading-none mb-1">Protection <span className="gradient-text-primary">Dossiê</span></h3>
                        <p className="text-[10px] font-bold text-text-dim uppercase tracking-widest">Gestão de EPC/EPI e Prontuário de Segurança</p>
                    </div>
                </div>
                
                <div className="flex gap-4">
                    <div className="flex flex-col items-end px-4 py-2 rounded-xl bg-white/[0.03] border border-white/5">
                        <span className="text-[8px] font-black uppercase tracking-widest mb-1 opacity-40">Total Ativos</span>
                        <span className="text-lg font-black text-white">{epis.length}</span>
                    </div>
                    <div className="flex flex-col items-end px-4 py-2 rounded-xl bg-success/5 border border-success/20">
                        <span className="text-[8px] font-black uppercase tracking-widest mb-1 text-success opacity-60">Status de Proteção</span>
                        <div className="flex items-center gap-1.5">
                            <ShieldCheck size={12} className="text-success" />
                            <span className="text-[10px] font-black text-success uppercase">COMPLIANT</span>
                        </div>
                    </div>
                </div>
            </header>

            <motion.div 
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-1 md:grid-cols-2 gap-4"
            >
                {epis.map((epi) => (
                    <motion.div 
                        key={epi.id}
                        variants={itemVariants}
                        className="glass-card group hover:border-white/20 transition-all shadow-glow overflow-hidden relative"
                    >
                        <div className="absolute top-0 right-0 p-4">
                            <div className={`px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-tighter border ${getStatusStyles(epi.status)}`}>
                                {epi.status}
                            </div>
                        </div>

                        <div className="flex items-start gap-5">
                            <div className="p-3 bg-white/5 rounded-2xl border border-white/10 group-hover:rotate-6 transition-transform relative">
                                <HardHat size={20} className="text-text-dim group-hover:text-primary transition-colors" />
                                <div className="absolute -bottom-1 -right-1 p-1 bg-bg-card border border-white/10 rounded-full">
                                    <ShieldCheck size={8} className="text-success" />
                                </div>
                            </div>
                            
                            <div className="flex-1">
                                <div className="flex items-center gap-2 mb-1">
                                    <span className="text-[8px] font-black text-text-dim uppercase tracking-[0.2em]">{epi.type}</span>
                                    <span className="w-1 h-1 rounded-full bg-white/10"></span>
                                    <span className="text-[8px] font-mono text-primary">CA: {epi.ca}</span>
                                </div>
                                <h4 className="text-sm font-black text-white tracking-tight leading-loose group-hover:text-primary transition-colors">{epi.name}</h4>
                                
                                <div className="grid grid-cols-2 gap-4 mt-4">
                                    <div className="flex flex-col">
                                        <span className="text-[7px] font-black text-text-dim uppercase tracking-widest mb-1">Data de Entrega</span>
                                        <div className="flex items-center gap-1.5 text-[9px] font-bold text-white/70">
                                            <Calendar size={10} className="opacity-40" />
                                            {epi.deliveryDate}
                                        </div>
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-[7px] font-black text-text-dim uppercase tracking-widest mb-1">Próxima Troca</span>
                                        <div className={`flex items-center gap-1.5 text-[9px] font-bold ${epi.status === 'EFETIVO' ? 'text-white/70' : 'text-warning'}`}>
                                            <Clock size={10} className="opacity-40" />
                                            {epi.expirationDate}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="mt-5 flex gap-2">
                            <button className="flex-1 bg-white/[0.03] hover:bg-white/5 border border-white/10 py-2 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all flex items-center justify-center gap-2 group/btn">
                                <History size={12} className="opacity-40 group-hover/btn:opacity-100" /> Histórico
                            </button>
                            <button className="flex-1 bg-white/[0.03] hover:bg-white/5 border border-white/10 py-2 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all flex items-center justify-center gap-2 group/btn">
                                <ExternalLink size={12} className="opacity-40 group-hover/btn:opacity-100" /> Ver CA
                            </button>
                        </div>
                    </motion.div>
                ))}
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
                <button className="btn-base bg-white/[0.03] border border-border-glass py-4 !rounded-2xl font-black uppercase tracking-widest text-[10px] hover:bg-white/5 transition-all flex items-center justify-center gap-3 group active:scale-95">
                    <History size={16} className="text-text-dim group-hover:text-white transition-colors" /> Histórico de Entregas (Legal Proof)
                </button>
                <button className="btn-base bg-primary text-black py-4 !rounded-2xl font-black uppercase tracking-widest text-[10px] shadow-glow-primary/20 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-3">
                    <ShieldCheck size={16} /> Validar Integridade NR-06
                </button>
            </div>

            <style jsx global>{`
                .shadow-glow-primary {
                    box-shadow: 0 0 20px -5px rgba(59, 130, 246, 0.3);
                }
                .shadow-glow-primary\/10 {
                    box-shadow: 0 0 10px rgba(59, 130, 246, 0.1);
                }
                .shadow-glow-primary\/20 {
                    box-shadow: 0 0 20px rgba(59, 130, 246, 0.2);
                }
                .gradient-text-primary {
                    background: linear-gradient(135deg, #60a5fa 0%, #3b82f6 100%);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                }
            `}</style>
        </div>
    )
}
