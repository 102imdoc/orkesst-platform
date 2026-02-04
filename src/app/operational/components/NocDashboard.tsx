'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface PulseData {
    ecosystemScore: string;
    totalCompanies: number;
    atRiskCompanies: number;
    totalFinancialExposure: number;
    clientHealth: Array<{
        companyId: string;
        name: string;
        score: string;
        trend: string;
        exposure: number;
    }>;
}

export function NocDashboard() {
    const [data, setData] = useState<PulseData | null>(null);
    const [loading, setLoading] = useState(true);
    const [simulating, setSimulating] = useState(false);

    const fetchPulse = async () => {
        setLoading(true);
        try {
            const res = await fetch('/api/operational/ecosystem/pulse');
            const json = await res.json();
            setData(json);
        } catch (error) {
            console.error('Failed to fetch pulse', error);
        } finally {
            setLoading(false);
        }
    };

    const runSimulation = async () => {
        setSimulating(true);
        try {
            await fetch('/api/operational/simulations/noc-pulse', { method: 'POST' });
            await fetchPulse();
        } catch (error) {
            console.error('Simulation failed', error);
        } finally {
            setSimulating(false);
        }
    };

    useEffect(() => {
        fetchPulse();
        const interval = setInterval(fetchPulse, 30000); // 30s auto-refresh
        return () => clearInterval(interval);
    }, []);

    if (loading && !data) return <div className="p-20 text-center text-white/40 font-mono tracking-widest animate-pulse">SYNCHRONIZING GLOBAL PULSE...</div>;

    return (
        <div className="min-h-screen bg-[#020202] text-white p-8 font-sans selection:bg-emerald-500/30">
            {/* NOC Header */}
            <header className="flex justify-between items-center mb-12 border-b border-white/5 pb-8">
                <div>
                    <div className="flex items-center gap-3 mb-2">
                        <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.8)]" />
                        <h1 className="text-2xl font-black tracking-tighter uppercase italic">Forensic NOC <span className="text-white/20 not-italic font-medium">v2.0</span></h1>
                    </div>
                    <p className="text-white/40 text-xs font-bold tracking-[0.3em] uppercase">Ecosystem Mission Control</p>
                </div>

                <div className="flex gap-4">
                    <button 
                        onClick={runSimulation}
                        disabled={simulating}
                        className="px-6 py-3 bg-white/5 border border-white/10 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-white/10 transition-all flex items-center gap-2 group"
                    >
                        {simulating ? '🎬 Simulating...' : (
                            <>
                                <span className="group-hover:text-emerald-400">▶</span> Run NOC Movie
                            </>
                        )}
                    </button>
                    <button className="px-6 py-3 bg-emerald-500 text-emerald-950 text-xs font-black uppercase tracking-widest rounded-xl hover:bg-emerald-400 transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)]">
                        Emergency Protocol
                    </button>
                </div>
            </header>

            {/* Global Pulse Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
                <div className="col-span-2 bg-[#080808] border border-white/10 rounded-[32px] p-10 flex items-center justify-between relative overflow-hidden group">
                    <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent pointer-events-none" />
                    <div className="relative z-10">
                        <h2 className="text-white/40 text-[10px] font-bold tracking-[0.25em] uppercase mb-4">Ecosystem Status</h2>
                        <div className={`text-7xl font-black tracking-tighter ${
                            data?.ecosystemScore === 'CRITICAL' ? 'text-red-500 shadow-red-500/20' :
                            data?.ecosystemScore === 'WARNING' ? 'text-orange-500' :
                            data?.ecosystemScore === 'ATTENTION' ? 'text-yellow-500' : 'text-emerald-500'
                        } drop-shadow-2xl`}>
                            {data?.ecosystemScore || 'UNKNOWN'}
                        </div>
                    </div>
                    <div className="text-right relative z-10">
                         <div className="text-[10px] font-bold text-white/30 uppercase tracking-widest mb-1">Company Vitality</div>
                         <div className="text-4xl font-black">{data ? ((data.totalCompanies - data.atRiskCompanies) / data.totalCompanies * 100).toFixed(0) : 0}%</div>
                         <div className="text-[9px] text-emerald-400 font-bold">HEALTHY NODES</div>
                    </div>
                </div>

                <div className="bg-[#080808] border border-white/10 rounded-[32px] p-10 flex flex-col justify-center">
                    <h2 className="text-white/40 text-[10px] font-bold tracking-[0.25em] uppercase mb-6">Human Risk Alert</h2>
                    <div className="flex items-end gap-2">
                        <span className="text-5xl font-black tracking-tighter text-red-400">{data?.atRiskCompanies || 0}</span>
                        <span className="text-white/20 font-bold mb-2">Companies</span>
                    </div>
                    <div className="mt-4 flex gap-1">
                        {Array.from({ length: 12 }).map((_, i) => (
                            <div key={i} className={`h-1 flex-1 rounded-full ${i < (data?.atRiskCompanies || 0) ? 'bg-red-500' : 'bg-white/10'}`} />
                        ))}
                    </div>
                </div>

                <div className="bg-[#080808] border border-white/10 rounded-[32px] p-10 flex flex-col justify-center">
                    <h2 className="text-white/40 text-[10px] font-bold tracking-[0.25em] uppercase mb-6">Financial Exposure</h2>
                    <div className="text-4xl font-black tracking-tighter">
                        R$ {(data?.totalFinancialExposure || 0).toLocaleString()}
                    </div>
                    <p className="text-white/20 text-[10px] mt-2 font-medium tracking-wide">AGGREGATED NON-COMPLIANCE POTENTIAL</p>
                </div>
            </div>

            {/* Client Ledger table */}
            <div className="bg-[#080808] border border-white/10 rounded-[32px] overflow-hidden">
                <div className="p-8 border-b border-white/5 flex justify-between items-center bg-white/[0.01]">
                    <h2 className="text-xl font-bold tracking-tight">Active Client Ledger</h2>
                    <div className="text-[10px] font-mono text-white/30 uppercase tracking-widest">Global Sync: Active</div>
                </div>
                
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="text-white/30 text-[10px] font-bold uppercase tracking-widest border-b border-white/5 bg-white/[0.01]">
                                <th className="px-8 py-5">Managed Entity</th>
                                <th className="px-8 py-5">Control Status</th>
                                <th className="px-8 py-5">Forecast Trend</th>
                                <th className="px-8 py-5 text-right">Exposure Value</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {data?.clientHealth.map((client) => (
                                <tr key={client.companyId} className="group hover:bg-white/[0.02] transition-colors">
                                    <td className="px-8 py-6">
                                        <div className="font-bold text-sm tracking-tight">{client.name}</div>
                                        <div className="text-[9px] text-white/20 font-mono mt-1 uppercase tracking-tighter">TENANT_ID: {client.companyId.slice(-8)}</div>
                                    </td>
                                    <td className="px-8 py-6">
                                        <div className="flex items-center gap-3">
                                            <div className={`w-2 h-2 rounded-full ${
                                                client.score === 'RED' || client.score === 'CRITICAL' ? 'bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.6)]' :
                                                client.score === 'YELLOW' || client.score === 'MEDIUM' ? 'bg-yellow-500' : 
                                                client.score === 'ORANGE' || client.score === 'HIGH' ? 'bg-orange-500' : 'bg-emerald-500'
                                            }`} />
                                            <span className="text-[11px] font-black tracking-widest uppercase">{client.score}</span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6">
                                        <span className={`text-[10px] font-bold rounded-lg px-2.5 py-1 ${
                                            client.trend === 'WORSENING' ? 'bg-red-500/10 text-red-400 border border-red-500/20' : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                                        }`}>
                                            {client.trend === 'WORSENING' ? '⇣ AT RISK' : '⇡ PROTECTED'}
                                        </span>
                                    </td>
                                    <td className="px-8 py-6 text-right">
                                        <div className="font-mono text-sm font-bold tracking-tight">R$ {client.exposure.toLocaleString()}</div>
                                    </td>
                                </tr>
                            ))}
                            {(!data || data.clientHealth.length === 0) && (
                                <tr>
                                    <td colSpan={4} className="px-8 py-20 text-center text-white/20 italic text-sm">
                                        No managed entities detected. Initialize Ecosystem Pulse.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
            
            {/* Real-time event stream simulation (Footer) */}
            <div className="mt-12 flex items-center justify-between text-[10px] font-mono text-white/20">
                <div className="flex gap-6">
                    <span className="flex items-center gap-2 underline underline-offset-4 decoration-white/10">CORE_ENGINE: ACTIVE</span>
                    <span className="flex items-center gap-2 underline underline-offset-4 decoration-white/10">XML_SYNC: V3.2</span>
                    <span className="flex items-center gap-2 underline underline-offset-4 decoration-white/10">LEGAL_DOSSIER: ENABLED</span>
                </div>
                <div>AUTONOMOUS_GOVERNANCE_SYSTEM_15_ACTIVE_PULSE</div>
            </div>
        </div>
    );
}
