
"use client"

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, RefreshCw, ChevronRight, AlertTriangle, CheckCircle, Info } from 'lucide-react'
import { CopilotIntent } from '@/domains/copilot/intelligence/prompt-registry'

interface CopilotInsightCardProps {
    intent: CopilotIntent;
    context?: any;
    variant?: 'default' | 'success' | 'warning' | 'danger';
    title?: string;
    showRefresh?: boolean;
}

export function CopilotInsightCard({ 
    intent, 
    context, 
    variant = 'default', 
    title = "Análise do Copilot",
    showRefresh = true
}: CopilotInsightCardProps) {
    const [insight, setInsight] = useState<string | null>(null)
    const [loading, setLoading] = useState(true)

    const fetchInsight = async () => {
        setLoading(true);
        try {
            // Mocking API call to Copilot
            // In real integration, we would call an API route that uses CopilotService
            await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate think time

            // Mock responses based on Intent (Connecting to Logic later via API)
            let mockResponse = "";
            switch (intent) {
                case 'COLLABORATOR_FITNESS_CHECK':
                    mockResponse = "Você está **APTO**, com ASO válido até 12/03/2026. Seu cargo envolve exposição a ruído e postura prolongada.";
                    break;
                case 'COLLABORATOR_EPI_CHECK':
                    mockResponse = "Você possui 3 EPIs registrados. O EPI 'Luva de Segurança' vence em 18 dias. Recomenda-se nova entrega.";
                    break;
                default:
                    mockResponse = "Análise concluída com sucesso baseada nos dados atuais.";
            }
            setInsight(mockResponse);
        } catch (e) {
            setInsight("Falha ao carregar insight.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchInsight();
    }, [intent]);

    const getIcon = () => {
        if (loading) return <RefreshCw className="animate-spin text-violet-400" size={16} />;
        if (variant === 'success') return <CheckCircle className="text-emerald-400" size={16} />;
        if (variant === 'warning') return <AlertTriangle className="text-amber-400" size={16} />;
        if (variant === 'danger') return <AlertTriangle className="text-red-400" size={16} />;
        return <Sparkles className="text-violet-400" size={16} />;
    };

    const getBorderColor = () => {
        if (variant === 'success') return 'border-emerald-500/20 bg-emerald-500/5';
        if (variant === 'warning') return 'border-amber-500/20 bg-amber-500/5';
        if (variant === 'danger') return 'border-red-500/20 bg-red-500/5';
        return 'border-violet-500/20 bg-violet-500/5';
    };

    return (
        <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`rounded-xl border ${getBorderColor()} p-4 backdrop-blur-md relative overflow-hidden group`}
        >
            <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                    <div className="p-1.5 rounded-lg bg-white/5 shadow-inner">
                        {getIcon()}
                    </div>
                    <span className="text-xs font-bold text-white/90 uppercase tracking-wider">{title}</span>
                </div>
                {showRefresh && !loading && (
                    <button 
                        onClick={fetchInsight}
                        className="text-white/30 hover:text-white transition-colors"
                    >
                        <RefreshCw size={14} />
                    </button>
                )}
            </div>

            <div className="relative">
                {loading ? (
                    <div className="space-y-2 animate-pulse">
                        <div className="h-3 bg-white/10 rounded w-3/4" />
                        <div className="h-3 bg-white/10 rounded w-1/2" />
                    </div>
                ) : (
                    <div className="text-sm text-slate-300 leading-relaxed">
                        {insight}
                    </div>
                )}
            </div>

            {/* Quick Action / Expand */}
            {!loading && (
                <div className="mt-3 pt-3 border-t border-white/5 flex justify-end">
                    <button 
                        onClick={() => {
                            const event = new CustomEvent('TriggerCopilot', { 
                                detail: { 
                                    prompt: `Gostaria de mais detalhes sobre: ${title}`, 
                                    context: { intent, ...context } 
                                } 
                            });
                            window.dispatchEvent(event);
                        }}
                        className="flex items-center gap-1 text-[10px] text-violet-300 hover:text-violet-200 uppercase font-bold tracking-wider transition-colors"
                    >
                        Ver detalhes <ChevronRight size={12} />
                    </button>
                </div>
            )}
        </motion.div>
    )
}
