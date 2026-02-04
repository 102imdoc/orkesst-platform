'use client'

import { motion } from 'framer-motion'
import { 
    Stethoscope, 
    Calendar, 
    AlertCircle, 
    CheckCircle2, 
    FlaskConical, 
    Clock, 
    ChevronRight,
    ShieldCheck,
    AlertTriangle,
    Activity,
    ClipboardCheck,
    History
} from 'lucide-react'

interface ExamRequirement {
    id: string
    name: string
    type: 'CLINICAL' | 'COMPLEMENTARY'
    code: string
    lastDate?: string
    nextDate?: string
    status: 'VALID' | 'EXPIRED' | 'PENDING' | 'GAP'
}

interface MedicalSurveillancePanelProps {
    exams: ExamRequirement[]
    asoStatus: string
}

export function MedicalSurveillancePanel({ exams, asoStatus }: MedicalSurveillancePanelProps) {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    }

    const itemVariants = {
        hidden: { opacity: 0, x: -10 },
        visible: { opacity: 1, x: 0 }
    }

    return (
        <div className="flex flex-col gap-6">
            <header className="flex justify-between items-center bg-white/[0.02] border border-border-glass p-6 rounded-2xl relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-1 h-full bg-success shadow-glow-success"></div>
                <div className="flex items-center gap-5">
                    <div className="p-3 bg-success/10 rounded-xl border border-success/20 shadow-glow-success/10 group-hover:scale-110 transition-transform duration-500">
                        <Stethoscope size={24} className="text-success" />
                    </div>
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <span className="text-[9px] font-black text-white/40 uppercase tracking-[0.2em]">Normativa NR-07</span>
                            <span className="w-1 h-1 rounded-full bg-white/20"></span>
                            <span className="text-[9px] font-black text-success uppercase tracking-widest">Protocolo de Vigilância Ativo</span>
                        </div>
                        <h3 className="text-2xl font-black text-white tracking-tighter leading-none mb-1">Medicine <span className="gradient-text-secondary">Cockpit</span></h3>
                        <p className="text-[10px] font-bold text-text-dim uppercase tracking-widest">Gestão Dinâmica de PCMSO e ASO</p>
                    </div>
                </div>
                <div className={`flex flex-col items-end px-6 py-3 rounded-xl border ${
                    asoStatus === 'VALID' 
                    ? 'bg-success/5 border-success/20 text-success shadow-glow-success/5' 
                    : 'bg-error/5 border-error/20 text-error shadow-glow-error/5'
                }`}>
                    <span className="text-[8px] font-black uppercase tracking-widest mb-1 opacity-60">Status de ASO</span>
                    <div className="flex items-center gap-2">
                        {asoStatus === 'VALID' ? <ShieldCheck size={14} /> : <AlertTriangle size={14} />}
                        <span className="text-sm font-black uppercase tracking-tighter">ASO {asoStatus}</span>
                    </div>
                </div>
            </header>

            <motion.div 
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-1 gap-4"
            >
                {exams.map((exam) => (
                    <motion.div 
                        key={exam.id}
                        variants={itemVariants}
                        className="glass-card !p-0 group hover:border-white/20 transition-all shadow-glow overflow-hidden"
                    >
                        <div className="flex items-stretch">
                            <div className={`w-1.5 ${
                                exam.status === 'VALID' ? 'bg-success' : 
                                exam.status === 'GAP' ? 'bg-warning' : 'bg-error'
                            }`} />
                            <div className="flex-1 p-5 flex flex-col md:flex-row md:items-center justify-between gap-6">
                                <div className="flex items-center gap-5">
                                    <div className="p-3 bg-white/5 rounded-2xl border border-white/10 group-hover:rotate-6 transition-transform">
                                        {exam.type === 'CLINICAL' ? (
                                            <Stethoscope size={20} className="text-text-dim group-hover:text-success transition-colors" />
                                        ) : (
                                            <FlaskConical size={20} className="text-text-dim group-hover:text-secondary transition-colors" />
                                        )}
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-2 mb-1">
                                            <span className="text-[8px] font-black text-text-dim uppercase tracking-[0.2em]">{exam.type}</span>
                                            <span className="w-1 h-1 rounded-full bg-white/10"></span>
                                            <span className="text-[8px] font-mono text-text-muted">{exam.code}</span>
                                        </div>
                                        <h4 className="text-base font-black text-white tracking-tight leading-none group-hover:text-success transition-colors">{exam.name}</h4>
                                    </div>
                                </div>

                                <div className="flex items-center gap-8">
                                    <div className="flex flex-col items-end">
                                        <span className="text-[8px] font-black text-text-dim uppercase tracking-widest mb-1 leading-none">Último Exame</span>
                                        <div className="flex items-center gap-2 text-[10px] font-bold text-white/80">
                                            <Calendar size={12} className="opacity-40" />
                                            {exam.lastDate || 'S/ DATA'}
                                        </div>
                                    </div>
                                    <div className="flex flex-col items-end">
                                        <span className="text-[8px] font-black text-text-dim uppercase tracking-widest mb-1 leading-none">Próximo Vencimento</span>
                                        <div className="flex items-center gap-2 text-[10px] font-bold text-warning">
                                            <Clock size={12} className="opacity-40" />
                                            {exam.nextDate || 'PENDENTE'}
                                        </div>
                                    </div>
                                    <div className={`px-3 py-1.5 rounded-lg border text-[9px] font-black uppercase tracking-tight ${
                                        exam.status === 'VALID' ? 'bg-success/10 border-success/20 text-success' :
                                        exam.status === 'GAP' ? 'bg-warning/10 border-warning/20 text-warning' :
                                        'bg-error/10 border-error/20 text-error'
                                    }`}>
                                        {exam.status}
                                    </div>
                                    <button className="p-2 text-text-dim hover:text-white transition-colors">
                                        <ChevronRight size={18} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
                <button className="btn-base bg-white/[0.03] border border-border-glass py-4 !rounded-2xl font-black uppercase tracking-widest text-[10px] hover:bg-white/5 transition-all flex items-center justify-center gap-3 group active:scale-95">
                    <History size={16} className="text-text-dim group-hover:text-white transition-colors" /> Histórico Clínico Total
                </button>
                <button className="btn-base bg-success text-black py-4 !rounded-2xl font-black uppercase tracking-widest text-[10px] shadow-glow-success/20 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-3">
                    <ClipboardCheck size={16} /> Ver Prontuário Detalhado
                </button>
            </div>

            <style jsx global>{`
                .shadow-glow-success {
                    box-shadow: 0 0 20px -5px rgba(34, 197, 94, 0.3);
                }
                .shadow-glow-success\/10 {
                    box-shadow: 0 0 10px rgba(34, 197, 94, 0.1);
                }
                .shadow-glow-success\/20 {
                    box-shadow: 0 0 20px rgba(34, 197, 94, 0.2);
                }
            `}</style>
        </div>
    )
}
