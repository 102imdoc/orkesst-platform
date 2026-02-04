'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { DemoProvider } from './DemoProvider';
import '@/styles/demo.css';

const scenarios = [
    { id: 'executivo', label: '1. Visão Executiva', path: '/demo/executivo', icon: '🏛️' },
    { id: 'aso-vencido', label: '2. ASO Vencido', path: '/demo/aso-vencido', icon: '👤' },
    { id: 'risco-novo', label: '3. Novo Risco (92dB)', path: '/demo/risco-novo', icon: '🔊' },
    { id: 'epi-mitigando', label: '4. EPI Mitigando', path: '/demo/epi-mitigando', icon: '🛡️' },
    { id: 'epi-falha', label: '5. Falha de EPI', path: '/demo/epi-falha', icon: '⚠️' },
    { id: 'epi-correcao', label: '6. Correção de EPI', path: '/demo/epi-correcao', icon: '✅' },
    { id: 'exame-complementar', label: '7. Exame Automático', path: '/demo/exame-complementar', icon: '🏥' },
    { id: 'impacto-financeiro', label: '8. Impacto Financeiro', path: '/demo/impacto-financeiro', icon: '💰' },
    { id: 'riscos-futuros', label: '9. Riscos Futuros', path: '/demo/riscos-futuros', icon: '📡' },
    { id: 'auditoria', label: '10. Auditoria', path: '/demo/auditoria', icon: '📋' },
    { id: 'ppp', label: '11. PPP Forense', path: '/demo/ppp', icon: '📜' },
];

export default function DemoLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();

    return (
        <DemoProvider>
            <div className="demo-root">
                {/* Sidebar Glass Sidebar */}
                <aside className="demo-sidebar">
                    <div className="p-8 border-b border-white/5" style={{ background: 'rgba(255, 255, 255, 0.01)' }}>
                        <Link href="/landing">
                            <motion.div 
                                whileHover={{ scale: 1.02 }}
                                className="flex items-center gap-4 cursor-pointer"
                            >
                                <div 
                                    className="flex items-center justify-center font-black italic shadow-2xl"
                                    style={{ 
                                        width: '48px', height: '48px', backgroundColor: '#2563eb', borderRadius: '16px', 
                                        color: 'white', fontSize: '24px', border: '1px solid rgba(255, 255, 255, 0.1)' 
                                    }}
                                >
                                    A
                                </div>
                                <div>
                                    <h1 style={{ fontSize: '20px', fontWeight: 900, letterSpacing: '-0.05em', color: 'white', textTransform: 'uppercase', fontStyle: 'italic', margin: 0 }}>
                                        Orkesst Demo
                                    </h1>
                                    <span className="label-caps" style={{ color: '#60a5fa', marginTop: '6px' }}>Forensic Intelligence</span>
                                </div>
                            </motion.div>
                        </Link>
                    </div>

                    <nav className="flex-1 overflow-y-auto p-5 py-10 gap-2 flex flex-col custom-scrollbar">
                        <div className="px-4 mb-4 label-caps opacity-40">
                            Strategic Acts
                        </div>
                        {scenarios.map((scenario) => {
                            const isActive = pathname === scenario.path;
                            return (
                                <Link key={scenario.id} href={scenario.path}>
                                    <motion.div
                                        whileHover={{ x: 6, backgroundColor: 'rgba(255, 255, 255, 0.03)' }}
                                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                                        className={`flex items-center gap-4 px-5 py-4 rounded-2xl cursor-pointer transition-all border border-transparent ${
                                            isActive 
                                            ? 'shadow-glow-blue' 
                                            : ''
                                        }`}
                                        style={{
                                            background: isActive ? 'rgba(59, 130, 246, 0.1)' : 'transparent',
                                            borderColor: isActive ? 'rgba(59, 130, 246, 0.3)' : 'transparent',
                                            color: isActive ? '#93c5fd' : '#94a3b8'
                                        }}
                                    >
                                        <span style={{ fontSize: '20px' }}>{scenario.icon}</span>
                                        <span style={{ fontSize: '13px', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '-0.02em' }}>
                                            {scenario.label}
                                        </span>
                                        {isActive && (
                                            <div 
                                                className="shadow-glow-blue"
                                                style={{ marginLeft: 'auto', width: '6px', height: '6px', borderRadius: '50%', background: '#3b82f6' }}
                                            />
                                        )}
                                    </motion.div>
                                </Link>
                            );
                        })}
                    </nav>

                    <div className="p-8 border-t border-white/5" style={{ background: 'rgba(0, 0, 0, 0.2)' }}>
                        <div 
                            className="flex items-center gap-4 p-4 rounded-2xl border"
                            style={{ background: 'rgba(255, 255, 255, 0.02)', borderColor: 'rgba(255, 255, 255, 0.05)' }}
                        >
                            <div 
                                className="flex items-center justify-center font-black italic shadow-lg"
                                style={{ width: '40px', height: '40px', background: 'linear-gradient(to top right, #2563eb, #4f46e5)', borderRadius: '12px', fontSize: '11px', color: 'white' }}
                            >
                                PRO
                            </div>
                            <div>
                                <p style={{ fontSize: '12px', fontWeight: 900, color: 'white', margin: 0, textTransform: 'uppercase', letterSpacing: '-0.02em', fontStyle: 'italic' }}>
                                    Enterprise Flow
                                </p>
                                <p className="label-caps" style={{ marginTop: '4px' }}>Live Environment</p>
                            </div>
                        </div>
                    </div>
                </aside>

                {/* Main Content Area */}
                <main className="demo-main">
                    {/* Visual Glow Backgrounds */}
                    <div 
                        className="absolute pointer-events-none" 
                        style={{ top: '-20%', right: '-10%', width: '60%', height: '60%', background: 'rgba(37, 99, 235, 0.1)', filter: 'blur(180px)', borderRadius: '50%' }} 
                    />
                    
                    {/* Header / Toolbar */}
                    <header className="demo-header shadow-2xl">
                        <div className="flex items-center gap-5">
                            <div className="label-caps opacity-40" style={{ letterSpacing: '0.4em' }}>Operational Status</div>
                            <div style={{ width: '8px', height: '8px', background: '#3b82f6', borderRadius: '50%', boxShadow: '0 0 10px #3b82f6' }} />
                            <span 
                                style={{ fontWeight: 900, fontSize: '10px', fontFamily: 'monospace', letterSpacing: '0.1em', background: 'rgba(59, 130, 246, 0.05)', padding: '4px 12px', borderRadius: '9999px', border: '1px solid rgba(59, 130, 246, 0.2)', color: '#60a5fa' }}
                            >
                                AGENT_MODE_SIMULATION
                            </span>
                        </div>
                        
                        <div className="flex items-center gap-8">
                            <div 
                                className="flex items-center gap-3 px-4 py-2 rounded-xl border"
                                style={{ background: 'rgba(34, 197, 94, 0.05)', borderColor: 'rgba(34, 197, 94, 0.1)', color: '#22c55e' }}
                            >
                                <span style={{ fontSize: '9px', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.2em', fontStyle: 'italic' }}>
                                    Forensic Integrity Secure
                                </span>
                                <div style={{ width: '6px', height: '6px', background: '#22c55e', borderRadius: '50%', boxShadow: '0 0 10px #22c55e' }} />
                            </div>
                            <button className="btn-base btn-secondary-glass">
                                Export Technical Dossier
                            </button>
                        </div>
                    </header>

                    {/* Scenario Space */}
                    <section className="demo-content scroll-smooth">
                        {children}
                    </section>
                </main>
            </div>

            <style jsx global>{`
                .custom-scrollbar::-webkit-scrollbar {
                    width: 4px;
                }
                .custom-scrollbar::-webkit-scrollbar-track {
                    background: transparent;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb {
                    background: rgba(255, 255, 255, 0.05);
                    border-radius: 10px;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                    background: rgba(59, 130, 246, 0.4);
                }
            `}</style>
        </DemoProvider>
    );
}
