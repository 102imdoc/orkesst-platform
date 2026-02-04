'use client';

import React from 'react';
import { LivePreviewShell } from '../../landing/components/LivePreviewShell';
import { Wallet, LineChart, FileCheck, Receipt } from 'lucide-react';

export default function FinOpsDemoPage() {
    return (
        <LivePreviewShell>
            <div className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="col-span-2 p-8 rounded-3xl bg-white/[0.02] border border-white/5">
                        <div className="flex justify-between items-center mb-10">
                            <div>
                                <h2 className="text-xl font-black tracking-tight text-white mb-1">Consumo Consolidado</h2>
                                <p className="text-white/40 text-xs font-bold uppercase tracking-widest">Orkesst FinOps Engine</p>
                            </div>
                            <div className="text-right">
                                <span className="text-xs font-bold text-white/20 uppercase block mb-1">Referência</span>
                                <span className="text-sm font-black text-white">Outubro 2026</span>
                            </div>
                        </div>

                        <div className="h-48 flex items-end gap-3 mb-8">
                            {[40, 65, 30, 85, 45, 90, 70].map((h, i) => (
                                <div key={i} className="flex-1 bg-emerald-500/10 rounded-t-lg relative group">
                                    <div 
                                        className="absolute bottom-0 left-0 right-0 bg-emerald-500/40 rounded-t-lg transition-all group-hover:bg-emerald-400"
                                        style={{ height: `${h}%` }}
                                    />
                                </div>
                            ))}
                        </div>

                        <div className="grid grid-cols-4 gap-4 pt-8 border-t border-white/5">
                            <div>
                                <div className="text-[8px] font-black text-white/20 uppercase mb-1">S-2240</div>
                                <div className="text-sm font-black text-white">R$ 1.2k</div>
                            </div>
                            <div>
                                <div className="text-[8px] font-black text-white/20 uppercase mb-1">ASO/Exames</div>
                                <div className="text-sm font-black text-white">R$ 14.5k</div>
                            </div>
                            <div>
                                <div className="text-[8px] font-black text-white/20 uppercase mb-1">Audit Trail</div>
                                <div className="text-sm font-black text-white">R$ 0.8k</div>
                            </div>
                            <div>
                                <div className="text-[8px] font-black text-white/20 uppercase mb-1">Total</div>
                                <div className="text-sm font-black text-emerald-400">R$ 16.5k</div>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className="p-8 rounded-3xl bg-emerald-500/5 border border-emerald-500/10 h-full flex flex-col justify-between">
                            <div>
                                <div className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-400 w-fit mb-6"><LineChart size={24} /></div>
                                <h3 className="text-base font-black tracking-tight text-white mb-2">ROI Explicado</h3>
                                <p className="text-xs text-white/40 leading-relaxed font-medium">
                                    Cada centavo investido em prevenção ativa na Orkesst reduz o risco de passivo jurídico em uma razão de 8.2x para 1.
                                </p>
                            </div>
                            <button className="w-full py-4 rounded-2xl bg-emerald-500 text-emerald-950 text-xs font-black uppercase tracking-widest mt-8">
                                Ver Detalhes ROI
                            </button>
                        </div>
                    </div>
                </div>

                <div className="p-8 rounded-3xl bg-white/[0.02] border border-white/5">
                    <h3 className="text-xs font-black uppercase tracking-[0.2em] text-white/40 mb-8">Trilha de Faturamento Auditável</h3>
                    <div className="space-y-3">
                        {[
                            { item: 'Lote de Transmissão eSocial S-2240', qty: '42 eventos', price: 'R$ 840.00', icon: FileCheck },
                            { item: 'ASO Admissional - Unidade Manaus', qty: '12 unidades', price: 'R$ 1,440.00', icon: Receipt },
                            { item: 'Gestão de EPI - Bloqueio Forense', qty: '01 licença', price: 'R$ 250.00', icon: Wallet },
                        ].map((bill, i) => (
                            <div key={i} className="flex justify-between items-center p-5 rounded-2xl bg-black/20 border border-white/5 group hover:border-white/10 transition-all cursor-pointer">
                                <div className="flex gap-4 items-center">
                                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-white/20 group-hover:text-emerald-400 transition-all"><bill.icon size={18} /></div>
                                    <div>
                                        <div className="text-xs font-bold text-white">{bill.item}</div>
                                        <div className="text-[10px] font-bold text-white/20 uppercase tracking-widest">{bill.qty}</div>
                                    </div>
                                </div>
                                <div className="text-sm font-black text-white/80">{bill.price}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </LivePreviewShell>
    );
}
