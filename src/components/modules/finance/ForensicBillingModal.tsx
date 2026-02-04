'use client'

import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Coins, CheckCircle2, ShieldCheck, FileText, X } from 'lucide-react'

interface ForensicBillingModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
    itemTitle: string;
    itemCost: number;
    currentBalance?: number;
}

export function ForensicBillingModal({ 
    isOpen, 
    onClose, 
    onConfirm, 
    itemTitle = "Dossiê Forense Certificado", 
    itemCost = 50,
    currentBalance = 500 // Mock default
}: ForensicBillingModalProps) {
    if (!isOpen) return null

    return (
        <AnimatePresence>
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
            >
                <div className="absolute inset-0" onClick={onClose}></div>
                
                <motion.div 
                    initial={{ scale: 0.9, y: 20 }}
                    animate={{ scale: 1, y: 0 }}
                    className="relative bg-[#0f172a] border border-slate-700/50 rounded-2xl w-full max-w-md shadow-2xl overflow-hidden"
                >
                    {/* Header Gradient */}
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-600"></div>

                    {/* Close Button */}
                    <button onClick={onClose} className="absolute top-4 right-4 text-slate-500 hover:text-white transition-colors">
                        <X size={20} />
                    </button>

                    <div className="p-8">
                        {/* Icon & Title */}
                        <div className="flex flex-col items-center text-center mb-8">
                            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-500/20 to-yellow-500/10 border border-amber-500/30 flex items-center justify-center mb-4 shadow-[0_0_30px_rgba(245,158,11,0.2)]">
                                <ShieldCheck size={32} className="text-amber-400" />
                            </div>
                            <h2 className="text-xl font-bold text-white mb-2">Confirmação de Transação</h2>
                            <p className="text-sm text-slate-400">Você está prestes a gerar um ativo jurídico certificado.</p>
                        </div>

                        {/* Transaction Details Card */}
                        <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-4 mb-8">
                            <div className="flex items-center justify-between mb-4 pb-4 border-b border-slate-800">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-slate-800 rounded-lg">
                                        <FileText size={18} className="text-slate-300" />
                                    </div>
                                    <div className="text-left">
                                        <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">Item</p>
                                        <p className="text-sm font-semibold text-white">{itemTitle}</p>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-amber-500/10 rounded-lg">
                                        <Coins size={18} className="text-amber-400" />
                                    </div>
                                    <div className="text-left">
                                        <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">Custo</p>
                                        <p className="text-sm font-bold text-amber-400">{itemCost} Créditos</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="text-[10px] text-slate-500 mb-0.5">Saldo Disponível</p>
                                    <p className="text-xs font-mono text-slate-300">{currentBalance} → <span className="text-amber-400/80">{currentBalance - itemCost}</span></p>
                                </div>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="flex gap-3">
                            <button 
                                onClick={onClose}
                                className="flex-1 py-3 px-4 rounded-xl border border-slate-700 hover:bg-slate-800 text-slate-300 font-medium transition-all text-sm"
                            >
                                Cancelar
                            </button>
                            <button 
                                onClick={onConfirm}
                                className="flex-[2] py-3 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-black font-bold shadow-lg shadow-amber-500/20 transition-all text-sm flex items-center justify-center gap-2 group"
                            >
                                <CheckCircle2 size={18} className="text-black/70 group-hover:text-black" />
                                Confirmar e Gerar
                            </button>
                        </div>
                        
                        <div className="mt-6 text-center">
                            <p className="text-[10px] text-slate-600 flex items-center justify-center gap-1">
                                <ShieldCheck size={10} />
                                Transação Segura via Orkesst FinOps Ledger
                            </p>
                        </div>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    )
}
