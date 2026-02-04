'use client'

import { motion } from 'framer-motion'
import { 
    Zap, 
    ShieldCheck, 
    Clock, 
    History, 
    CheckCircle2, 
    AlertCircle, 
    RotateCcw,
    FileText,
    ArrowUpRight,
    Search
} from 'lucide-react'

interface EsocialTrace {
    timestamp: string
    action: string
    metadata: {
        eventType: string
        protocol: string
    }
}

interface EsocialControlPanelProps {
    traces: EsocialTrace[]
}

export function EsocialControlPanel({ traces }: EsocialControlPanelProps) {
    const events = [
        { code: 'S-2210', name: 'CAT (Comunicação de Acidente)', status: 'NENHUM PENDENTE', color: 'text-text-dim' },
        { code: 'S-2220', name: 'ASO (Atestado de Saúde)', status: 'SINCRONIZADO', color: 'text-success' },
        { code: 'S-2240', name: 'RISCOS (Condições Ambientais)', status: 'SINCRONIZADO', color: 'text-success' },
    ]

    const esocialTraces = traces.filter(t => t.action === 'ESOCIAL_TRANSMISSION')

    return (
        <div className="flex flex-col gap-6">
            <header className="flex justify-between items-center bg-white/[0.02] border border-border-glass p-6 rounded-2xl relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-1 h-full bg-secondary shadow-glow-secondary"></div>
                <div className="flex items-center gap-5">
                    <div className="p-3 bg-secondary/10 rounded-xl border border-secondary/20 shadow-glow-secondary/10 group-hover:scale-110 transition-transform duration-500">
                        <Zap size={24} className="text-secondary" />
                    </div>
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <span className="text-[9px] font-black text-white/40 uppercase tracking-[0.2em]">Sincronização Governamental</span>
                            <span className="w-1 h-1 rounded-full bg-white/20"></span>
                            <span className="text-[9px] font-black text-secondary uppercase tracking-widest">eSocial Gateway</span>
                        </div>
                        <h3 className="text-2xl font-black text-white tracking-tighter leading-none mb-1">Live <span className="gradient-text-secondary">Sync Monitor</span></h3>
                        <p className="text-[10px] font-bold text-text-dim uppercase tracking-widest">Monitoramento em tempo real de eventos SST</p>
                    </div>
                </div>
                
                <div className="flex gap-4">
                    <button className="flex items-center gap-2 bg-white/[0.03] hover:bg-white/5 border border-white/10 px-4 py-2 rounded-xl transition-all group/btn">
                        <RotateCcw size={14} className="text-secondary group-hover/btn:rotate-180 transition-transform duration-700" />
                        <span className="text-[10px] font-black uppercase tracking-widest">Forçar Re-Sync</span>
                    </button>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                {events.map((event) => (
                    <div key={event.code} className="glass-card !p-6 border-white/5 hover:border-white/10 transition-all relative overflow-hidden group">
                        <div className="absolute -right-4 -bottom-4 opacity-[0.03] group-hover:opacity-[0.06] group-hover:scale-125 transition-all duration-700">
                            <Zap size={80} />
                        </div>
                        
                        <div className="flex justify-between items-start mb-4">
                            <div className="text-[10px] font-black text-white/20 uppercase tracking-[0.2em]">{event.code}</div>
                            <div className={`flex items-center gap-1.5 p-1 px-2 rounded-md bg-white/5 border border-white/10`}>
                                <div className={`w-1 h-1 rounded-full ${event.status === 'SINCRONIZADO' ? 'bg-success shadow-glow-success' : 'bg-white/20'}`}></div>
                                <span className={`text-[8px] font-black uppercase tracking-tighter ${event.color}`}>{event.status}</span>
                            </div>
                        </div>
                        
                        <h4 className="text-sm font-black text-white mb-1 tracking-tight">{event.name}</h4>
                        <p className="text-[9px] font-bold text-text-dim opacity-60 uppercase tracking-widest">Conformidade NR-01 / NR-07</p>
                        
                        <div className="mt-6 pt-4 border-t border-white/5 flex justify-between items-center text-[9px] font-bold">
                            <span className="text-text-dim/40 uppercase tracking-tighter">Última Transmissão</span>
                            <span className="text-white/60">Há 2 dias</span>
                        </div>
                    </div>
                ))}
            </div>

            <div className="glass-card !bg-black/20 !p-8 border-white/5">
                <div className="flex justify-between items-center mb-6">
                    <div className="flex items-center gap-3">
                        <History size={18} className="text-secondary" />
                        <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-white">Histórico de Protocolos (Prova Técnica)</h4>
                    </div>
                    <div className="text-[8px] font-mono text-white/20 uppercase">Audit Trail v2.4</div>
                </div>

                <div className="space-y-3">
                    {esocialTraces.length > 0 ? (
                        esocialTraces.map((trace, idx) => (
                            <motion.div 
                                key={idx}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                className="bg-white/[0.02] border border-white/5 p-4 rounded-xl flex items-center justify-between group hover:bg-white/[0.04] transition-all"
                            >
                                <div className="flex items-center gap-5">
                                    <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center border border-secondary/20">
                                        <FileText size={18} className="text-secondary" />
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-2 mb-0.5">
                                            <span className="text-[10px] font-black text-secondary uppercase">Evento {trace.metadata.eventType}</span>
                                            <span className="w-full h-px bg-white/5 min-w-[20px]"></span>
                                            <span className="text-[9px] font-mono text-white/40 tracking-tighter">{trace.metadata.protocol}</span>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <span className="text-[8px] font-bold text-text-dim uppercase tracking-widest">Status: Sincronizado</span>
                                            <span className="text-[8px] text-white/20 italic">{new Date(trace.timestamp).toLocaleString()}</span>
                                        </div>
                                    </div>
                                </div>
                                <button className="p-2 bg-white/5 border border-white/5 rounded-lg opacity-0 group-hover:opacity-100 transition-all hover:bg-secondary/20 hover:text-secondary group/btn">
                                    <Search size={14} className="group-hover/btn:scale-110 transition-transform" />
                                </button>
                            </motion.div>
                        ))
                    ) : (
                        <div className="flex flex-col items-center justify-center p-12 bg-white/[0.01] border border-dashed border-white/5 rounded-2xl text-center">
                            <Clock size={32} className="text-white/10 mb-4" />
                            <p className="text-[10px] font-bold text-text-dim uppercase tracking-[0.2em]">Aguardando sincronização de eventos iniciais</p>
                        </div>
                    )}
                </div>
            </div>

            <style jsx global>{`
                .shadow-glow-secondary {
                    box-shadow: 0 0 20px -5px rgba(245, 158, 11, 0.3);
                }
                .shadow-glow-secondary\/10 {
                    box-shadow: 0 0 10px rgba(245, 158, 11, 0.1);
                }
                .gradient-text-secondary {
                    background: linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                }
            `}</style>
        </div>
    )
}
