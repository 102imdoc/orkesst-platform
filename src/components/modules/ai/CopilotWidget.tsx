"use client"

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Sparkles, MessageSquare, ChevronDown, X, Send, ShieldCheck } from 'lucide-react'
import { ActionConfirmationModal } from './ActionConfirmationModal'
import { useSession } from '@/contexts/SessionContext'
import { BRAND } from '@/config/brand'
import { CopilotPhrases } from '@/domains/copilot/phrases'

export function CopilotWidget() {
    const { user } = useSession()
    const isPilotMode = user?.pilotMode
    const [isOpen, setIsOpen] = useState(false)
    // ... rest of state ...
    const [messages, setMessages] = useState<any[]>([])
    const [inputValue, setInputValue] = useState("")
    const [isLoading, setIsLoading] = useState(false)

    // [Phase 50] Action Handling
    const [pendingAction, setPendingAction] = useState<any>(null);
    const [isActionProcessing, setIsActionProcessing] = useState(false);

    // Mock initial state
    const suggestions = [
        "Explique minha última fatura",
        "Há riscos operacionais ativos?",
        "Qual o impacto de aumentar 10% do quadro?"
    ];

    // [Phase 47] Listen for triggers from external components
    useEffect(() => {
        const handleTrigger = (e: any) => {
            if (e.detail) {
                setIsOpen(true);
                const { prompt, context } = e.detail;
                setMessages(prev => [
                    ...prev,
                    { role: 'user', content: prompt }
                ]);
                handleSend(prompt); // Auto-send
            }
        };

        window.addEventListener('TriggerCopilot', handleTrigger);
        return () => window.removeEventListener('TriggerCopilot', handleTrigger);
    }, []);

    const handleSend = async (text: string) => {
        if (!text.trim()) return;

        const newMessage = { role: 'user', content: text };
        setMessages([...messages, newMessage]);
        setInputValue("");
        setIsLoading(true);

        try {
            // Simulated delay for "Thinking"
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            // [Phase 51] Enhanced Mock Response for Pilot Mode
            const content = isPilotMode 
                ? `${CopilotPhrases.intro}\n\nIdentifiquei que o funcionário está em um ambiente com ruído acima de 85dB. \n\nBaseado na NR-15 e NR-7, recomendo a emissão de uma Ordem de Serviço com foco em proteção auricular e o agendamento de uma audiometria tonal.`
                : `Estamos processando a integração com a API Real do ${BRAND.name} Copilot (Phase 45). No momento, estou operando em modo de simulação de interface.`;

            const suggestedActions = isPilotMode ? [
                {
                    type: 'EMIT_OS',
                    label: 'Emitir OS de Proteção',
                    description: 'Gera ordem de serviço normativa.',
                    payload: { type: 'protective' },
                    requiresConfirmation: true,
                    normativeBasis: 'NR-15 - Atividades e Operações Insalubres'
                }
            ] : [];

            setMessages(prev => [...prev, { 
                role: 'assistant', 
                content,
                suggestedActions
            }]);
        } finally {
            setIsLoading(false);
        }
    };

    const executeAction = async (action: any, justification?: string) => {
        setIsActionProcessing(true);

        try {
            // [Phase 50] Call Real API
            const res = await fetch('/api/copilot/actions', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    actionType: action.type,
                    payload: action.payload,
                    justification, // [Phase 51] Pass justification
                    context: {
                        userId: user?.id, 
                        empresaClienteId: 'pilot-tenant-v1' // Pilot Context
                    }
                })
            });

            const data = await res.json();

            if (data.success) {
                setMessages(prev => [...prev, {
                    role: 'assistant',
                    content: `✅ ${CopilotPhrases.success}\n\nAção: ${action.label}.${justification ? '\nJustificativa registrada: ' + justification : ''}`
                }]);
            } else {
                setMessages(prev => [...prev, {
                    role: 'assistant',
                    content: `❌ Falha ao executar ação: ${data.error}`
                }]);
            }
        } catch (e) {
            setMessages(prev => [...prev, {
                role: 'assistant',
                content: `❌ Erro de conexão ao executar ação.`
            }]);
        } finally {
            setIsActionProcessing(false);
            setPendingAction(null);
        }
    };

    const handleConfirmAction = (justification?: string) => {
        if (pendingAction) {
            executeAction(pendingAction, justification);
        }
    };

    return (
        <>
        <ActionConfirmationModal 
            isOpen={!!pendingAction}
            onClose={() => setPendingAction(null)}
            onConfirm={handleConfirmAction}
            action={pendingAction}
            isProcessing={isActionProcessing}
            isPilotMode={isPilotMode}
        />
            {/* FAB Trigger */}
            <motion.button
                onClick={() => setIsOpen(prev => !prev)}
                className="fixed bottom-6 right-6 z-50 p-4 rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 shadow-glow-primary text-white hover:scale-105 transition-transform"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
            >
                {isOpen ? <ChevronDown size={24} /> : <Sparkles size={24} />}
            </motion.button>

            {/* Chat Panel */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        className="fixed bottom-24 right-6 z-50 w-full max-w-sm h-[500px] bg-slate-900/90 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl flex flex-col overflow-hidden"
                    >
                        {/* Header */}
                        <div className="p-4 border-b border-white/5 flex justify-between items-center bg-white/5">
                            <div className="flex items-center gap-2">
                                <Sparkles size={16} className="text-violet-400" />
                                <span className="font-bold text-white text-sm">{BRAND.name} Copilot</span>
                                {isPilotMode ? (
                                    <span className="flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-emerald-500/20 text-emerald-400 text-[10px] font-black uppercase border border-emerald-500/30">
                                        <ShieldCheck size={10} />
                                        Modo Assistido
                                    </span>
                                ) : (
                                    <span className="px-1.5 py-0.5 rounded-md bg-violet-500/20 text-violet-300 text-[10px] font-black uppercase">Beta</span>
                                )}
                            </div>
                            <button onClick={() => setIsOpen(false)} className="text-white/50 hover:text-white transition-colors">
                                <X size={16} />
                            </button>
                        </div>

                        {/* Messages Area */}
                        <div className="flex-1 overflow-y-auto p-4 space-y-4">
                            {messages.length === 0 && (
                                <div className="text-center mt-10 opacity-60">
                                    <Sparkles size={48} className="mx-auto text-violet-500/50 mb-4" />
                                    <p className="text-sm font-bold text-white mb-6">Como posso ajudar hoje?</p>
                                    <div className="flex flex-col gap-2">
                                        {suggestions.map((s, i) => (
                                            <button 
                                                key={i}
                                                onClick={() => handleSend(s)}
                                                className="p-3 text-xs text-left bg-white/5 hover:bg-white/10 rounded-xl border border-white/5 transition-colors"
                                            >
                                                {s}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {messages.map((msg, idx) => (
                                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                    <div className={`max-w-[85%] p-3 rounded-2xl text-sm ${
                                        msg.role === 'user' 
                                        ? 'bg-violet-600 text-white rounded-br-none' 
                                        : 'bg-white/10 text-slate-200 rounded-bl-none'
                                    }`}>
                                        <div className="whitespace-pre-wrap">{msg.content}</div>

                                        {/* [Phase 49] Action Buttons */}
                                        {msg.suggestedActions && msg.suggestedActions.length > 0 && (
                                            <div className="mt-3 flex flex-col gap-2">
                                                {msg.suggestedActions.map((action: any, i: number) => (
                                                    <button
                                                        key={i}
                                                        onClick={() => {
                                                            if (action.requiresConfirmation) {
                                                                setPendingAction(action);
                                                            } else {
                                                                executeAction(action);
                                                            }
                                                        }}
                                                        className="flex items-center gap-2 p-2 bg-violet-500/20 hover:bg-violet-500/30 border border-violet-500/30 rounded-lg transition-colors text-xs text-violet-200"
                                                    >
                                                        <Sparkles size={12} />
                                                        <span className="font-bold">{action.label}</span>
                                                        <span className="opacity-70 text-[10px]">{action.description}</span>
                                                    </button>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ))}

                            {isLoading && (
                                <div className="flex justify-start">
                                    <div className="bg-white/5 px-4 py-2 rounded-2xl rounded-bl-none flex gap-1">
                                        <div className="w-1.5 h-1.5 bg-violet-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                                        <div className="w-1.5 h-1.5 bg-violet-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                                        <div className="w-1.5 h-1.5 bg-violet-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Input Area */}
                        <div className="p-4 border-t border-white/5 bg-black/20">
                            <form 
                                onSubmit={(e) => {
                                    e.preventDefault();
                                    handleSend(inputValue);
                                }}
                                className="flex gap-2"
                            >
                                <input 
                                    type="text" 
                                    value={inputValue}
                                    onChange={(e) => setInputValue(e.target.value)}
                                    placeholder="Faça uma pergunta..."
                                    className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm text-white focus:outline-none focus:border-violet-500/50 focus:bg-white/10 transition-all placeholder:text-white/20"
                                />
                                <button 
                                    type="submit"
                                    disabled={!inputValue.trim() || isLoading}
                                    className="p-2 bg-violet-600 rounded-xl text-white disabled:opacity-50 hover:bg-violet-500 transition-colors"
                                >
                                    <Send size={18} />
                                </button>
                            </form>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    )
}
