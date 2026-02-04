
'use client'

import { useState } from 'react';
import { Key, Globe, Plus, Trash, Copy, ShieldCheck, Activity } from 'lucide-react';

export function DeveloperDashboard() {
    const [keys, setKeys] = useState<{ id: string, masked: string, created: string }[]>([
        { id: 'k1', masked: 'orkesst_live_...8f2a', created: '2026-01-15' }
    ]);

    const [webhooks, setWebhooks] = useState<{ id: string, url: string, event: string }[]>([
        { id: 'w1', url: 'https://api.client.com/webhooks', event: 'ASO_DONE' }
    ]);

    const handleCreateKey = () => {
        // Mock creation
        setKeys([...keys, { id: `k${Date.now()}`, masked: 'orkesst_live_...NEW1', created: 'Hoje' }]);
    };

    const handleCreateWebhook = () => {
        setWebhooks([...webhooks, { id: `w${Date.now()}`, url: 'https://...', event: 'ALL_EVENTS' }]);
    };

    return (
        <div className="space-y-8 p-6">
            {/* Header */}
            <div>
                <h2 className="text-2xl font-bold flex items-center gap-2">
                    <Activity className="text-primary" /> 
                    Developer Ecosystem
                </h2>
                <p className="text-muted text-sm">Gerencie suas chaves de API e integrações via Webhook.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* API Keys Section */}
                <div className="glass p-6 rounded-xl border border-white/10">
                    <div className="flex justify-between items-center mb-6">
                        <div className="flex items-center gap-2 text-emerald-400">
                            <Key size={20} />
                            <h3 className="font-semibold text-lg text-white">API Keys</h3>
                        </div>
                        <button onClick={handleCreateKey} className="btn-primary text-xs flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30 transition-all border border-emerald-500/30">
                            <Plus size={14} /> Nova Chave
                        </button>
                    </div>

                    <div className="space-y-3">
                        {keys.map(key => (
                            <div key={key.id} className="group p-4 rounded-lg bg-surface flex justify-between items-center border border-white/5 hover:border-white/10 transition-all">
                                <div>
                                    <div className="flex items-center gap-2">
                                        <code className="text-sm font-mono text-emerald-200/80 bg-black/20 px-2 py-0.5 rounded">{key.masked}</code>
                                        <button className="text-muted hover:text-white transition-colors" title="Copiar"><Copy size={12} /></button>
                                    </div>
                                    <div className="text-[10px] text-muted mt-1 uppercase tracking-wider flex items-center gap-1">
                                        <ShieldCheck size={10} /> Full Access • Criada em {key.created}
                                    </div>
                                </div>
                                <button className="text-red-400/50 hover:text-red-400 hover:bg-red-400/10 p-2 rounded-lg transition-all opacity-0 group-hover:opacity-100">
                                    <Trash size={16} />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Webhooks Section */}
                <div className="glass p-6 rounded-xl border border-white/10">
                    <div className="flex justify-between items-center mb-6">
                        <div className="flex items-center gap-2 text-blue-400">
                            <Globe size={20} />
                            <h3 className="font-semibold text-lg text-white">Webhooks</h3>
                        </div>
                        <button onClick={handleCreateWebhook} className="btn-primary text-xs flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-500/20 text-blue-300 hover:bg-blue-500/30 transition-all border border-blue-500/30">
                            <Plus size={14} /> Novo Hook
                        </button>
                    </div>

                    <div className="space-y-3">
                        {webhooks.map(hook => (
                            <div key={hook.id} className="group p-4 rounded-lg bg-surface flex justify-between items-center border border-white/5 hover:border-white/10 transition-all">
                                <div className="overflow-hidden">
                                    <div className="flex items-center gap-2">
                                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                                        <span className="text-sm font-medium text-blue-200 truncate">{hook.url}</span>
                                    </div>
                                    <div className="text-[10px] text-muted mt-1 uppercase tracking-wider bg-blue-500/10 inline-block px-1.5 py-0.5 rounded border border-blue-500/20 text-blue-300">
                                        {hook.event}
                                    </div>
                                </div>
                                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                     <button className="text-muted hover:text-white p-2 hover:bg-white/5 rounded-lg text-xs">Test</button>
                                     <button className="text-red-400/50 hover:text-red-400 hover:bg-red-400/10 p-2 rounded-lg">
                                        <Trash size={16} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            
            <div className="mt-8 p-4 rounded-xl bg-orange-500/10 border border-orange-500/20 text-orange-200/80 text-sm flex gap-3 items-start">
                 <ShieldCheck size={18} className="mt-0.5 text-orange-400" />
                 <div>
                    <h4 className="font-bold text-orange-400 mb-1">Segurança Garantida</h4>
                    <p>Todas as assinaturas de webhook são protegidas com HMAC-SHA256 (Header: <code>X-Orkesst-Signature</code>). Utilize sua chave secreta para validar a origem das requisições.</p>
                 </div>
            </div>
        </div>
    );
}
