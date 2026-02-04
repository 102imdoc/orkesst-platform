
"use client"

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, AlertTriangle, Check, X, BookOpen, Quote } from 'lucide-react'

interface ActionConfirmationModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: (justification?: string) => void;
    action: {
        type: string;
        label: string;
        description: string;
        payload: any;
        requiresConfirmation?: boolean;
        normativeBasis?: string;
    } | null;
    isProcessing: boolean;
    isPilotMode?: boolean;
}

export function ActionConfirmationModal({ isOpen, onClose, onConfirm, action, isProcessing, isPilotMode }: ActionConfirmationModalProps) {
    const [justification, setJustification] = useState("")

    useEffect(() => {
        if (isOpen) setJustification("");
    }, [isOpen]);

    if (!isOpen || !action) return null;

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
                {/* Backdrop */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                    onClick={onClose}
                />

                {/* Modal */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 20 }}
                    className="relative w-full max-w-md bg-slate-900 border border-white/10 rounded-2xl shadow-2xl overflow-hidden"
                >
                    {/* Header */}
                    <div className="p-6 border-b border-white/5 bg-gradient-to-r from-violet-500/10 to-indigo-500/10">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="p-2 rounded-lg bg-violet-500/20 text-violet-300">
                                <Sparkles size={20} />
                            </div>
                            <h3 className="text-lg font-bold text-white">Confirmação de Ação</h3>
                        </div>
                        <p className="text-slate-400 text-sm">O Copilot está prestes a executar uma operação em seu nome.</p>
                    </div>

                    {/* Content */}
                    <div className="p-6 space-y-4">
                        <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-2">
                            <div className="text-xs font-bold text-violet-400 uppercase tracking-wider">Ação Solicitada</div>
                            <div className="text-base font-medium text-white">{action.label}</div>
                            <div className="text-sm text-slate-400">{action.description}</div>
                        </div>

                        {action.normativeBasis && (
                            <div className="p-4 border border-violet-500/20 bg-violet-500/5 rounded-xl space-y-2">
                                <div className="flex items-center gap-2 text-xs font-bold text-violet-300 uppercase tracking-wider">
                                    <BookOpen size={12} />
                                    Fundamentação Normativa
                                </div>
                                <div className="text-sm text-slate-200 italic leading-relaxed">
                                    "{action.normativeBasis}"
                                </div>
                            </div>
                        )}

                        {isPilotMode && (
                            <div className="space-y-2">
                                <label className="flex items-center gap-2 text-xs font-bold text-emerald-400 uppercase tracking-wider">
                                    <Quote size={12} />
                                    Justificativa Operacional (Obrigatório no Piloto)
                                </label>
                                <textarea
                                    className="w-full h-24 bg-black/40 border border-white/10 rounded-xl p-3 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-emerald-500/50 transition-all resize-none"
                                    placeholder="Explique brevemente o motivo desta ação..."
                                    value={justification}
                                    onChange={(e) => setJustification(e.target.value)}
                                />
                            </div>
                        )}

                        <div className="flex gap-3 text-xs text-amber-300 bg-amber-500/10 p-3 rounded-lg border border-amber-500/20">
                            <AlertTriangle size={14} className="shrink-0 mt-0.5" />
                            <span>Essa ação gera um registro de auditoria e pode ter impacto financeiro/legal.</span>
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="p-4 bg-black/20 border-t border-white/5 flex justify-end gap-3">
                        <button
                            onClick={onClose}
                            disabled={isProcessing}
                            className="px-4 py-2 rounded-lg text-sm font-medium text-slate-300 hover:text-white hover:bg-white/5 transition-colors disabled:opacity-50"
                        >
                            Cancelar
                        </button>
                        <button
                            onClick={() => onConfirm(justification)}
                            disabled={isProcessing || (isPilotMode && !justification.trim())}
                            className="px-4 py-2 rounded-lg text-sm font-medium bg-violet-600 text-white hover:bg-violet-500 transition-colors disabled:opacity-50 flex items-center gap-2"
                        >
                            {isProcessing ? (
                                <>
                                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                    Processando...
                                </>
                            ) : (
                                <>
                                    Confirmar
                                    <Check size={16} />
                                </>
                            )}
                        </button>
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
}
