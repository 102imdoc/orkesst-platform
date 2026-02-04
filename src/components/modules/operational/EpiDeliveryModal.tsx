'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
    X, 
    ShieldCheck, 
    FileText, 
    Fingerprint, 
    HardHat, 
    AlertTriangle, 
    ArrowRight,
    CheckCircle2,
    Lock,
    Cpu,
    Boxes,
    FileSignature
} from 'lucide-react'

interface EpiDeliveryModalProps {
    employeeId: string;
    employeeName: string;
    onClose: () => void;
    onSuccess: () => void;
}

export function EpiDeliveryModal({ employeeId, employeeName, onClose, onSuccess }: EpiDeliveryModalProps) {
    const [step, setStep] = useState<'SELECT' | 'TERM' | 'SIGN'>('SELECT')
    const [loading, setLoading] = useState(false)
    const [requirements, setRequirements] = useState<any[]>([])
    const [selectedEpi, setSelectedEpi] = useState<any>(null)
    const [signature, setSignature] = useState('')

    useEffect(() => {
        const fetchRequirements = async () => {
            try {
                const res = await fetch(`/api/operational/employees/${employeeId}/dashboard`)
                const data = await res.json()
                const epis = data.timeline[0]?.epiRequirements || []
                setRequirements(epis.map((name: string) => ({ id: `cat_${name.toLowerCase().replace(/ /g, '_')}`, name })))
            } catch (err) {
                console.error('Erro ao carregar exigências:', err)
            }
        }
        fetchRequirements()
    }, [employeeId])

    const handleDelivery = async () => {
        setLoading(true)
        try {
            const res = await fetch(`/api/operational/employees/${employeeId}/epis/delivery`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    epiId: selectedEpi.id,
                    deliveryDate: new Date().toISOString(),
                    signatureData: signature
                })
            })
            const json = await res.json()
            if (json.success) {
                onSuccess()
            } else {
                alert(`Erro: ${json.error}`)
            }
        } catch (err) {
            console.error('Erro no registro:', err)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/80 backdrop-blur-xl">
            <motion.div 
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                className="glass-card !bg-bg-card border-white/10 w-full max-w-[650px] overflow-hidden relative"
            >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent"></div>
                
                <header className="flex justify-between items-start p-8 border-b border-white/5">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-primary/10 rounded-xl border border-primary/20 shadow-glow-primary/10">
                            <HardHat size={24} className="text-primary" />
                        </div>
                        <div>
                            <div className="flex items-center gap-2 mb-1">
                                <span className="text-[9px] font-black text-white/40 uppercase tracking-[0.2em]">Fluxo de Entrega / OP-8</span>
                                <span className="w-1 h-1 rounded-full bg-white/20"></span>
                                <span className="text-[9px] font-black text-primary uppercase tracking-widest">{employeeName}</span>
                            </div>
                            <h3 className="text-2xl font-black text-white tracking-tighter leading-none m-0">Registro Auditável <span className="gradient-text-primary">EPI</span></h3>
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
                        {step === 'SELECT' && (
                            <motion.div key="select" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }} className="space-y-6">
                                <div className="bg-primary/5 border border-primary/20 p-4 rounded-xl flex gap-4 text-primary group">
                                    <Boxes size={20} className="shrink-0 animate-pulse" />
                                    <p className="text-[11px] font-bold leading-relaxed">
                                        Selecione o equipamento exigido pelo protocolo de risco do GHE. O registro gera prova técnica imediata no dossiê.
                                    </p>
                                </div>
                                
                                <div className="grid grid-cols-1 gap-3">
                                    {requirements.map((req) => (
                                        <button 
                                            key={req.id}
                                            onClick={() => setSelectedEpi(req)}
                                            className={`flex items-center justify-between p-5 rounded-xl border transition-all group ${
                                                selectedEpi?.id === req.id 
                                                ? 'bg-primary/10 border-primary/40 text-white shadow-glow-primary/5' 
                                                : 'bg-white/[0.02] border-white/5 text-text-dim hover:border-white/20'
                                            }`}
                                        >
                                            <div className="flex items-center gap-4">
                                                <div className={`p-2 rounded-lg transition-colors ${selectedEpi?.id === req.id ? 'bg-primary text-black' : 'bg-white/5 groups-hover:bg-primary/20'}`}>
                                                    <ShieldCheck size={16} />
                                                </div>
                                                <div className="text-left">
                                                    <div className="text-sm font-black tracking-tight">{req.name}</div>
                                                    <div className="text-[9px] font-bold opacity-40 uppercase tracking-widest">Exigência Técnica NR-06</div>
                                                </div>
                                            </div>
                                            <ArrowRight size={14} className={`opacity-0 group-hover:opacity-100 transition-opacity ${selectedEpi?.id === req.id ? 'text-primary' : ''}`} />
                                        </button>
                                    ))}
                                </div>

                                <button 
                                    disabled={!selectedEpi}
                                    onClick={() => setStep('TERM')}
                                    className="btn-base bg-primary text-black w-full py-5 !rounded-2xl font-black uppercase tracking-widest text-[11px] shadow-glow-primary hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3 mt-4 disabled:opacity-30"
                                >
                                    Avançar para Termo de Responsabilidade <ArrowRight size={18} />
                                </button>
                            </motion.div>
                        )}

                        {step === 'TERM' && (
                            <motion.div key="term" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }} className="space-y-6">
                                <div className="glass-card !bg-black/20 !p-8 border-white/5 max-h-[350px] overflow-y-auto scrollbar-thin">
                                    <div className="flex items-center gap-3 mb-6">
                                        <FileSignature size={20} className="text-primary" />
                                        <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-white">Termo de Responsabilidade Técnica</h4>
                                    </div>
                                    <div className="text-xs font-medium text-text-muted space-y-5 leading-relaxed">
                                        <p>Declaro para os devidos fins que recebi da empresa o equipamento de proteção individual (EPI) identificado como <strong className="text-white">{selectedEpi.name}</strong>, em perfeitas condições de uso.</p>
                                        <div className="bg-white/[0.02] border border-white/5 p-4 rounded-xl space-y-3">
                                            <div className="flex gap-3">
                                                <div className="w-1 h-1 rounded-full bg-primary mt-1.5 shadow-glow-primary"></div>
                                                <p>Usar o equipamento apenas para a finalidade a que se destina;</p>
                                            </div>
                                            <div className="flex gap-3">
                                                <div className="w-1 h-1 rounded-full bg-primary mt-1.5 shadow-glow-primary"></div>
                                                <p>Responsabilizar-me pela guarda e conservação;</p>
                                            </div>
                                            <div className="flex gap-3">
                                                <div className="w-1 h-1 rounded-full bg-primary mt-1.5 shadow-glow-primary"></div>
                                                <p>Comunicar ao empregador qualquer alteração que o torne impróprio;</p>
                                            </div>
                                            <div className="flex gap-3">
                                                <div className="w-1 h-1 rounded-full bg-primary mt-1.5 shadow-glow-primary"></div>
                                                <p>Devolver o EPI quando do desligamento ou substituição.</p>
                                            </div>
                                        </div>
                                        <p className="bg-error/5 text-error/60 p-3 rounded-lg text-[10px] italic border border-error/10">
                                            Estou ciente que o não uso do EPI constitui ato faltoso, conforme NR-01 e CLT Art. 158.
                                        </p>
                                    </div>
                                </div>
                                <button 
                                    onClick={() => setStep('SIGN')}
                                    className="btn-base bg-primary text-black w-full py-5 !rounded-2xl font-black uppercase tracking-widest text-[11px] shadow-glow-primary hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3"
                                >
                                    Aceitar e Prosseguir para Assinatura <ArrowRight size={18} />
                                </button>
                            </motion.div>
                        )}

                        {step === 'SIGN' && (
                            <motion.div key="sign" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center py-6 text-center space-y-8">
                                <div className="w-24 h-24 bg-primary/10 rounded-full border-2 border-primary/30 flex items-center justify-center text-primary shadow-glow-primary relative">
                                    <Fingerprint size={48} className="animate-pulse" />
                                    <div className="absolute inset-x-0 -bottom-1 flex justify-center">
                                        <div className="bg-primary text-black text-[7px] font-black px-2 py-0.5 rounded uppercase tracking-tighter">Biometria Ativa</div>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <h3 className="text-2xl font-black text-white tracking-tighter">Autenticação do <span className="gradient-text-primary">Colaborador</span></h3>
                                    <p className="text-xs font-medium text-text-dim max-w-[320px] leading-relaxed">
                                        O colaborador deve confirmar o recebimento via senha pessoal ou biometria facial para fechar o ciclo de custódia.
                                    </p>
                                </div>
                                <div className="w-full max-w-xs relative group">
                                    <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-dim group-focus-within:text-primary transition-all" />
                                    <input 
                                        type="password" 
                                        placeholder="PIN DE SEGURANÇA"
                                        value={signature}
                                        onChange={(e) => setSignature(e.target.value)}
                                        className="w-full bg-bg-card border border-border-glass rounded-xl py-4 pl-12 pr-6 text-center text-xl font-black tracking-[0.5em] text-white outline-none focus:border-primary transition-all shadow-glow"
                                    />
                                </div>
                                <button 
                                    disabled={!signature || loading}
                                    onClick={handleDelivery}
                                    className="btn-base bg-secondary text-black w-full py-5 !rounded-2xl font-black uppercase tracking-widest text-[11px] shadow-glow-secondary hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3"
                                >
                                    {loading ? 'Sincronizando Dossiê...' : 'Confirmar e Finalizar Entrega'}
                                    {!loading && <CheckCircle2 size={18} />}
                                </button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                <footer className="p-8 border-t border-white/5 bg-white/[0.02] flex justify-between items-center">
                    <button 
                        onClick={() => {
                            if (step === 'TERM') setStep('SELECT')
                            if (step === 'SIGN') setStep('TERM')
                        }} 
                        disabled={step === 'SELECT'}
                        className="text-[10px] font-black uppercase tracking-widest text-text-dim hover:text-white disabled:opacity-0 transition-colors flex items-center gap-2"
                    >
                        <ArrowRight size={14} className="rotate-180" /> Voltar
                    </button>
                    <div className="flex gap-3">
                        {['SELECT', 'TERM', 'SIGN'].map((s) => (
                            <div key={s} className={`w-1.5 h-1.5 rounded-full transition-all duration-500 ${step === s ? 'bg-primary w-6 shadow-glow-primary' : 'bg-white/10'}`} />
                        ))}
                    </div>
                </footer>
            </motion.div>
        </div>
    )
}
