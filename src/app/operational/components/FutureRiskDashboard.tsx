'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface RiskData {
    globalScore: string;
    trend: string;
    unitHeatmap: any[];
    topRisks: any[];
    financialImpact: any;
    timeline: any[];
}

// ... imports
import '@/styles/demo.css';

interface RiskData {
    globalScore: string;
    trend: string;
    unitHeatmap: any[];
    topRisks: any[];
    financialImpact: any;
    timeline: any[];
}

export function FutureRiskDashboard({ companyId }: { companyId: string }) {
    const [data, setData] = useState<RiskData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchData = async () => {
        setLoading(true);
        setError(null);
        try {
            const res = await fetch(`/api/operational/companies/${companyId}/risk-forecast`);
            const json = await res.json();
            
            if (!res.ok) {
                throw new Error(json.error || 'Erro ao sincronizar radar');
            }
            
            setData(json);
        } catch (err: any) {
            console.error('Failed to fetch forecast', err);
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
        window.addEventListener('scenario-changed', fetchData);
        return () => window.removeEventListener('scenario-changed', fetchData);
    }, [companyId]);

    if (loading) return (
        <div className="flex flex-col items-center justify-center gap-4 bg-black/40 rounded-3xl border border-white/5 backdrop-blur-xl" style={{ padding: '80px', height: '800px' }}>
             <div 
                className="animate-spin rounded-full" 
                style={{ width: '48px', height: '48px', border: '4px solid rgba(16, 185, 129, 0.2)', borderTopColor: '#10b981' }} 
             />
             <div className="label-caps opacity-40">Sincronizando Radar Preditivo...</div>
        </div>
    );

    if (error) return (
        <div className="flex flex-col items-center justify-center gap-6 bg-white/5 rounded-3xl border border-white/5 backdrop-blur-xl" style={{ padding: '80px', height: '800px', borderColor: 'rgba(239, 68, 68, 0.2)' }}>
             <div style={{ fontSize: '60px', opacity: 0.5 }}>⚠️</div>
             <div className="text-center">
                <div className="text-white font-bold text-lg mb-2">Falha na Sincronização Forense</div>
                <div className="text-white/40 text-sm" style={{ maxWidth: '448px' }}>{error}</div>
             </div>
             <button onClick={fetchData} className="btn-base btn-secondary-glass">
                Tentar Novamente
             </button>
        </div>
    );

    if (!data || !data.financialImpact) return null;

    return (
        <div className="flex flex-col gap-6 text-white" style={{ fontFamily: 'Inter, sans-serif' }}>
            {/* Header: Score & Trend */}
            <div className="grid md:grid-cols-3 gap-6" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
                <div className="glass-panel rounded-3xl p-8 relative overflow-hidden" style={{ gridColumn: 'span 2' }}>
                    <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 blur-[100px]" style={{ marginRight: '-128px', marginTop: '-128px' }} />
                    <div className="relative z-10 flex items-center justify-between">
                        <div>
                            <h2 className="label-caps opacity-60 mb-2">Corporate Risk Score</h2>
                            <div style={{ 
                                fontSize: '64px', 
                                fontWeight: 900, 
                                letterSpacing: '-0.05em',
                                color: data.globalScore === 'CRITICAL' ? '#ef4444' :
                                       data.globalScore === 'HIGH' ? '#f59e0b' :
                                       data.globalScore === 'MEDIUM' ? '#eab308' : '#10b981'
                            }}>
                                {data.globalScore}
                            </div>
                        </div>
                        <div className="text-right">
                            <h2 className="label-caps opacity-40 mb-2">Trend Outlook</h2>
                            <div className="flex items-center gap-2 justify-end">
                                <span style={{ fontSize: '24px', fontWeight: 700, color: data.trend === 'WORSENING' ? '#f87171' : '#34d399' }}>
                                    {data.trend === 'WORSENING' ? '⇣ Deteriorating' : '⇡ Strengthening'}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="glass-panel rounded-3xl p-8 flex flex-col justify-center">
                    <h2 className="label-caps opacity-60 mb-4">Financial Impact (ROI)</h2>
                    <div className="flex flex-col gap-2">
                        <div className="flex justify-between items-end">
                            <span className="label-caps opacity-40">Regularization Cost</span>
                            <span style={{ fontSize: '20px', fontWeight: 700, letterSpacing: '-0.02em' }}>R$ {data.financialImpact.regularizationCost.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between items-end">
                            <span className="label-caps opacity-40" style={{ color: 'rgba(239, 68, 68, 0.6)' }}>Calculated Risk</span>
                            <span style={{ fontSize: '20px', fontWeight: 700, letterSpacing: '-0.02em', color: '#f87171' }}>R$ {data.financialImpact.nonComplianceRisk.toLocaleString()}</span>
                        </div>
                        <div className="mt-4 pt-4 border-t border-white/10 flex justify-between items-center">
                             <span className="label-caps" style={{ color: '#10b981' }}>Predictive ROI</span>
                             <span style={{ fontSize: '30px', fontWeight: 900, color: '#10b981' }}>{data.financialImpact.roi.toFixed(1)}x</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Heatmap Section */}
            <div className="glass-panel rounded-3xl p-8">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h2 style={{ fontSize: '20px', fontWeight: 700, letterSpacing: '-0.02em', marginBottom: '4px' }}>Unit Heatmap Forecast</h2>
                        <p className="text-dim text-sm">Predictive risk distribution across 60 days</p>
                    </div>
                    <div className="flex gap-4">
                        <div className="flex items-center gap-2 label-caps" style={{ color: '#10b981', fontSize: '10px' }}>
                            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10b981' }} /> Compliant
                        </div>
                        <div className="flex items-center gap-2 label-caps" style={{ color: '#f59e0b', fontSize: '10px' }}>
                            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#f59e0b' }} /> Risk Alert
                        </div>
                        <div className="flex items-center gap-2 label-caps" style={{ color: '#ef4444', fontSize: '10px' }}>
                            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#ef4444' }} /> Warning
                        </div>
                    </div>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {data.unitHeatmap.map((unit) => (
                        <div key={unit.id} className="p-6 glass-panel-bright rounded-2xl group transition-all">
                            <div className="flex items-center justify-between mb-4 font-bold">
                                <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{unit.name}</span>
                                <span className="label-caps opacity-30" style={{ letterSpacing: '-0.02em', fontSize: '10px' }}>ID: {unit.id.slice(-4).toUpperCase()}</span>
                            </div>
                            <div className="grid grid-cols-3 gap-2">
                                {Object.entries(unit.scores).map(([range, color]: [string, any]) => (
                                    <div key={range} className="flex flex-col gap-1.5">
                                        <div 
                                            style={{ 
                                                height: '6px', 
                                                borderRadius: '9999px', 
                                                background: color === 'RED' ? '#ef4444' : color === 'ORANGE' ? '#f59e0b' : color === 'YELLOW' ? '#eab308' : '#10b981',
                                                boxShadow: color === 'RED' ? '0 0 10px rgba(239, 68, 68, 0.5)' : 'none'
                                            }} 
                                        />
                                        <div className="label-caps text-center opacity-30" style={{ fontSize: '9px' }}>{range}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                    {data.unitHeatmap.length === 0 && (
                        <div className="flex items-center justify-center p-12 border border-dashed border-white/10 rounded-2xl" style={{ gridColumn: 'span 4' }}>
                             <span className="label-caps opacity-20">No significant unit risks detected. 🟢</span>
                        </div>
                    )}
                </div>
            </div>

            {/* Top Risks Ledger */}
            <div className="grid lg:grid-cols-3 gap-6">
                <div className="glass-panel rounded-3xl p-8" style={{ gridColumn: 'span 2' }}>
                    <h2 style={{ fontSize: '20px', fontWeight: 700, letterSpacing: '-0.02em', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        Top Strategic Risks
                        <span style={{ fontSize: '10px', background: 'rgba(255, 255, 255, 0.1)', padding: '2px 8px', borderRadius: '4px', opacity: 0.6 }}>LIVE RADAR</span>
                    </h2>
                    <div className="flex flex-col gap-4">
                        {data.topRisks.map((risk, i) => (
                            <div key={i} className="flex items-center justify-between p-4 glass-panel-bright rounded-xl border-white/5">
                                <div className="flex gap-4 items-center">
                                    <div 
                                        style={{ 
                                            width: '40px', height: '40px', borderRadius: '8px', 
                                            display: 'flex', alignItems: 'center', justifyContent: 'center', 
                                            fontWeight: 700, fontSize: '16px',
                                            background: risk.severity >= 4 ? 'rgba(239, 68, 68, 0.2)' : 'rgba(245, 158, 11, 0.2)',
                                            color: risk.severity >= 4 ? '#f87171' : '#fbbf24'
                                        }}
                                    >
                                        <div style={{ margin: 'auto' }}>{risk.severity}</div>
                                    </div>
                                    <div>
                                        <div style={{ fontSize: '14px', fontWeight: 700, letterSpacing: '-0.02em' }}>{risk.description}</div>
                                        <div style={{ fontSize: '12px', color: 'rgba(255, 255, 255, 0.4)', display: 'flex', gap: '8px' }}>
                                            <span style={{ fontWeight: 600, color: 'rgba(255, 255, 255, 0.5)' }}>{risk.cause}</span>
                                            <span>•</span>
                                            <span>Deadline: {new Date(risk.deadline).toLocaleDateString()}</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <h2 className="label-caps opacity-30 mb-0.5">Immediate Impact</h2>
                                    <div style={{ fontSize: '12px', fontWeight: 700 }}>{risk.expectedImpact}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="glass-panel rounded-3xl p-8 relative overflow-hidden" style={{ background: 'rgba(6, 78, 59, 0.2)', borderColor: 'rgba(16, 185, 129, 0.2)' }}>
                    <div className="absolute inset-0 bg-emerald-500/5 blur-3xl" />
                    <div className="relative z-10 flex flex-col h-full">
                        <div 
                            style={{ 
                                width: '48px', height: '48px', borderRadius: '16px', 
                                background: 'rgba(16, 185, 129, 0.2)', 
                                display: 'flex', alignItems: 'center', justifyContent: 'center', 
                                color: '#34d399', marginBottom: '24px' 
                            }}
                        >
                            <div style={{ margin: 'auto' }}>
                                <svg style={{ width: '24px', height: '24px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                            </div>
                        </div>
                        <h2 style={{ fontSize: '20px', fontWeight: 700, letterSpacing: '-0.02em', marginBottom: '8px', color: '#34d399' }}>AI Copilot Recommendation</h2>
                        <p style={{ fontSize: '14px', color: 'rgba(209, 250, 229, 0.6)', lineHeight: 1.6, marginBottom: '24px', fontStyle: 'italic' }}>
                             "Detectamos um pico de vencimentos no Setor de Usinagem em 14 dias. A regularização do lote EPI-PRO-02 agora reduzirá o risco financeiro em 8.2x e garantirá a auditoria de conformidade para o eSocial."
                        </p>
                        <button className="btn-base btn-primary-glow" style={{ marginTop: 'auto', background: '#10b981', color: '#022c22' }}>
                            Auto-Gerenciar Regularização
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
