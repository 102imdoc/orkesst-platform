'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function AuditoriaPage() {
    return (
        <div className="animate-in fade-in duration-700">
            <div className="mb-12">
                <div className="flex items-center gap-3 mb-4">
                    <span className="w-1 h-6 bg-purple-500 rounded-full" />
                    <h1 className="text-4xl font-black text-white italic tracking-tighter uppercase">
                        Cenário 9: Auditoria Forense
                    </h1>
                </div>
                <div className="flex gap-4">
                    <span className="pill pill-secondary">Ledger Imutável</span>
                </div>
            </div>

            <div className="glass-panel p-8">
                <div className="label-caps opacity-40 mb-8">Blockchain Operational Logs</div>
                <div className="font-mono text-[11px] space-y-3">
                    {[
                        { time: '2026-02-03 18:30:14', hash: '8f4e2...a1b2', action: 'EPI_VALIDATION_SUCCESS', entity: 'CA-12345' },
                        { time: '2026-02-03 18:25:01', hash: '3c1d2...f9e0', action: 'GOVERNANCE_BLOCK_ACTIVE', entity: 'ASO_EXPIRED' },
                        { time: '2026-02-03 18:15:33', hash: '5a6b7...c8d9', action: 'S_2240_XML_GENERATED', entity: 'eSocial_V1.2' },
                    ].map((log, i) => (
                        <div key={i} className="flex gap-8 group cursor-crosshair hover:bg-white/5 p-2 rounded transition-colors">
                            <span className="text-blue-400/60">{log.time}</span>
                            <span className="text-white/20">{log.hash}</span>
                            <span className="text-white font-bold">{log.action}</span>
                            <span className="text-blue-400 ml-auto">{log.entity}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
