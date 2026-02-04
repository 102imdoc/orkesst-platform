'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
    Stethoscope, 
    X, 
    Calendar, 
    Info, 
    CheckCircle2, 
    ChevronRight, 
    ListChecks,
    Activity,
    ShieldCheck,
    ArrowRight,
    ClipboardList,
    Cpu,
    History as HistoryIcon
} from 'lucide-react'

interface AsoRequestModalProps {
    employeeId: string
    employeeName: string
    onClose: () => void
    onSuccess: () => void
}

export function AsoRequestModal({ employeeId, employeeName, onClose, onSuccess }: AsoRequestModalProps) {
    const [step, setStep] = useState<'TYPE' | 'SUCCESS'>('TYPE')
    const [loading, setLoading] = useState(false)
    const [formData, setFormData] = useState({
        asoType: 'PERIODICO' as 'ADMISSIONAL' | 'PERIODICO' | 'DEMISSIONAL' | 'RETORNO_TRABALHO' | 'MUDANCA_FUNCAO',
        eventDate: new Date().toISOString().split('T')[0]
    })
    const [requiredExams, setRequiredExams] = useState<any[]>([])

    useEffect(() => {
        const fetchExams = async () => {
            try {
                const res = await fetch(`/api/operational/employees/${employeeId}/pcmso-requirements`)
                const data = await res.json()
                if (data.exams) setRequiredExams(data.exams)
            } catch (error) {
                console.error('Erro ao buscar requisitos PCMSO:', error)
            }
        }
        fetchExams()
    }, [employeeId])

    const handleSubmit = async () => {
        setLoading(true)
        try {
            const res = await fetch(`/api/operational/employees/${employeeId}/aso`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    asoType: formData.asoType,
                    eventDate: formData.eventDate,
                    authorId: 'user_dev_01'
                })
            })

            if (res.ok) {
                setStep('SUCCESS')
            } else {
                alert('Erro ao solicitar ASO. Verifique o contrato e permissões.')
            }
        } catch (error) {
            console.error(error)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/80 backdrop-blur-xl">
            <motion.div 
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                className="glass-card !bg-bg-card border-white/10 w-full max-w-[600px] overflow-hidden relative"
            >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-secondary to-transparent"></div>
                
                <header className="flex justify-between items-start p-8 border-b border-white/5">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-secondary/10 rounded-xl border border-secondary/20 shadow-glow-secondary/10">
                            <Stethoscope size={24} className="text-secondary" />
                        </div>
                        <div>
                            <div className="flex items-center gap-2 mb-1">
                                <span className="text-[9px] font-black text-white/40 uppercase tracking-[0.2em]">Fluxo Técnico / OP-7</span>
                                <span className="w-1 h-1 rounded-full bg-white/20"></span>
                                <span className="text-[9px] font-black text-secondary uppercase tracking-widest">{employeeName}</span>
                            </div>
                            <h3 className="text-2xl font-black text-white tracking-tighter leading-none m-0">Requisição de <span className="gradient-text-secondary">ASO</span></h3>
                        </div>
                    </div>
                    <button 
                        onClick={onClose}
                        className="p-3 bg-white/5 border border-border-glass rounded-xl hover:bg-error/20 hover:text-error transition-all"
                    >
                        <X size={20} />
                    </button>
                </header>

                <div className="p-8">
                    <AnimatePresence mode="wait">
                        {step === 'TYPE' ? (
                            <motion.div 
                                key="type" 
                                initial={{ opacity: 0, x: -10 }} 
                                animate={{ opacity: 1, x: 0 }} 
                                exit={{ opacity: 0, x: 10 }}
                                className="space-y-8"
                            >
                                <div className="space-y-4">
                                    <label className="label-caps !text-text-dim !text-[10px]">Categoria do Atestado Ocupacional</label>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                        {[
                                            { id: 'ADMISSIONAL', label: 'Admissional', icon: ShieldCheck },
                                            { id: 'PERIODICO', label: 'Periódico', icon: Activity },
                                            { id: 'DEMISSIONAL', label: 'Demissional', icon: ClipboardList },
                                            { id: 'RETORNO_TRABALHO', label: 'Retorno ao Trabalho', icon: HistoryIcon },
                                            { id: 'MUDANCA_FUNCAO', label: 'Mudança de Função', icon: Cpu }
                                        ].map(type => (
                                            <button 
                                                key={type.id}
                                                onClick={() => setFormData({...formData, asoType: type.id as any})}
                                                className={`flex items-center justify-between p-4 rounded-xl border transition-all group ${
                                                    formData.asoType === type.id 
                                                    ? 'bg-secondary/10 border-secondary/40 text-white shadow-glow-secondary/5' 
                                                    : 'bg-white/[0.02] border-white/5 text-text-dim hover:border-white/20'
                                                }`}
                                            >
                                                <div className="flex items-center gap-3">
                                                    <type.icon size={16} className={formData.asoType === type.id ? 'text-secondary' : 'opacity-40'} />
                                                    <span className="text-sm font-bold">{type.label}</span>
                                                </div>
                                                <ArrowRight size={14} className={`opacity-0 group-hover:opacity-100 transition-opacity ${formData.asoType === type.id ? 'text-secondary' : ''}`} />
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {requiredExams.length > 0 && (
                                    <div className="space-y-4">
                                        <label className="label-caps !text-text-dim !text-[10px]">Exames Vinculados (Protocolo GHE em Vigor)</label>
                                        <div className="bg-white/[0.02] rounded-2xl border border-white/5 overflow-hidden">
                                            {requiredExams.map((exam, idx) => (
                                                <div key={idx} className="flex items-center justify-between p-4 border-b border-white/5 last:border-0 group">
                                                    <div className="flex items-center gap-4">
                                                        <div className="p-2 bg-white/5 rounded-lg group-hover:bg-secondary/10 transition-colors">
                                                            <ListChecks size={16} className="text-secondary" />
                                                        </div>
                                                        <div>
                                                            <div className="text-[11px] font-black text-white">{exam.name}</div>
                                                            <div className="text-[9px] font-bold text-text-dim uppercase tracking-tighter">{exam.base}</div>
                                                        </div>
                                                    </div>
                                                    <div className="px-2 py-0.5 bg-white/5 rounded text-[8px] font-black text-text-muted uppercase">Obrigatório</div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-end">
                                    <div className="space-y-4">
                                        <label className="label-caps !text-text-dim !text-[10px]">Data Prevista para Encaminhamento</label>
                                        <div className="relative group">
                                            <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-text-dim group-focus-within:text-secondary transition-colors" size={18} />
                                            <input 
                                                type="date" 
                                                value={formData.eventDate}
                                                onChange={e => setFormData({...formData, eventDate: e.target.value})}
                                                className="w-full bg-bg-card border border-border-glass rounded-xl py-4 pl-12 pr-6 text-sm font-black text-white outline-none focus:border-secondary transition-all shadow-glow hover:bg-bg-hover"
                                            />
                                        </div>
                                    </div>
                                    <button 
                                        onClick={handleSubmit}
                                        disabled={loading}
                                        className="btn-base bg-secondary text-black w-full py-5 !rounded-2xl font-black uppercase tracking-widest text-[11px] shadow-glow-secondary hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3"
                                    >
                                        {loading ? 'Processando Protocolo...' : 'Gerar Guia de Encaminhamento'}
                                        {!loading && <ArrowRight size={18} />}
                                    </button>
                                </div>
                            </motion.div>
                        ) : (
                            <motion.div 
                                key="success" 
                                initial={{ opacity: 0, scale: 0.9 }} 
                                animate={{ opacity: 1, scale: 1 }} 
                                className="flex flex-col items-center py-10 text-center"
                            >
                                <div className="w-24 h-24 bg-success/10 rounded-full border-2 border-success/30 flex items-center justify-center mb-8 shadow-glow-success relative">
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        transition={{ type: 'spring', damping: 10, stiffness: 100, delay: 0.2 }}
                                    >
                                        <CheckCircle2 size={48} className="text-success" />
                                    </motion.div>
                                    <div className="absolute inset-0 rounded-full border border-success animate-ping-slow opacity-20"></div>
                                </div>
                                <h3 className="text-3xl font-black text-white tracking-tighter mb-4">Protocolo <span className="gradient-text-secondary">Pivoteado!</span></h3>
                                <p className="text-sm font-medium text-text-muted max-w-[400px] leading-relaxed mb-10">
                                    A guia técnica de encaminhamento para o <strong>ASO {formData.asoType}</strong> foi indexada e transmitida para o centro médico credenciado.
                                </p>
                                <button 
                                    onClick={onSuccess} 
                                    className="btn-base bg-white/[0.03] border border-white/10 text-white w-full max-w-[280px] py-4 rounded-2xl font-black uppercase tracking-widest text-[10px] hover:bg-white/10 transition-all"
                                >
                                    Concluir Camada de Saúde
                                </button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </motion.div>

            <style jsx global>{`
                .animate-ping-slow {
                    animation: ping 3s cubic-bezier(0, 0, 0.2, 1) infinite;
                }
                @keyframes ping {
                    75%, 100% {
                        transform: scale(1.5);
                        opacity: 0;
                    }
                }
            `}</style>
        </div>
    )
}
