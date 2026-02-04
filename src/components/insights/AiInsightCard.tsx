'use client'

import { ShieldCheck, Zap, BookOpen, Activity, ChevronRight } from 'lucide-react'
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

interface AiInsightCardProps {
    insight: Insight
    isSelected: boolean
    onClick: () => void
}

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
}

export function AiInsightCard({ insight, isSelected, onClick }: AiInsightCardProps) {
    return (
        <motion.div 
            variants={itemVariants}
            onClick={onClick}
            className={`glass-card !p-8 group cursor-pointer border-border-glass transition-all hover:bg-white/[0.04] ${isSelected ? 'border-primary/40 bg-primary/5 ring-1 ring-primary/20' : ''}`}
        >
            <div className="flex flex-col lg:flex-row gap-8">
                <div className="flex-1">
                    <header className="flex items-center gap-3 mb-6">
                        <div className={`p-2 rounded-lg border ${insight.category === 'regulatory' ? 'bg-error/10 border-error/20 text-error' : 'bg-primary/10 border-primary/20 text-primary'}`}>
                            {insight.category === 'regulatory' ? <ShieldCheck size={16} /> : <Zap size={16} />}
                        </div>
                        <h3 className="text-lg font-black text-white tracking-tight leading-none !m-0 uppercase">{insight.title}</h3>
                        <span className="ml-auto text-[9px] font-mono font-bold text-text-dim opacity-40">{insight.timestamp}</span>
                    </header>

                    <p className="text-[13px] text-text-muted font-medium leading-relaxed mb-6 group-hover:text-white transition-colors">
                        {insight.content}
                    </p>

                    <footer className="flex flex-wrap items-center gap-6 pt-6 border-t border-border-glass/30">
                        <div className="flex items-center gap-2">
                            <BookOpen size={14} className="text-text-dim" />
                            <span className="text-[10px] font-black text-text-dim uppercase tracking-widest">{insight.source.docName}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Activity size={14} className="text-secondary" />
                            <span className="text-[10px] font-black text-secondary tracking-widest uppercase">Tokens: {insight.consumption.tokens}</span>
                        </div>
                        <div className="ml-auto opacity-0 group-hover:opacity-100 transition-all flex items-center gap-2 text-primary font-black uppercase text-[10px] tracking-widest">
                            Ver Evidência <ChevronRight size={14} />
                        </div>
                    </footer>
                </div>
            </div>
        </motion.div>
    )
}
