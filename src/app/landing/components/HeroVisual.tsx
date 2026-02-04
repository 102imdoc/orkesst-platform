'use client';

import React from 'react';
import { motion } from 'framer-motion';

export function HeroVisual() {
    return (
        <div className="relative w-full max-w-xl mx-auto lg:mx-0">
            {/* Main glass card */}
            <motion.div 
                initial={{ rotateY: -10, rotateX: 5, opacity: 0 }}
                animate={{ rotateY: 0, rotateX: 0, opacity: 1 }}
                className="bg-white/[0.03] border border-white/10 rounded-[40px] p-8 shadow-2xl backdrop-blur-xl relative overflow-hidden"
            >
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
                
                <div className="flex justify-between items-center mb-10">
                    <div className="flex gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-red-500/40" />
                        <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/40" />
                        <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/40" />
                    </div>
                    <span className="text-[9px] font-bold text-white/20 uppercase tracking-widest">status_monitor_v4</span>
                </div>

                <div className="space-y-8">
                    <div className="flex items-center gap-6">
                        <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-2xl grayscale group-hover:grayscale-0 transition-all">👨‍🔧</div>
                        <div>
                            <div className="text-white/40 text-[10px] font-bold uppercase tracking-widest mb-1">Colaborador</div>
                            <div className="text-lg font-black text-white" style={{ color: '#f8fafc' }}>Carlos Prevenção</div>
                        </div>
                        <div className="ml-auto px-4 py-2 bg-red-500/10 border border-red-500/20 rounded-xl text-red-500 text-[10px] font-black uppercase tracking-widest animate-pulse">
                            Inapto
                        </div>
                    </div>

                    <div className="p-6 bg-white/5 border border-white/10 rounded-2xl space-y-4">
                        <div className="flex justify-between text-[10px] font-bold">
                            <span className="text-white/40 uppercase tracking-widest">Alerta de Governança</span>
                            <span className="text-emerald-500">Copilot Ativo</span>
                        </div>
                        <p className="text-sm font-medium text-white/80 leading-relaxed italic">
                            "Bloqueio automático de aptidão técnica. O EPI auditivo (Prot. Plug) está com o Certificado de Aprovação (CA) vencido."
                        </p>
                        <button className="w-full py-3 bg-emerald-500 text-emerald-950 font-black text-[10px] uppercase tracking-[0.2em] rounded-xl hover:bg-emerald-400 transition-all">
                            Regularizar Agora
                        </button>
                    </div>
                </div>

                {/* Decorative glow */}
                <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-emerald-500/20 blur-[100px] rounded-full" />
            </motion.div>

            {/* Floating context cards */}
            <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-10 -right-10 hidden xl:block p-4 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-md"
            >
                <div className="text-[9px] font-black text-emerald-400 uppercase tracking-widest">eSocial S-2240</div>
                <div className="text-[8px] text-white/40 mt-1 font-mono">Sync: OK_CERTIFIED</div>
            </motion.div>
        </div>
    );
}
