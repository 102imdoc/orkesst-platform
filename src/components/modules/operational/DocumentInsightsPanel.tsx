'use client'
import { motion, AnimatePresence } from 'framer-motion'
import { BrainCircuit, Info, CheckCircle2, AlertTriangle, ChevronRight, Zap } from 'lucide-react'

interface Insight {
    id: string
    suggestion: string
    analysis: string
    explanation: string
    confidence: number
    status: 'PENDING' | 'APPLIED' | 'DISMISSED'
}

interface DocumentInsightsPanelProps {
    insights: Insight[]
}

export function DocumentInsightsPanel({ insights }: DocumentInsightsPanelProps) {
    if (insights.length === 0) return null

    return (
        <section className="insights-panel glass" style={{
            marginTop: '24px', padding: '24px', borderRadius: '24px',
            background: 'var(--primary-glow)', border: '1px solid rgba(139, 92, 246, 0.2)'
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                <div style={{ padding: '8px', background: 'var(--primary)', borderRadius: '10px', color: 'white' }}>
                    <BrainCircuit size={20} />
                </div>
                <div>
                    <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 800 }}>Inteligência Técnica (P34)</h3>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'rgba(255,255,255,0.6)' }}>Insights automatizados de conformidade e riscos</p>
                </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <AnimatePresence>
                    {insights.map((insight, idx) => (
                        <motion.div 
                            key={insight.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            style={{
                                padding: '16px', borderRadius: '16px', background: 'rgba(0,0,0,0.2)',
                                border: '1px solid rgba(255,255,255,0.05)', position: 'relative', overflow: 'hidden'
                            }}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <span style={{ 
                                        fontSize: '0.65rem', fontWeight: 900, padding: '2px 8px', borderRadius: '6px',
                                        background: 'rgba(139, 92, 246, 0.2)', color: 'var(--primary)', textTransform: 'uppercase'
                                    }}>IA SUGGESTION</span>
                                    <h4 style={{ margin: 0, fontSize: '0.9rem', color: 'white' }}>{insight.suggestion}</h4>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.75rem', fontWeight: 700, color: '#10b981' }}>
                                    <Zap size={12} /> {Math.round(insight.confidence * 100)}% Confiança
                                </div>
                            </div>
                            
                            <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.8)', margin: '0 0 12px 0', lineHeight: 1.4 }}>
                                {insight.analysis}
                            </p>

                            <div style={{ 
                                padding: '12px', borderRadius: '10px', background: 'rgba(255,255,255,0.03)',
                                fontSize: '0.8rem', color: 'var(--text-dim)', border: '1px solid rgba(255,255,255,0.05)'
                            }}>
                                <strong>Explicação Técnica:</strong> {insight.explanation}
                            </div>

                            <div style={{ display: 'flex', gap: '10px', marginTop: '16px' }}>
                                <button style={{
                                    flex: 1, padding: '10px', borderRadius: '10px', border: 'none',
                                    background: 'var(--primary)', color: 'white', fontWeight: 700, cursor: 'pointer',
                                    fontSize: '0.8rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px'
                                }}>
                                    <CheckCircle2 size={14} /> Aplicar Ajuste
                                </button>
                                <button style={{
                                    padding: '10px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.1)',
                                    background: 'transparent', color: 'white', fontWeight: 600, cursor: 'pointer',
                                    fontSize: '0.8rem'
                                }}>
                                    Ignorar
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
        </section>
    )
}
