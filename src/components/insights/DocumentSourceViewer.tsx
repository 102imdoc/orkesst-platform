'use client'

import { Terminal, X, FileText, ExternalLink, Fingerprint, ChevronRight, Cpu } from 'lucide-react'
import { motion } from 'framer-motion'

interface Insight {
    id: string
    title: string
    content: string
    source: {
        docName: string
        section: string
        page: number
        hash: string
    }
    consumption: {
        tokens: number
        impact: string
    }
    category: 'regulatory' | 'operational' | 'safety'
    timestamp: string
}

interface DocumentSourceViewerProps {
    insight: Insight
    onClose: () => void
}

export function DocumentSourceViewer({ insight, onClose }: DocumentSourceViewerProps) {
    return (
        <motion.aside 
            initial={{ opacity: 0, x: 50, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 50, scale: 0.95 }}
            className="flex flex-col gap-8 sticky top-8 h-fit"
        >
            <div className="glass-card !bg-primary-glow/5 border-primary/30 relative overflow-hidden group">
                {/* Header */}
                <header className="p-8 border-b border-border-glass/40 flex justify-between items-center bg-white/[0.01]">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-primary/10 rounded-lg">
                            <Terminal size={16} className="text-primary" />
                        </div>
                        <h4 className="text-[11px] font-black text-white uppercase tracking-[0.2em] !m-0">Forensic Context</h4>
                    </div>
                    <button 
                        onClick={onClose}
                        className="p-2 hover:bg-white/5 rounded-lg transition-all"
                    >
                        <X size={16} className="text-text-dim hover:text-white" />
                    </button>
                </header>

                {/* Content */}
                <div className="p-8 space-y-8 relative z-10">
                    <div className="space-y-4">
                        <span className="label-caps !text-[9px] block">Documento de Origem</span>
                        <div className="p-5 bg-white/[0.02] border border-border-glass rounded-2xl flex items-center gap-4">
                            <FileText size={24} className="text-primary" />
                            <div className="flex flex-col">
                                <span className="text-xs font-black text-white tracking-tight uppercase">{insight.source.docName}</span>
                                <span className="text-[9px] font-mono font-bold text-text-dim mt-1">Seção: {insight.source.section}</span>
                            </div>
                            <button className="ml-auto p-2 hover:bg-white/10 rounded-lg transition-all">
                                <ExternalLink size={14} className="text-text-dim" />
                            </button>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div className="flex justify-between items-center">
                            <span className="label-caps !text-[9px]">Trecho de Extração (Pág. {insight.source.page})</span>
                            <span className="text-[10px] font-black text-white px-2 py-0.5 bg-success/10 text-success border border-success/20 rounded">VALIDADO</span>
                        </div>
                        <div className="p-6 bg-abs-black/50 border border-border-glass rounded-2xl font-mono text-[11px] text-text-muted leading-relaxed relative italic">
                            <div className="absolute top-0 left-0 w-1 h-full bg-primary/40"></div>
                            "...devido às operações de desbaste e torneamento, os níveis de pressão sonora ultrapassam a marca de 87dB(A) no posto de trabalho P3. O uso de abafadores tipo concha é compulsório conforme diretrizes da NR-15 Anexo 1..."
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="p-4 bg-white/[0.02] border border-border-glass rounded-2xl">
                            <span className="label-caps !text-[8px] block mb-2">Fingerprint Hash</span>
                            <span className="text-[9px] font-mono font-bold text-text-dim flex items-center gap-2">
                                <Fingerprint size={10} /> {insight.source.hash}
                            </span>
                        </div>
                        <div className="p-4 bg-secondary/5 border border-secondary/20 rounded-2xl">
                            <span className="label-caps !text-[8px] block mb-2 text-secondary">Custo da Consulta</span>
                            <span className="text-sm font-black text-white tracking-tighter">{insight.consumption.impact}</span>
                        </div>
                    </div>
                </div>

                <footer className="p-8 pt-0 relative z-10">
                    <button className="w-full btn-base bg-primary text-black font-black uppercase tracking-widest text-[10px] px-8 py-5 rounded-2xl shadow-glow-primary hover:scale-[1.02] transition-all">
                        Download Prova PDF <ChevronRight size={16} />
                    </button>
                </footer>
            </div>

            {/* Optimization Tip */}
            <div className="glass-card !bg-bg-card/40 !border-border-glass/40 !p-8">
                <h4 className="label-caps !text-[10px] mb-6 flex items-center gap-2">
                    <Cpu size={14} className="text-secondary" /> AI Efficiency
                </h4>
                <p className="text-[11px] text-text-dim leading-relaxed font-medium">
                    Esta consulta utilizou <span className="text-white">Chunking Semântico V2</span>. 
                    A recuperação de contexto foi filtrada para minimizar o custo em <span className="text-success">22%</span> em comparação ao modelo padrão.
                </p>
            </div>
        </motion.aside>
    )
}
