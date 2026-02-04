'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { AlertCircle, X, Calendar, Activity, Info, FileText, CheckCircle2 } from 'lucide-react'

interface CatRegistrationModalProps {
    employeeId: string
    employeeName: string
    onClose: () => void
    onSuccess: () => void
}

export function CatRegistrationModal({ employeeId, employeeName, onClose, onSuccess }: CatRegistrationModalProps) {
    const [step, setStep] = useState<'FORM' | 'SUCCESS'>('FORM')
    const [loading, setLoading] = useState(false)
    const [formData, setFormData] = useState({
        occurrenceDate: new Date().toISOString().split('T')[0],
        type: 'TYPICAL' as 'TYPICAL' | 'TRAJETO' | 'DISEASE',
        severity: 'LEVE' as 'LEVE' | 'MODERADA' | 'GRAVE' | 'OBITO',
        description: '',
        bodyPart: '',
        agent: ''
    })

    const handleSubmit = async () => {
        setLoading(true)
        try {
            const res = await fetch(`/api/operational/employees/${employeeId}/cat`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    occurrenceDate: formData.occurrenceDate,
                    type: formData.type,
                    severity: formData.severity,
                    description: formData.description,
                    bodyPart: formData.bodyPart,
                    agent: formData.agent,
                    authorId: 'user_dev_01' // Simulado
                })
            })

            if (res.ok) {
                setStep('SUCCESS')
            } else {
                alert('Erro ao registrar CAT. Verifique as permissões.')
            }
        } catch (error) {
            console.error(error)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="modal-overlay" style={{
            position: 'fixed', inset: 0, zIndex: 100,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: '20px', background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(8px)'
        }}>
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="modal-content glass"
                style={{
                    width: '100%', maxWidth: '600px', background: 'var(--bg-main)',
                    borderRadius: '24px', border: '1px solid var(--border-glass)',
                    overflow: 'hidden', color: 'white'
                }}
            >
                <div style={{ padding: '24px', position: 'relative' }}>
                    <button onClick={onClose} style={{
                        position: 'absolute', top: '24px', right: '24px',
                        background: 'transparent', border: 'none', color: 'var(--text-dim)', cursor: 'pointer'
                    }}>
                        <X size={24} />
                    </button>

                    <AnimatePresence mode="wait">
                        {step === 'FORM' ? (
                            <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
                                    <div style={{ padding: '10px', background: 'rgba(239, 68, 68, 0.2)', borderRadius: '12px', color: '#ef4444' }}>
                                        <AlertCircle size={24} />
                                    </div>
                                    <div>
                                        <h3 style={{ margin: 0 }}>Registrar CAT (S-2210)</h3>
                                        <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-dim)' }}>
                                            Abrindo protocolo para: <strong>{employeeName}</strong>
                                        </p>
                                    </div>
                                </div>

                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
                                    <div>
                                        <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, marginBottom: '8px', color: 'var(--text-dim)' }}>DATA DA OCORRÊNCIA</label>
                                        <div style={{ position: 'relative' }}>
                                            <Calendar size={14} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)' }} />
                                            <input 
                                                type="date" 
                                                value={formData.occurrenceDate}
                                                onChange={e => setFormData({...formData, occurrenceDate: e.target.value})}
                                                style={{ width: '100%', padding: '12px 12px 12px 36px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '10px', color: 'white' }}
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, marginBottom: '8px', color: 'var(--text-dim)' }}>TIPO DE ACIDENTE</label>
                                        <select 
                                            value={formData.type}
                                            onChange={e => setFormData({...formData, type: e.target.value as any})}
                                            style={{ width: '100%', padding: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '10px', color: 'white' }}
                                        >
                                            <option value="TYPICAL">Típico</option>
                                            <option value="TRAJETO">Trajeto</option>
                                            <option value="DISEASE">Doença Ocupacional</option>
                                        </select>
                                    </div>
                                </div>

                                <div style={{ marginBottom: '16px' }}>
                                    <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, marginBottom: '8px', color: 'var(--text-dim)' }}>GRAVIDADE ESTIMADA</label>
                                    <div style={{ display: 'flex', gap: '8px' }}>
                                        {['LEVE', 'MODERADA', 'GRAVE', 'OBITO'].map(sev => (
                                            <button 
                                                key={sev}
                                                onClick={() => setFormData({...formData, severity: sev as any})}
                                                style={{
                                                    flex: 1, padding: '10px', borderRadius: '10px', fontSize: '0.7rem', fontWeight: 800,
                                                    border: '1px solid',
                                                    background: formData.severity === sev ? 'rgba(239, 68, 68, 0.2)' : 'rgba(255,255,255,0.05)',
                                                    borderColor: formData.severity === sev ? '#ef4444' : 'rgba(255,255,255,0.1)',
                                                    color: formData.severity === sev ? '#ef4444' : 'var(--text-dim)',
                                                    cursor: 'pointer'
                                                }}
                                            >
                                                {sev}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div style={{ marginBottom: '16px' }}>
                                    <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, marginBottom: '8px', color: 'var(--text-dim)' }}>DESCRIÇÃO DA OCORRÊNCIA</label>
                                    <textarea 
                                        rows={3}
                                        value={formData.description}
                                        onChange={e => setFormData({...formData, description: e.target.value})}
                                        placeholder="Descreva o que aconteceu..."
                                        style={{ width: '100%', padding: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '10px', color: 'white', resize: 'none' }}
                                    />
                                </div>

                                <button 
                                    onClick={handleSubmit}
                                    disabled={loading}
                                    style={{
                                        width: '100%', padding: '16px', background: '#ef4444', color: 'white',
                                        borderRadius: '12px', border: 'none', fontWeight: 800, cursor: 'pointer',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px'
                                    }}
                                >
                                    {loading ? 'Processando...' : 'GERAR PROTOCOLO CAT'}
                                </button>
                            </motion.div>
                        ) : (
                            <motion.div key="success" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} style={{ textAlign: 'center', padding: '20px 0' }}>
                                <div style={{ width: '64px', height: '64px', background: 'rgba(16, 185, 129, 0.2)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
                                    <CheckCircle2 size={32} color="#10b981" />
                                </div>
                                <h3 style={{ fontSize: '1.5rem', marginBottom: '8px' }}>CAT Registrada!</h3>
                                <p style={{ color: 'var(--text-dim)', marginBottom: '24px' }}>
                                    O protocolo eSocial S-2210 foi gerado e amarrado à cadeia de custódia deste trabalhador.
                                </p>
                                <button onClick={onSuccess} style={{
                                    width: '100%', padding: '16px', background: 'var(--bg-hover)', color: 'white',
                                    borderRadius: '12px', border: '1px solid var(--border-glass)', fontWeight: 700, cursor: 'pointer'
                                }}>
                                    Voltar para o Cockpit
                                </button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </motion.div>
        </div>
    )
}
