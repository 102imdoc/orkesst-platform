'use client';

import React from 'react';
import { LivePreviewShell } from '../../landing/components/LivePreviewShell';
import { Target, ShieldAlert, Activity, ArrowRight } from 'lucide-react';
import { FutureRiskDashboard } from '../../operational/components/FutureRiskDashboard';

export default function CompanyDemoPage() {
    return (
        <LivePreviewShell>
            <div className="space-y-8">
                <div className="flex justify-between items-end">
                    <div>
                        <h1 className="text-3xl font-black tracking-tighter text-white mb-2">Visão Corporativa</h1>
                        <p className="text-white/40 text-sm font-bold uppercase tracking-widest">Radar de Riscos & Governança // Orkesst Intel</p>
                    </div>
                    <div className="flex gap-4">
                         <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 text-right">
                            <div className="text-[8px] font-black text-white/20 uppercase mb-1">Unidades Monitoradas</div>
                            <div className="text-xl font-bold text-white">24</div>
                        </div>
                        <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 text-right">
                            <div className="text-[8px] font-black text-white/20 uppercase mb-1">Riscos Ativos</div>
                            <div className="text-xl font-bold text-red-400">03</div>
                        </div>
                    </div>
                </div>

                <div className="bg-black/40 rounded-[32px] border border-white/5 p-8 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-8 opacity-5"><Target size={120} /></div>
                    <FutureRiskDashboard companyId="company-preview" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="p-8 rounded-3xl bg-white/[0.02] border border-white/5">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-400"><Activity size={18} /></div>
                            <h3 className="text-sm font-black uppercase tracking-widest text-white">Eventos eSocial (24h)</h3>
                        </div>
                        <div className="space-y-4">
                            {[
                                { event: 'S-2240', desc: 'Carga de Riscos - Unidade Sul', time: '14:20' },
                                { event: 'S-2220', desc: 'Retorno de ASO - J. Silva', time: '11:05' },
                                { event: 'S-2210', desc: 'CAT Aberta - Incidente Menor', time: '09:12' }
                            ].map((ev, i) => (
                                <div key={i} className="flex justify-between items-center text-xs">
                                    <div className="flex gap-3">
                                        <span className="font-black text-emerald-500">{ev.event}</span>
                                        <span className="text-white/40 font-medium">{ev.desc}</span>
                                    </div>
                                    <span className="text-white/20 font-mono">{ev.time}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="p-8 rounded-3xl bg-red-500/5 border border-red-500/10 relative">
                        <div className="flex items-center gap-3 mb-6 text-red-400">
                            <ShieldAlert size={18} />
                            <h3 className="text-sm font-black uppercase tracking-widest">Alerta de Governança</h3>
                        </div>
                        <div className="p-4 rounded-2xl bg-black/40 border border-red-500/20 mb-6">
                            <p className="text-xs text-white/60 leading-relaxed font-medium">
                                "Identificamos 02 Certificados de Aprovação (CA) que expiram em menos de 15 dias no GHE: Manutenção. O impacto no eSocial será imediato se não houver reposição."
                            </p>
                        </div>
                        <button className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-red-300 hover:text-red-200 transition-colors">
                            Ver detalhes do bloqueio <ArrowRight size={12} />
                        </button>
                    </div>
                </div>
            </div>
        </LivePreviewShell>
    );
}
