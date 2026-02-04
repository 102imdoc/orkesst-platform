'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface AdvisoryData {
    protectionScore: number;
    totalRecommendedInvestment: number;
    totalAvoidedRisk: number;
    globalRoi: number;
    recommendations: Array<{
        action: string;
        description: string;
        cost: number;
        avoidedRisk: number;
        roi: number;
        priority: string;
    }>;
    optimizations: Array<{
        title: string;
        desc: string;
        savings: number;
    }>;
}

export function FinancialAdvisoryHub({ companyId }: { companyId: string }) {
    const [data, setData] = useState<AdvisoryData | null>(null);
    const [loading, setLoading] = useState(true);

    const fetchData = async () => {
        setLoading(true);
        try {
            const res = await fetch(`/api/operational/companies/${companyId}/billing-advisory`);
            const json = await res.json();
            setData(json);
        } catch (error) {
            console.error('Failed to fetch advisory data', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
        window.addEventListener('scenario-changed', fetchData);
        return () => window.removeEventListener('scenario-changed', fetchData);
    }, [companyId]);

    if (loading && !data) return <div className="p-20 text-center animate-pulse text-white/20 font-mono italic">CALCULATING ROI & FINANCIAL VULNERABILITIES...</div>;

    return (
        <div className="space-y-8">
            {/* Protection Header */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="col-span-1 bg-white/[0.02] border border-white/5 rounded-[32px] p-8 flex flex-col items-center justify-center relative overflow-hidden group">
                    <div className="absolute inset-0 bg-emerald-500/5 blur-3xl group-hover:bg-emerald-500/10 transition-colors" />
                    <h3 className="text-[10px] font-bold text-white/40 uppercase tracking-widest mb-6 relative z-10">Financial Protection Score</h3>
                    <div className="relative w-40 h-40 flex items-center justify-center z-10">
                        <svg className="w-full h-full transform -rotate-90">
                            <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-white/5" />
                            <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="8" fill="transparent" strokeDasharray={440} strokeDashoffset={440 - (440 * (data?.protectionScore || 0)) / 100} className="text-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.5)] transition-all duration-1000" />
                        </svg>
                        <span className="absolute text-4xl font-black">{data?.protectionScore}%</span>
                    </div>
                </div>

                <div className="col-span-2 bg-white/[0.02] border border-white/5 rounded-[32px] p-8 grid grid-cols-2 gap-8 relative overflow-hidden">
                    <div className="flex flex-col justify-center">
                        <h3 className="text-[10px] font-bold text-white/40 uppercase tracking-widest mb-4">Estratégia de ROI</h3>
                        <div className="text-5xl font-black tracking-tighter text-emerald-400">
                            {data?.globalRoi.toFixed(1)}x
                        </div>
                        <p className="text-xs text-white/20 mt-2 font-medium">RETORNO SOBRE INVESTIMENTO EM PROTEÇÃO</p>
                    </div>
                    <div className="flex flex-col justify-center border-l border-white/5 pl-8">
                        <h3 className="text-[10px] font-bold text-white/40 uppercase tracking-widest mb-4">Risco Evitado (Projetado)</h3>
                        <div className="text-3xl font-black tracking-tighter">
                            R$ {(data?.totalAvoidedRisk || 0).toLocaleString()}
                        </div>
                        <p className="text-[10px] text-white/20 mt-2">TOTAL DE PASSIVO JURÍDICO NEUTRALIZADO</p>
                    </div>
                </div>
            </div>

            {/* Recommendations Ledger */}
            <div className="bg-[#080808] border border-white/5 rounded-[32px] overflow-hidden">
                <div className="p-8 border-b border-white/5 flex justify-between items-center bg-white/[0.01]">
                    <h3 className="text-lg font-bold tracking-tight">Investimentos Prioritários em Proteção</h3>
                    <button className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest bg-emerald-500/10 px-4 py-2 rounded-lg hover:bg-emerald-500/20 transition-all">Exportar Dossiê de ROI</button>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="text-[10px] font-bold text-white/30 uppercase tracking-widest border-b border-white/5 bg-white/[0.01]">
                                <th className="px-8 py-5">Ação Recomendada</th>
                                <th className="px-8 py-5">Investimento</th>
                                <th className="px-8 py-5">Risco Mitigado</th>
                                <th className="px-8 py-5 text-right">ROI Individual</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {data?.recommendations.map((rec, i) => (
                                <tr key={i} className="hover:bg-white/[0.01] transition-colors group">
                                    <td className="px-8 py-6">
                                        <div className="text-sm font-bold text-white/80">{rec.action}</div>
                                        <div className="text-[10px] text-white/30 mt-1">{rec.description}</div>
                                    </td>
                                    <td className="px-8 py-6">
                                        <div className="text-sm font-mono font-bold text-white/60">R$ {rec.cost.toLocaleString()}</div>
                                    </td>
                                    <td className="px-8 py-6">
                                        <div className="text-sm font-mono font-bold text-red-400">R$ {rec.avoidedRisk.toLocaleString()}</div>
                                    </td>
                                    <td className="px-8 py-6 text-right">
                                        <div className="text-lg font-black text-emerald-500">{rec.roi.toFixed(1)}x</div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Optimizations & Insights */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {data?.optimizations.map((opt, i) => (
                    <motion.div 
                        key={i}
                        whileHover={{ y: -5 }}
                        className="p-8 bg-gradient-to-br from-blue-500/5 to-transparent border border-blue-500/10 rounded-[32px] relative overflow-hidden group"
                    >
                        <div className="flex justify-between items-start relative z-10">
                            <div>
                                <h4 className="text-sm font-bold text-blue-400 mb-2">{opt.title}</h4>
                                <p className="text-xs text-white/40 leading-relaxed max-w-xs">{opt.desc}</p>
                            </div>
                            <div className="text-right">
                                <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest block mb-1">Economia Prevista</span>
                                <span className="text-xl font-black text-white">R$ {opt.savings.toLocaleString()}</span>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
