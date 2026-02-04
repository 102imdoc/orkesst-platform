
'use client'

import { useState, useEffect } from 'react';
import { Activity, Server, Database, Globe, AlertTriangle, CheckCircle, XCircle } from 'lucide-react';

export function SystemHealthDashboard() {
    const [health, setHealth] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    // Mock fetch for code-only mode
    useEffect(() => {
        // Simulate API call delay
        const timer = setTimeout(() => {
            setHealth({
                status: 'HEALTHY',
                checks: {
                    DATABASE: 'UP',
                    ASAAS_PAYMENTS: 'UP',
                    OPENAI_GATEWAY: 'UP',
                    WHATSAPP_API: 'UP'
                },
                timestamp: new Date().toISOString(),
                uptime: 12345
            });
            setLoading(false);
        }, 1000);
        return () => clearTimeout(timer);
    }, []);

    if (loading) return <div className="p-8 text-white">Carregando diagnósticos...</div>;

    const getStatusIcon = (status: string) => {
        if (status === 'UP' || status === 'HEALTHY') return <CheckCircle className="text-emerald-400" />;
        if (status === 'DOWN') return <XCircle className="text-red-500" />;
        return <AlertTriangle className="text-amber-400" />;
    };

    return (
        <div className="space-y-6 p-6">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold flex items-center gap-2 text-white">
                        <Activity className="text-blue-400" />
                        System Diagnostics
                    </h2>
                    <p className="text-muted text-sm mt-1">Status Operacional em Tempo Real</p>
                </div>
                <div className={`px-4 py-2 rounded-lg font-mono font-bold flex items-center gap-2 ${
                    health.status === 'HEALTHY' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-red-500/20 text-red-400 border border-red-500/30'
                }`}>
                    {health.status}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* Database Card */}
                <div className="glass p-5 rounded-xl border border-white/10 flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                        <div className="p-2 rounded-lg bg-blue-500/20 text-blue-400">
                            <Database size={20} />
                        </div>
                        {getStatusIcon(health.checks.DATABASE)}
                    </div>
                    <div className="mt-4">
                        <h3 className="font-semibold text-white">PostgreSQL Primary</h3>
                        <p className="text-xs text-muted">Core Data Persistence</p>
                    </div>
                </div>

                {/* API Gateway Card */}
                <div className="glass p-5 rounded-xl border border-white/10 flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                        <div className="p-2 rounded-lg bg-indigo-500/20 text-indigo-400">
                            <Server size={20} />
                        </div>
                        {getStatusIcon(health.checks.OPENAI_GATEWAY)}
                    </div>
                    <div className="mt-4">
                        <h3 className="font-semibold text-white">AI Engine Gateway</h3>
                        <p className="text-xs text-muted">OpenAI / Anthropic Proxy</p>
                    </div>
                </div>

                {/* Payments Card */}
                <div className="glass p-5 rounded-xl border border-white/10 flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                        <div className="p-2 rounded-lg bg-rose-500/20 text-rose-400">
                            <Globe size={20} />
                        </div>
                        {getStatusIcon(health.checks.ASAAS_PAYMENTS)}
                    </div>
                    <div className="mt-4">
                        <h3 className="font-semibold text-white">FinOps & Payments</h3>
                        <p className="text-xs text-muted">Asaas Integration</p>
                    </div>
                </div>

                {/* Comm Card */}
                <div className="glass p-5 rounded-xl border border-white/10 flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                        <div className="p-2 rounded-lg bg-green-500/20 text-green-400">
                            <Globe size={20} />
                        </div>
                        {getStatusIcon(health.checks.WHATSAPP_API)}
                    </div>
                    <div className="mt-4">
                        <h3 className="font-semibold text-white">Notification Hub</h3>
                        <p className="text-xs text-muted">WhatsApp / Email Dispatcher</p>
                    </div>
                </div>
            </div>

            <div className="glass p-6 rounded-xl border border-white/10 mt-6">
                <h3 className="font-semibold text-white mb-4">Liveliness & Metrics</h3>
                <div className="space-y-2 font-mono text-sm text-muted">
                    <div className="flex justify-between border-b border-white/5 pb-2">
                        <span>System Uptime</span>
                        <span className="text-emerald-300">{(health.uptime / 3600).toFixed(2)} hours</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 py-2">
                        <span>Last Check</span>
                        <span className="text-blue-300">{health.timestamp}</span>
                    </div>
                    <div className="flex justify-between py-2">
                         <span>Environment Mode</span>
                         <span className="text-amber-300">CODE_ONLY_MOCK</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
