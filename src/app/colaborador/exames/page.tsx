
"use client"

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { ChevronLeft, Activity, Calendar, FileText, AlertCircle, Clock, CheckCircle2, Info } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { ActionConfirmationModal } from '@/components/modules/ai/ActionConfirmationModal'

export default function ExamsPage() {
    const [activeTab, setActiveTab] = useState<'PENDING' | 'HISTORY'>('PENDING')
    const [data, setData] = useState<any>(null)
    const [loading, setLoading] = useState(true)
    const [processingAction, setProcessingAction] = useState(false)

    const fetchData = async () => {
        setLoading(true)
        try {
            const res = await fetch('/api/colaborador/dashboard')
            const result = await res.json()
            setData(result)
        } catch (e) {
            console.error(e)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchData()
    }, [])

    if (loading) {
        return (
            <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
                    <p className="text-sm font-black text-white/40 uppercase tracking-widest">Carregando Exames...</p>
                </div>
            </div>
        )
    }

    const exams = data?.evidence?.exams || []
    const pendingExams = exams.filter((e: any) => e.status !== 'COMPLETED')
    const completedExams = exams.filter((e: any) => e.status === 'COMPLETED')

    const currentExams = activeTab === 'PENDING' ? pendingExams : completedExams

    return (
        <div className="min-h-screen bg-slate-950 text-white pb-24 animate-fade-in">
            {/* Header Sticky */}
            <div className="sticky top-0 z-30 bg-slate-950/80 backdrop-blur-xl border-b border-white/5 p-4 flex items-center gap-4">
                <Link href="/colaborador" className="p-2 hover:bg-white/5 rounded-xl transition-colors">
                    <ChevronLeft size={24} />
                </Link>
                <h1 className="text-xl font-black">Meus Exames</h1>
            </div>

            <div className="p-4 md:p-6 max-w-lg mx-auto flex flex-col gap-6">
                {/* Tabs */}
                <div className="flex bg-white/5 p-1 rounded-2xl border border-white/5">
                    <button 
                        onClick={() => setActiveTab('PENDING')}
                        className={`flex-1 py-3 px-4 rounded-xl text-xs font-black uppercase tracking-wider transition-all flex items-center justify-center gap-2 ${
                            activeTab === 'PENDING' ? 'bg-white/10 text-white shadow-lg' : 'text-text-dim hover:text-white'
                        }`}
                    >
                        <Clock size={14} /> Pendentes ({pendingExams.length})
                    </button>
                    <button 
                        onClick={() => setActiveTab('HISTORY')}
                        className={`flex-1 py-3 px-4 rounded-xl text-xs font-black uppercase tracking-wider transition-all flex items-center justify-center gap-2 ${
                            activeTab === 'HISTORY' ? 'bg-white/10 text-white shadow-lg' : 'text-text-dim hover:text-white'
                        }`}
                    >
                        <CheckCircle2 size={14} /> Histórico ({completedExams.length})
                    </button>
                </div>

                {/* Exams List */}
                <div className="flex flex-col gap-4">
                    {currentExams.length === 0 ? (
                        <div className="py-20 text-center flex flex-col items-center gap-4 opacity-40">
                            <Activity size={48} />
                            <p className="text-sm font-bold">Nenhum exame nesta categoria.</p>
                        </div>
                    ) : (
                        currentExams.map((exam: any, idx: number) => (
                            <ExamCard key={exam.id || idx} exam={exam} />
                        ))
                    )}
                </div>
            </div>
        </div>
    )
}

function ExamCard({ exam }: { exam: any }) {
    const isPending = exam.status === 'PENDING' || exam.status === 'CONDUCTED'
    
    return (
        <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`p-5 rounded-3xl border flex flex-col gap-4 relative overflow-hidden transition-all ${
                isPending ? 'bg-warning/5 border-warning/20' : 'bg-success/5 border-success/20'
            }`}
        >
            <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                        isPending ? 'bg-warning/10 text-warning' : 'bg-success/10 text-success'
                    }`}>
                        <Activity size={20} />
                    </div>
                    <div>
                        <h3 className="font-black text-white">{exam.name}</h3>
                        <p className="text-[10px] font-bold text-text-dim uppercase tracking-wider">{exam.code}</p>
                    </div>
                </div>
                <div className={`px-2 py-1 rounded-lg text-[10px] font-black uppercase ${
                    isPending ? 'bg-warning text-slate-950' : 'bg-success/10 text-success border border-success/20'
                }`}>
                    {exam.status === 'PENDING' ? 'Pendente' : exam.status === 'CONDUCTED' ? 'Realizado' : 'Concluído'}
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-2 text-text-dim">
                    <Calendar size={14} />
                    <span className="text-[10px] font-bold uppercase tracking-widest">
                        {isPending ? 'Solicitado em' : 'Data do Exame'}
                    </span>
                    <span className="text-[10px] text-white font-bold ml-auto">
                        {new Date(exam.requestedAt || exam.conductedAt).toLocaleDateString('pt-BR')}
                    </span>
                </div>
                {!isPending && (
                    <div className="flex items-center gap-2 text-text-dim">
                        <CheckCircle2 size={14} />
                        <span className="text-[10px] font-bold uppercase tracking-widest">Resultado</span>
                        <span className="text-[10px] text-white font-bold ml-auto">{exam.result || 'Normal'}</span>
                    </div>
                )}
            </div>

            {isPending && (
                <div className="p-3 bg-warning/10 border border-warning/10 rounded-2xl flex items-start gap-3">
                    <Info size={16} className="text-warning shrink-0 mt-0.5" />
                    <p className="text-[10px] text-warning/80 leading-relaxed font-medium">
                        Você deve realizar este exame para manter sua aptidão atualizada no PCMSO. 
                        Procure o SESMT para encaminhamento para a clínica credenciada.
                    </p>
                </div>
            )}

            {!isPending && exam.validUntil && (
                <div className="flex items-center justify-between pt-2 border-t border-white/5 mt-1">
                    <span className="text-[10px] font-bold text-text-dim uppercase tracking-widest">Válido até</span>
                    <span className="text-[10px] text-success font-black">{new Date(exam.validUntil).toLocaleDateString('pt-BR')}</span>
                </div>
            )}
        </motion.div>
    )
}
