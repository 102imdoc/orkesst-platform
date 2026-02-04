'use client';

import React from 'react';
import { LivePreviewShell } from '../../landing/components/LivePreviewShell';
import { Building2, Plus, ArrowUpRight, TrendingUp } from 'lucide-react';

export default function ClinicDemoPage() {
    return (
        <LivePreviewShell>
            <div className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    {[
                        { label: 'Empresas Ativas', value: '12', trend: '+2 this month', icon: Building2 },
                        { label: 'Colaboradores', value: '482', trend: '+18 today', icon: Plus },
                        { label: 'Faturamento Estimado', value: 'R$ 84.2k', trend: '+12%', icon: TrendingUp },
                        { label: 'Score de Eficiência', value: '98.4%', trend: 'Stable', icon: ArrowUpRight },
                    ].map((stat, i) => (
                        <div key={i} className="p-6 rounded-3xl bg-white/[0.02] border border-white/5">
                            <div className="text-white/20 mb-4"><stat.icon size={20} /></div>
                            <div className="text-[10px] font-black text-white/40 uppercase tracking-widest mb-1">{stat.label}</div>
                            <div className="text-2xl font-black text-white mb-2">{stat.value}</div>
                            <div className="text-[9px] font-bold text-emerald-400 uppercase tracking-widest">{stat.trend}</div>
                        </div>
                    ))}
                </div>

                <div className="p-8 rounded-3xl bg-white/[0.02] border border-white/5">
                    <div className="flex justify-between items-center mb-8">
                        <div>
                            <h2 className="text-xl font-black tracking-tight text-white mb-1">Carteira de Clientes</h2>
                            <p className="text-white/40 text-xs font-bold uppercase tracking-widest">Contratos SST em Operação</p>
                        </div>
                        <button className="px-6 py-2 bg-white text-black text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-emerald-400 transition-all">
                            Adicionar Cliente
                        </button>
                    </div>

                    <div className="space-y-2">
                        {[
                            { name: 'Metalurgia Pantanal', unit: 'Cuiabá - Centro', risks: 'CRITICAL', status: 'Blocked' },
                            { name: 'AgroExport MT', unit: 'Várzea Grande', risks: 'LOW', status: 'Compliant' },
                            { name: 'TransLog Transportes', unit: 'Distrito Industrial', risks: 'MEDIUM', status: 'Alert' },
                        ].map((client, i) => (
                            <div key={i} className="group flex justify-between items-center p-6 rounded-2xl bg-black/20 border border-white/5 hover:bg-white/[0.04] transition-all cursor-pointer">
                                <div className="flex gap-4 items-center">
                                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center font-bold text-white/40 group-hover:bg-emerald-500/20 group-hover:text-emerald-400 transition-all">{client.name.charAt(0)}</div>
                                    <div>
                                        <div className="text-sm font-bold text-white">{client.name}</div>
                                        <div className="text-[10px] font-bold text-white/20 uppercase tracking-widest">{client.unit}</div>
                                    </div>
                                </div>
                                <div className="flex gap-12 items-center">
                                    <div className="text-right">
                                        <div className="text-[8px] font-black text-white/20 uppercase mb-1">Risco</div>
                                        <div className={`text-[10px] font-black uppercase tracking-widest ${
                                            client.risks === 'CRITICAL' ? 'text-red-400' : client.risks === 'MEDIUM' ? 'text-amber-400' : 'text-emerald-400'
                                        }`}>{client.risks}</div>
                                    </div>
                                    <div className="text-right min-w-[80px]">
                                        <div className="text-[8px] font-black text-white/20 uppercase mb-1">Status</div>
                                        <div className="text-[10px] font-black text-white/60 uppercase tracking-widest">{client.status}</div>
                                    </div>
                                    <ArrowUpRight size={16} className="text-white/10 group-hover:text-white transition-all" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </LivePreviewShell>
    );
}
