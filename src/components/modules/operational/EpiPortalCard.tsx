
'use client';

import React from 'react';
import { ShieldCheck, Calendar, FileSignature, AlertCircle, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

interface EpiPortalCardProps {
    epi: {
        id: string; // Event ID or EPI ID
        name: string;
        ca: string;
        deliveryDate: string;
        expiryDate: string;
        status: 'PENDING' | 'COMPLETED' | 'EXPIRED' | 'WARNING';
        gheName?: string;
        riskName?: string;
    };
    onConfirm?: () => void;
    isProcessing?: boolean;
}

export function EpiPortalCard({ epi, onConfirm, isProcessing }: EpiPortalCardProps) {
    const isPending = epi.status === 'PENDING';
    const isExpired = epi.status === 'EXPIRED';
    const isValid = epi.status === 'COMPLETED';

    const statusConfig = {
        PENDING: { label: 'Pendente de Confirmação', color: 'text-warning', border: 'border-warning/20', bg: 'bg-warning/5', icon: AlertCircle },
        COMPLETED: { label: 'Entregue e Ativo', color: 'text-success', border: 'border-success/20', bg: 'bg-success/5', icon: CheckCircle2 },
        EXPIRED: { label: 'Equipamento Vencido', color: 'text-error', border: 'border-error/20', bg: 'bg-error/5', icon: AlertCircle },
        WARNING: { label: 'Vence em breve', color: 'text-warning', border: 'border-warning/20', bg: 'bg-warning/5', icon: AlertCircle },
    };

    const config = statusConfig[epi.status] || statusConfig.PENDING;
    const StatusIcon = config.icon;

    return (
        <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`p-5 rounded-3xl border ${config.border} ${config.bg} transition-all flex flex-col gap-4 relative overflow-hidden group`}
        >
            {/* Status Badge */}
            <div className="flex justify-between items-start relative z-10">
                <div className={`flex items-center gap-1.5 px-2 py-1 rounded-lg bg-black/20 border ${config.border}`}>
                    <StatusIcon size={12} className={config.color} />
                    <span className={`text-[10px] font-black uppercase tracking-wider ${config.color}`}>
                        {config.label}
                    </span>
                </div>
                <div className="px-2 py-1 rounded bg-white/5 border border-white/10 text-[10px] font-black text-white/50 uppercase">
                    CA {epi.ca}
                </div>
            </div>

            {/* Title & Info */}
            <div className="relative z-10">
                <h3 className="text-base font-black text-white mb-2 group-hover:text-primary transition-colors">
                    {epi.name}
                </h3>
                
                {epi.gheName && (
                    <div className="flex flex-col gap-1 mb-4">
                        <span className="text-[10px] uppercase font-bold text-text-dim tracking-widest">Proteção para</span>
                        <p className="text-xs font-medium text-slate-300">
                            GHE: <span className="text-white">{epi.gheName}</span>
                            {epi.riskName && <> • Risco: <span className="text-white">{epi.riskName}</span></>}
                        </p>
                    </div>
                )}
            </div>

            {/* Dates */}
            <div className="flex items-center justify-between pt-4 border-t border-white/5 relative z-10">
                <div className="flex flex-col gap-1">
                    <span className="text-[10px] uppercase font-bold text-text-dim">Validade</span>
                    <span className={`text-xs font-bold flex items-center gap-1.5 ${isExpired ? 'text-error' : 'text-white'}`}>
                        {new Date(epi.expiryDate).toLocaleDateString('pt-BR')}
                    </span>
                </div>
                <div className="flex flex-col gap-1 text-right">
                    <span className="text-[10px] uppercase font-bold text-text-dim">Entrega</span>
                    <span className="text-xs font-bold text-white/80">
                        {new Date(epi.deliveryDate).toLocaleDateString('pt-BR')}
                    </span>
                </div>
            </div>

            {/* Action Button */}
            {isPending && (
                <button
                    onClick={onConfirm}
                    disabled={isProcessing}
                    className="w-full mt-2 py-3 bg-warning/20 hover:bg-warning/30 border border-warning/30 rounded-xl text-warning text-xs font-black uppercase tracking-widest transition-all flex items-center justify-center gap-2 group-hover:scale-[1.02] active:scale-95 disabled:opacity-50"
                >
                    {isProcessing ? (
                        <div className="w-4 h-4 border-2 border-warning/30 border-t-warning rounded-full animate-spin" />
                    ) : (
                        <>
                            Aceitar e Assinar
                            <FileSignature size={14} />
                        </>
                    )}
                </button>
            )}

            {isValid && (
                <div className="w-full mt-2 py-2 flex items-center justify-center gap-2 text-[10px] font-bold text-success/60 uppercase tracking-widest">
                    <ShieldCheck size={14} />
                    Confirmado em {new Date(epi.deliveryDate).toLocaleDateString('pt-br')}
                </div>
            )}
        </motion.div>
    );
}
