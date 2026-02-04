'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { FutureRiskDashboard } from '../operational/components/FutureRiskDashboard';
import { ScenarioController } from '../components/ScenarioController';
import { HowItWorks } from './components/HowItWorks';
import { ProblemSection } from './components/ProblemSection';
import { MicroCases } from './components/MicroCases';
import { HeroVisual } from './components/HeroVisual';
import { TrustBadges } from './components/TrustBadges';
import '@/styles/demo.css';

export default function LandingPage() {
    return (
        <div className="min-h-screen bg-[#050505] text-[#e5e5e5] selection:bg-emerald-500/30 font-sans">
            {/* Nav */}
            <nav className="fixed top-0 w-full z-50 px-8 py-6 flex justify-between items-center bg-[#050505]/60 backdrop-blur-xl border-b border-white/5">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.3)] flex items-center justify-center font-black text-emerald-950">O</div>
                    <span className="font-bold tracking-tight text-white uppercase letter-spacing-wide">ORKESST</span>
                </div>
                <div className="hidden md:flex items-center gap-8 text-xs font-bold uppercase tracking-widest text-white/40">
                    <a href="/docs" className="hover:text-emerald-400 transition-colors">Manual</a>
                    <a href="#live-preview" className="hover:text-emerald-400 transition-colors">Live Demo</a>
                    <a href="#" className="hover:text-emerald-400 transition-colors">Enterprise</a>
                </div>
                <button className="px-6 py-2.5 bg-white text-black text-xs font-black uppercase tracking-widest rounded-xl hover:bg-emerald-400 transition-all shadow-[0_0_20px_rgba(255,255,255,0.1)]">
                    Agendar Demo
                </button>
            </nav>

            {/* 1. HERO */}
            <header className="pt-40 pb-20 px-8 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center overflow-hidden">
                <motion.div
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                >
                    <span className="inline-block px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[9px] font-black uppercase tracking-[0.3em] mb-8">
                        Orquestração Estratégica de SST
                    </span>
                    <h1 className="text-6xl md:text-7xl font-black tracking-tighter mb-8 leading-[0.9] text-white">
                        ORKESST.<br />
                        <span className="text-white/20">O maestro da sua governança.</span>
                    </h1>
                    <p className="max-w-xl text-white/50 text-lg md:text-xl font-medium mb-12 leading-relaxed">
                        A plataforma que orquestra riscos, pessoas, documentos e decisões em uma única trilha auditável. Do risco operacional ao ROI corporativo.
                    </p>
                    <div className="flex flex-wrap items-center gap-4">
                        <a href="#live-preview" className="px-8 py-5 bg-white text-black text-xs font-black uppercase tracking-[0.2em] rounded-2xl hover:bg-emerald-400 transition-all shadow-xl">
                            Ver em Ação
                        </a>
                        <button className="px-8 py-5 bg-white/5 border border-white/10 text-white text-xs font-black uppercase tracking-[0.2em] rounded-2xl hover:bg-white/10 transition-all">
                            Demo Enterprise
                        </button>
                    </div>
                </motion.div>

                <HeroVisual />
            </header>

            {/* 2. O PROBLEMA */}
            <ProblemSection />

            {/* 3. A VIRADA (How It Works) */}
            <HowItWorks />

            {/* 4. LIVE PREVIEW */}
            <section id="live-preview" className="px-8 py-40 max-w-[1400px] mx-auto min-h-screen flex flex-col justify-center">
                <div className="text-center mb-24">
                    <span className="text-emerald-400 font-mono text-[10px] uppercase tracking-[0.4em] mb-4 block">Engine Simulation</span>
                    <h2 className="text-4xl md:text-7xl font-black tracking-tighter text-white">Não acredite. <span className="text-white/20">Observe.</span></h2>
                    <p className="mt-8 text-white/40 text-lg max-w-2xl mx-auto font-medium">Explore as diferentes facetas da orquestração Orkesst através de nossa simulação interativa.</p>
                </div>

                <div className="relative group p-1 bg-gradient-to-b from-white/10 to-transparent rounded-[48px]">
                    <div className="relative bg-[#050505] rounded-[47px] overflow-hidden min-h-[800px] flex flex-col items-center justify-center p-2">
                         <div className="w-full h-full min-h-[750px] rounded-[40px] overflow-hidden">
                             {/* Default to Employee View for the main page preview */}
                             <iframe 
                                src="/demo/employee" 
                                className="w-full h-full border-none pointer-events-auto"
                                style={{ transform: 'scale(1)', transformOrigin: 'top center' }}
                             />
                         </div>
                    </div>
                    {/* Perspective Gradient Overlay */}
                    <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#050505] to-transparent pointer-events-none" />
                </div>

                <div className="mt-12 text-center">
                    <p className="text-white/20 text-[10px] font-black uppercase tracking-[0.3em] mb-6">Explore outros contextos:</p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <Link href="/demo/clinic" className="px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-white/60 text-xs font-black uppercase tracking-widest hover:bg-white/10 transition-all">Clínica</Link>
                        <Link href="/demo/company" className="px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-white/60 text-xs font-black uppercase tracking-widest hover:bg-white/10 transition-all">Empresa</Link>
                        <Link href="/demo/finops" className="px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-white/60 text-xs font-black uppercase tracking-widest hover:bg-white/10 transition-all">Financeiro</Link>
                    </div>
                </div>
            </section>

            {/* 5. MICRO CASOS */}
            <MicroCases />

            {/* 6. PARA QUEM É */}
            <section className="px-8 py-40 bg-white/[0.01]">
                <div className="max-w-7xl mx-auto">
                    <div className="mb-24">
                        <h2 className="text-4xl font-black tracking-tighter text-white">O Orkesst <span className="text-white/20">é para você?</span></h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {[
                            { title: 'Clínicas de SST', desc: 'Transforme o faturamento em um processo técnico auditável e sem glosas.' },
                            { title: 'Empresas Multiunidade', desc: 'Governança centralizada com visão granular e pulso em tempo real.' },
                            { title: 'Operações de Risco', desc: 'Indústrias e construção onde a segurança é infraestrutura crítica.' },
                            { title: 'Departamentos Estratégicos', desc: 'RH, Jurídico e Financeiro falando a mesma língua técnica.' }
                        ].map((item, i) => (
                            <div key={i} className="p-10 bg-white/[0.02] border border-white/5 rounded-[40px] hover:bg-emerald-500/5 transition-all">
                                <h3 className="text-xl font-bold mb-4">{item.title}</h3>
                                <p className="text-white/40 text-sm font-medium leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 7. CONFIANÇA & GOVERNANÇA */}
            <TrustBadges />

            {/* 8. CTA FINAL */}
            <section className="px-8 py-60 text-center relative overflow-hidden">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/10 blur-[150px] -z-10 rounded-full" />
                <h2 className="text-5xl md:text-8xl font-black tracking-tighter text-white mb-12">
                    Pare de reagir.<br />
                    <span className="text-white/20">Comece a operar.</span>
                </h2>
                <div className="flex justify-center gap-4">
                     <button className="px-12 py-6 bg-emerald-500 text-emerald-950 text-base font-black uppercase tracking-widest rounded-2xl hover:bg-emerald-400 transition-all shadow-2xl">
                        Solicitar Proposta
                    </button>
                </div>
            </section>

            {/* Footer */}
            <footer className="px-8 py-20 border-t border-white/5 text-center">
                <div className="mb-8 font-black tracking-tighter text-3xl text-white">ORKESST.</div>
                <div className="text-white/20 text-[10px] font-bold uppercase tracking-[0.5em] mb-4">
                    ORCHESTRATED GOVERNANCE STANDARDS &copy; 2026
                </div>
                <div className="text-white/10 text-[8px] font-mono">
                    AUTH_LEVEL_ENTERPRISE // NODE_SYNC_OK
                </div>
            </footer>
        </div>
    );
}
