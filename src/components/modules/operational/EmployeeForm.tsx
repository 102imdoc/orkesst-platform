'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
    User,
    Briefcase,
    MapPin,
    ShieldCheck,
    ArrowRight,
    ArrowLeft,
    Save,
    Info,
    Fingerprint,
    Activity,
    CheckCircle2
} from 'lucide-react'

interface EmployeeFormProps {
    empresaId: string
    onClose: () => void
    onSuccess: () => void
}

export function EmployeeForm({ empresaId, onClose, onSuccess }: EmployeeFormProps) {
    const [step, setStep] = useState(1)
    const [loading, setLoading] = useState(false)
    const [structure, setStructure] = useState<any[]>([])

    const [formData, setFormData] = useState({
        name: '',
        cpf: '',
        admissionDate: new Date().toISOString().split('T')[0],
        unidadeId: '',
        setorId: '',
        postoId: '',
        cargoId: '',
        gheId: '',
        linkType: 'CLT'
    })

    useEffect(() => {
        const fetchStructure = async () => {
            const res = await fetch(`/api/operational/structure?companyId=${empresaId}`)
            const data = await res.json()
            setStructure(data || [])
        }
        fetchStructure()
    }, [empresaId])

    const handleSubmit = async () => {
        setLoading(true)
        try {
            const res = await fetch('/api/operational/employees', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    type: 'CREATE',
                    empresaId,
                    ...formData,
                    authorId: 'user_dev_01'
                })
            })
            if (res.ok) {
                onSuccess()
            }
        } catch (err) {
            console.error(err)
        } finally {
            setLoading(false)
        }
    }

    const selectedUnidade = structure.find(u => u.id === formData.unidadeId)
    const selectedSetor = selectedUnidade?.setores?.find((s: any) => s.id === formData.setorId)
    const selectedPosto = selectedSetor?.postosTrabalho?.find((p: any) => p.id === formData.postoId)

    return (
        <div className="employee-form glass-card !p-0 !border-border-glass/60 shadow-glow-primary/10 overflow-hidden w-full max-w-2xl bg-bg-card/40 backdrop-blur-2xl">
            <header className="form-header bg-bg-hover/50 p-10 border-b border-border-glass flex flex-col items-center gap-8">
                <div className="steps-indicator flex items-center gap-4">
                    {[1, 2, 3].map((num) => (
                        <div key={num} className="flex items-center">
                            <div className={`w-10 h-10 rounded-2xl flex items-center justify-center text-xs font-black transition-all border ${
                                step >= num 
                                ? 'bg-primary border-primary shadow-glow-primary text-black' 
                                : 'bg-bg-card border-border-glass text-text-dim'
                            }`}>
                                {step > num ? <CheckCircle2 size={16} /> : num}
                            </div>
                            {num < 3 && <div className={`w-12 h-0.5 mx-2 rounded-full transition-all ${step > num ? 'bg-primary' : 'bg-border-glass'}`}></div>}
                        </div>
                    ))}
                </div>
                <div className="text-center">
                    <h4 className="text-2xl font-black text-white tracking-tighter !m-0 uppercase">Admissão Técnica</h4>
                    <p className="text-[10px] font-black text-text-dim uppercase tracking-[0.2em] mt-2">Protocolo de Registro eSocial S-2200</p>
                </div>
            </header>

            <div className="form-content p-10 min-h-[380px]">
                <AnimatePresence mode="wait">
                    {step === 1 && (
                        <motion.div 
                            key="step1"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="space-y-8"
                        >
                            <div className="flex items-center gap-3 pb-4 border-b border-border-glass/30">
                                <User size={20} className="text-primary" />
                                <h5 className="text-sm font-black text-white uppercase tracking-wider !m-0">Dados de Identificação</h5>
                            </div>
                            <div className="space-y-6">
                                <div className="space-y-2">
                                    <label className="label-caps !text-[10px]">Nome Completo</label>
                                    <input
                                        type="text"
                                        placeholder="Ex: Maria Oliveira"
                                        className="w-full bg-bg-hover border border-border-glass rounded-2xl py-4 px-6 text-sm font-black text-white focus:outline-none focus:border-primary transition-all shadow-glow"
                                        value={formData.name}
                                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="label-caps !text-[10px]">CPF do Trabalhador</label>
                                        <input
                                            type="text"
                                            placeholder="000.000.000-00"
                                            className="w-full bg-bg-hover border border-border-glass rounded-2xl py-4 px-6 text-sm font-mono font-bold text-white focus:outline-none focus:border-primary transition-all shadow-glow"
                                            value={formData.cpf}
                                            onChange={e => setFormData({ ...formData, cpf: e.target.value })}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="label-caps !text-[10px]">Data de Início</label>
                                        <input
                                            type="date"
                                            className="w-full bg-bg-hover border border-border-glass rounded-2xl py-4 px-6 text-sm font-black text-white focus:outline-none focus:border-primary transition-all shadow-glow"
                                            value={formData.admissionDate}
                                            onChange={e => setFormData({ ...formData, admissionDate: e.target.value })}
                                        />
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {step === 2 && (
                        <motion.div 
                            key="step2"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="space-y-8"
                        >
                            <div className="flex items-center gap-3 pb-4 border-b border-border-glass/30">
                                <Fingerprint size={20} className="text-secondary" />
                                <h5 className="text-sm font-black text-white uppercase tracking-wider !m-0">Alocação Estrutural</h5>
                            </div>
                            <div className="space-y-6">
                                <div className="space-y-2">
                                    <label className="label-caps !text-[10px]">Unidade Operacional</label>
                                    <select
                                        className="w-full bg-bg-hover border border-border-glass rounded-2xl py-4 px-6 text-sm font-black text-white appearance-none focus:outline-none focus:border-secondary transition-all shadow-glow cursor-pointer"
                                        value={formData.unidadeId}
                                        onChange={e => setFormData({ ...formData, unidadeId: e.target.value, setorId: '', postoId: '', cargoId: '' })}
                                    >
                                        <option value="">Selecione a Unidade...</option>
                                        {structure.map(u => <option key={u.id} value={u.id}>{u.name}</option>)}
                                    </select>
                                </div>
                                <div className="grid grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="label-caps !text-[10px]">Setor</label>
                                        <select
                                            className="w-full bg-bg-hover border border-border-glass rounded-2xl py-4 px-6 text-sm font-black text-white appearance-none focus:outline-none focus:border-secondary transition-all shadow-glow disabled:opacity-20 cursor-pointer"
                                            value={formData.setorId}
                                            disabled={!formData.unidadeId}
                                            onChange={e => setFormData({ ...formData, setorId: e.target.value, postoId: '', cargoId: '' })}
                                        >
                                            <option value="">Selecione o Setor...</option>
                                            {selectedUnidade?.setores?.map((s: any) => <option key={s.id} value={s.id}>{s.name}</option>)}
                                        </select>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="label-caps !text-[10px]">Posto de Trabalho</label>
                                        <select
                                            className="w-full bg-bg-hover border border-border-glass rounded-2xl py-4 px-6 text-sm font-black text-white appearance-none focus:outline-none focus:border-secondary transition-all shadow-glow disabled:opacity-20 cursor-pointer"
                                            value={formData.postoId}
                                            disabled={!formData.setorId}
                                            onChange={e => setFormData({ ...formData, postoId: e.target.value, cargoId: '' })}
                                        >
                                            <option value="">Selecione o Posto...</option>
                                            {selectedSetor?.postosTrabalho?.map((p: any) => <option key={p.id} value={p.id}>{p.name}</option>)}
                                        </select>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="label-caps !text-[10px]">Cargo / Função Técnica</label>
                                    <select
                                        className="w-full bg-bg-hover border border-border-glass rounded-2xl py-4 px-6 text-sm font-black text-white appearance-none focus:outline-none focus:border-secondary transition-all shadow-glow disabled:opacity-20 cursor-pointer"
                                        value={formData.cargoId}
                                        disabled={!formData.postoId}
                                        onChange={e => setFormData({ ...formData, cargoId: e.target.value })}
                                    >
                                        <option value="">Selecione o Cargo...</option>
                                        {selectedPosto?.cargos?.map((c: any) => <option key={c.id} value={c.id}>{c.name}</option>)}
                                    </select>
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {step === 3 && (
                        <motion.div 
                            key="step3"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="space-y-8"
                        >
                            <div className="flex items-center gap-3 pb-4 border-b border-border-glass/30">
                                <ShieldCheck size={20} className="text-success" />
                                <h5 className="text-sm font-black text-white uppercase tracking-wider !m-0">Confirmação de Governança</h5>
                            </div>
                            
                            <div className="preview-box bg-bg-hover/80 border border-border-glass p-8 rounded-3xl space-y-4 shadow-glow">
                                <div className="grid grid-cols-2 gap-y-4 gap-x-8">
                                    <div className="space-y-1">
                                        <p className="text-[9px] font-black text-text-dim uppercase tracking-widest leading-none">Colaborador</p>
                                        <p className="text-sm font-black text-white leading-tight">{formData.name}</p>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-[9px] font-black text-text-dim uppercase tracking-widest leading-none">CPF</p>
                                        <p className="text-sm font-mono font-bold text-white leading-tight">{formData.cpf}</p>
                                    </div>
                                    <div className="col-span-full h-px bg-border-glass my-2"></div>
                                    <div className="space-y-1">
                                        <p className="text-[9px] font-black text-text-dim uppercase tracking-widest leading-none">Vínculo Estrutural</p>
                                        <p className="text-sm font-black text-white leading-tight">{selectedUnidade?.name} / {selectedSetor?.name}</p>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-[9px] font-black text-text-dim uppercase tracking-widest leading-none">Posto de Trabalho</p>
                                        <p className="text-sm font-black text-white leading-tight">{selectedPosto?.name}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="governance-alert bg-primary/5 border border-primary/20 p-6 rounded-2xl flex gap-5 items-start">
                                <div className="p-2 bg-primary/10 rounded-lg">
                                    <Info size={18} className="text-primary" />
                                </div>
                                <p className="text-xs font-bold text-white/80 leading-relaxed !m-0">
                                    Ao confirmar, o sistema vinculará automaticamente o trabalhador ao **GHE derivado** deste posto, 
                                    ativando a agenda de exames do **PCMSO** e os eventos de **SST** do eSocial.
                                </p>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            <footer className="form-footer bg-bg-hover/30 p-10 border-t border-border-glass flex justify-between items-center">
                {step > 1 ? (
                    <button 
                        className="btn-base bg-bg-hover border border-border-glass font-black uppercase tracking-widest text-[10px] px-8 py-4 rounded-xl hover:bg-bg-card transition-all flex items-center gap-2" 
                        onClick={() => setStep(step - 1)}
                    >
                        <ArrowLeft size={16} /> Voltar
                    </button>
                ) : (
                    <button 
                        className="btn-base bg-bg-hover border border-border-glass font-black uppercase tracking-widest text-[10px] px-8 py-4 rounded-xl hover:bg-bg-card transition-all" 
                        onClick={onClose}
                    >
                        Cancelar
                    </button>
                )}

                {step < 3 ? (
                    <button
                        className="btn-base btn-primary-glow px-10 py-4 !rounded-xl shadow-glow-primary flex items-center gap-3 disabled:opacity-20"
                        onClick={() => setStep(step + 1)}
                        disabled={step === 1 ? !formData.name || !formData.cpf : !formData.cargoId}
                    >
                        Próximo <ArrowRight size={18} />
                    </button>
                ) : (
                    <button 
                        className="btn-base bg-success text-black font-black uppercase tracking-widest text-[10px] px-10 py-4 !rounded-xl shadow-glow-success flex items-center gap-3 disabled:opacity-50" 
                        onClick={handleSubmit} 
                        disabled={loading}
                    >
                        {loading ? 'Sincronizando...' : 'Finalizar Admissão'} <Save size={18} />
                    </button>
                )}
            </footer>
        </div>
    )
}
