'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import '@/styles/demo.css';

const acts = [
    { id: 'ACT_1_ASO_EXPIRED', label: 'ASO Vencido', color: '#ef4444', desc: 'Bloqueio Legal' },
    { id: 'ACT_2_NOISE_92DB', label: 'Ruído 92dB', color: '#f59e0b', desc: 'Risco Detectado' },
    { id: 'ACT_3_EPI_VALID', label: 'EPI Válido', color: '#10b981', desc: 'Proteção Ativa' },
    { id: 'ACT_4_EPI_FAILURE', label: 'Falha EPI', color: '#ef4444', desc: 'CA Vencido' },
    { id: 'ACT_5_CORRECTION', label: 'Correção', color: '#10b981', desc: 'Regularização' },
    { id: 'ACT_6_AUTO_EXAM', label: 'Exames', color: '#3b82f6', desc: 'Automação NR' },
    { id: 'ACT_7_FINANCIAL', label: 'FinOps', color: '#10b981', desc: 'ROI Explicado' },
    { id: 'ACT_8_PREDICTIVE', label: 'Preditivo', color: '#a855f7', desc: 'Visão 90 Dias' },
    { id: 'ACT_9_AUDIT_LOG', label: 'Auditoria', color: '#6b7280', desc: 'Imutabilidade' },
    { id: 'ACT_10_CEO_VIEW', label: 'Visão CEO', color: '#ffffff', desc: 'Global Pulse' },
];

export function ScenarioController() {
    const [currentAct, setCurrentAct] = useState('ACT_3_EPI_VALID');
    const [loading, setLoading] = useState(false);

    const loadAct = async (actId: string) => {
        setLoading(true);
        try {
            await fetch('/api/operational/scenarios', {
                method: 'POST',
                body: JSON.stringify({ act: actId }),
                headers: { 'Content-Type': 'application/json' }
            });
            setCurrentAct(actId);
            window.dispatchEvent(new CustomEvent('scenario-changed'));
        } catch (error) {
            console.error('Failed to load act', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed" style={{ bottom: '48px', left: '50%', transform: 'translateX(-50%)', zIndex: 100, width: '100%', maxWidth: '896px', padding: '0 16px' }}>
            <motion.div 
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="glass-panel"
                style={{ background: 'rgba(15, 15, 15, 0.8)', padding: '16px', borderRadius: '32px' }}
            >
                <div className="flex items-center justify-between mb-4" style={{ padding: '0 16px' }}>
                    <span className="label-caps opacity-30" style={{ letterSpacing: '0.4em' }}>Operational Movie Controls</span>
                    {loading && <div className="label-caps" style={{ color: '#10b981', animation: 'pulse 2s infinite' }}>Seeding Scenario...</div>}
                </div>

                <div className="grid" style={{ gridTemplateColumns: 'repeat(5, 1fr)', gap: '8px' }}>
                    {acts.map((act) => (
                        <button
                            key={act.id}
                            onClick={() => loadAct(act.id)}
                            disabled={loading}
                            className={`transition-all flex flex-col items-center gap-1 border ${
                                currentAct === act.id 
                                ? 'shadow-glow-blue' 
                                : 'hover:bg-white/5 opacity-40 hover:opacity-100'
                            }`}
                            style={{
                                padding: '12px 16px',
                                borderRadius: '16px',
                                background: currentAct === act.id ? 'rgba(255, 255, 255, 0.1)' : 'transparent',
                                borderColor: currentAct === act.id ? 'rgba(255, 255, 255, 0.2)' : 'transparent',
                                cursor: 'pointer',
                                filter: currentAct === act.id ? 'grayscale(0)' : 'grayscale(1)',
                                minWidth: 0
                            }}
                        >
                            <span className="label-caps" style={{ color: act.color, fontSize: '9px', letterSpacing: '-0.02em' }}>
                                {act.label}
                            </span>
                            <span style={{ fontSize: '10px', color: 'rgba(255, 255, 255, 0.6)', fontWeight: 500, whiteSpace: 'nowrap' }}>
                                {act.desc}
                            </span>
                        </button>
                    ))}
                </div>
            </motion.div>
        </div>
    );
}
