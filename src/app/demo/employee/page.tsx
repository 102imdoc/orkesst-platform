'use client';

import React from 'react';
import { LivePreviewShell } from '../../landing/components/LivePreviewShell';
import { Shield, FileText, CheckCircle2, Sparkles } from 'lucide-react';

export default function EmployeeDemoPage() {
    return (
        <LivePreviewShell>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="col-span-2 space-y-6">
                    <div className="p-8 rounded-3xl bg-white/[0.02] border border-white/5">
                        <div className="flex justify-between items-center mb-8">
                            <div>
                                <h1 className="text-2xl font-black tracking-tight text-white mb-1">Ricardo Oliveira</h1>
                                <p className="text-white/40 text-xs font-bold uppercase tracking-widest">Operador de Empilhadeira // Setor Logística</p>
                            </div>
                            <div className="px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-black uppercase tracking-widest flex items-center gap-2">
                                <CheckCircle2 size={14} />
                                APTO
                            </div>
                        </div>

                        <div className="grid grid-cols-3 gap-4">
                            <div className="p-4 rounded-2xl bg-black/40 border border-white/5">
                                <div className="text-[10px] font-black text-white/20 uppercase mb-2">ASO Validade</div>
                                <div className="text-lg font-bold text-white/90">12 Out 2026</div>
                            </div>
                            <div className="p-4 rounded-2xl bg-black/40 border border-white/5">
                                <div className="text-[10px] font-black text-white/20 uppercase mb-2">GHE Atual</div>
                                <div className="text-lg font-bold text-white/90">Operação Logística</div>
                            </div>
                            <div className="p-4 rounded-2xl bg-black/40 border border-white/5">
                                <div className="text-[10px] font-black text-white/20 uppercase mb-2">Último Evento</div>
                                <div className="text-sm font-bold text-white/90">EPI Entregue (Luvas)</div>
                            </div>
                        </div>
                    </div>

                    <div className="p-8 rounded-3xl bg-white/[0.02] border border-white/5">
                        <h3 className="text-xs font-black uppercase tracking-[0.2em] text-white/40 mb-6">Equipamentos de Proteção</h3>
                        <div className="space-y-3">
                            {[
                                { name: 'Protetor Auricular Plug', ca: '12345', status: 'Válido' },
                                { name: 'Botina de Segurança C/ Biqueira', ca: '56789', status: 'Válido' },
                                { name: 'Luva de Proteção Mecânica', ca: '31245', status: 'Válido' }
                            ].map((epi, i) => (
                                <div key={i} className="flex justify-between items-center p-4 rounded-2xl bg-black/20 border border-white/5">
                                    <div className="flex gap-3 items-center">
                                        <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-white/40"><Shield size={16} /></div>
                                        <div>
                                            <div className="text-sm font-bold text-white">{epi.name}</div>
                                            <div className="text-[10px] font-bold text-white/20">CA: {epi.ca}</div>
                                        </div>
                                    </div>
                                    <div className="text-[10px] font-black text-emerald-400 uppercase">{epi.status}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="space-y-6">
                    <div className="p-8 rounded-3xl bg-emerald-500/5 border border-emerald-500/10 border-dashed relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-4 opacity-10"><FileText size={48} /></div>
                        <h3 className="text-xs font-black uppercase tracking-[0.2em] text-emerald-400 mb-4">Ações Rápidas</h3>
                        <button className="w-full text-left p-4 rounded-2xl bg-emerald-500 text-emerald-950 text-xs font-black uppercase tracking-widest mb-3 hover:bg-emerald-400 transition-all flex items-center justify-between">
                            Solicitar Novo ASO
                            <CheckCircle2 size={14} />
                        </button>
                        <button className="w-full text-left p-4 rounded-2xl bg-white/5 border border-white/10 text-white/60 text-xs font-black uppercase tracking-widest hover:bg-white/10 transition-all">
                            Relatar Incidente
                        </button>
                    </div>

                    <div className="p-8 rounded-3xl bg-violet-600/10 border border-violet-500/20 relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-4 opacity-20 text-violet-400"><Sparkles size={32} /></div>
                        <h3 className="text-xs font-black uppercase tracking-[0.2em] text-violet-400 mb-4">Orkesst Copilot</h3>
                        <p className="text-xs text-white/40 font-medium italic leading-relaxed mb-6">
                            "A auditoria de conformidade deste colaborador está em 100%. Todos os riscos do GHE estão mitigados."
                        </p>
                        <div className="flex flex-col gap-2">
                            <button className="p-2 text-[9px] text-left bg-violet-500/20 text-violet-200 border border-violet-500/30 rounded-lg font-bold">
                                Como este cálculo foi feito?
                            </button>
                            <button className="p-2 text-[9px] text-left bg-violet-500/20 text-violet-200 border border-violet-500/30 rounded-lg font-bold">
                                Gerar Trilha de Diligência
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </LivePreviewShell>
    );
}
