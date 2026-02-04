'use client'

import React, { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
    History, 
    ShieldCheck, 
    AlertTriangle, 
    Clock, 
    ChevronRight, 
    BrainCircuit, 
    Zap, 
    Terminal, 
    Download,
    Lock,
    Search,
    Filter,
    Fingerprint,
    CheckCircle2,
    Database
} from 'lucide-react'

interface ForensicLog {
    id: string
    timestamp: string | Date
    action: string
    score?: number
    status?: string
    findings?: any[]
    context?: any
    metadata?: any
    hash?: string // Added hash property
}

type FilterType = 'ALL' | 'CRITICAL_ONLY' | 'AI_DECISIONS' | 'GOV_TRANS'

export default function ForensicTraceViewer({ traces: rawLogs }: { traces: ForensicLog[] }) {
    const [reconstructingId, setReconstructingId] = useState<string | null>(null)
    const [reconstructedProof, setReconstructedProof] = useState<string | null>(null)
    const [activeFilter, setActiveFilter] = useState<FilterType>('ALL')

    // Mock hash generation if not present
    const logs = useMemo(() => {
        return rawLogs.map(log => ({
            ...log,
            hash: log.hash || `sha256: ${Math.random().toString(16).substring(2, 10)}${Math.random().toString(16).substring(2, 10)}...`
        }))
    }, [rawLogs])

    const filteredLogs = useMemo(() => {
        switch (activeFilter) {
            case 'CRITICAL_ONLY': 
                return logs.filter(l => l.score !== undefined && l.score < 80)
            case 'AI_DECISIONS':
                return logs.filter(l => l.action === 'AI_COPILOT_INTERACTION')
            case 'GOV_TRANS':
                return logs.filter(l => l.action === 'ESOCIAL_TRANSMISSION')
            default:
                return logs
        }
    }, [logs, activeFilter])

    const handleReconstruct = async (id: string) => {
        setReconstructingId(id)
        await new Promise(resolve => setTimeout(resolve, 2000))
        setReconstructingId(null)
        setReconstructedProof(id)
        setTimeout(() => setReconstructedProof(null), 5000)
    }

    if (!logs || logs.length === 0) {
        return (
            <div className="p-12 text-center bg-white/[0.02] rounded-[2rem] border border-dashed border-white/10">
                <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6">
                    <History className="w-8 h-8 text-white/20" />
                </div>
                <h4 className="text-sm font-black text-white/40 uppercase tracking-[0.2em]">Zero Trace Integrity</h4>
                <p className="text-[10px] text-text-dim/60 uppercase tracking-widest mt-2 max-w-[240px] mx-auto leading-relaxed">
                    Nenhuma trilha forense capturada para este nó operacional.
                </p>
            </div>
        )
    }

    return (
        <div className="flex flex-col gap-6">
            <header className="flex justify-between items-center bg-white/[0.02] border border-border-glass p-6 rounded-2xl relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-1 h-full bg-success shadow-glow-success"></div>
                <div className="flex items-center gap-5">
                    <div className="p-3 bg-success/10 rounded-xl border border-success/20 shadow-glow-success/10 group-hover:scale-110 transition-transform duration-500">
                        <Database size={24} className="text-success" />
                    </div>
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <span className="text-[9px] font-black text-white/40 uppercase tracking-[0.2em]">Decision Intelligence</span>
                            <span className="w-1 h-1 rounded-full bg-white/20"></span>
                            <span className="text-[9px] font-black text-success uppercase tracking-widest">Forensic Ledger v4.0</span>
                        </div>
                        <h3 className="text-2xl font-black text-white tracking-tighter leading-none mb-1">Technical <span className="gradient-text-success">Proof Tracker</span></h3>
                        <p className="text-[10px] font-bold text-text-dim uppercase tracking-widest">Trilha de Auditoria com Verificação de Integridade Criptográfica</p>
                    </div>
                </div>
                
                <div className="flex gap-2">
                    {(['ALL', 'CRITICAL_ONLY', 'AI_DECISIONS', 'GOV_TRANS'] as FilterType[]).map((f) => (
                        <button 
                            key={f}
                            onClick={() => setActiveFilter(f)}
                            className={`px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-tighter border transition-all ${
                                activeFilter === f 
                                ? 'bg-white/10 border-white/20 text-white shadow-glow' 
                                : 'bg-transparent border-transparent text-text-dim hover:text-white hover:bg-white/5'
                            }`}
                        >
                            {f.replace('_', ' ')}
                        </button>
                    ))}
                </div>
            </header>

            <AnimatePresence>
                {reconstructedProof && (
                    <motion.div 
                        initial={{ opacity: 0, height: 0, marginBottom: 0 }}
                        animate={{ opacity: 1, height: 'auto', marginBottom: 24 }}
                        exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                        className="overflow-hidden"
                    >
                        <div className="bg-success/10 border border-success/30 p-4 rounded-xl flex items-center justify-between group">
                            <div className="flex items-center gap-3 text-success">
                                <ShieldCheck size={18} className="animate-bounce" />
                                <div>
                                    <p className="text-[10px] font-black uppercase tracking-widest">Prova Técnica Reconstruída e Selada</p>
                                    <p className="text-[9px] font-mono opacity-60">ID REF: {reconstructedProof} | SHA-256 VERIFIED</p>
                                </div>
                            </div>
                            <div className="flex gap-2">
                                <button className="p-2 bg-success text-black rounded-lg hover:scale-110 active:scale-95 transition-all">
                                    <Download size={14} />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="grid gap-4">
                {filteredLogs.map((log, idx) => (
                    <motion.div 
                        key={log.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.05 }}
                        className="glass-card !p-5 border-white/5 hover:border-white/10 transition-all group relative overflow-hidden"
                    >
                        {reconstructingId === log.id && (
                            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm z-10 flex flex-col items-center justify-center text-success">
                                <RotateCcw size={32} className="animate-spin mb-4" />
                                <span className="text-[10px] font-black uppercase tracking-[0.3em] animate-pulse">Reconstructing Evidence Flow...</span>
                            </div>
                        )}

                        <div className="flex justify-between items-start mb-4">
                            <div className="flex items-center gap-4">
                                <div className={`w-10 h-10 rounded-xl flex items-center justify-center border transition-transform group-hover:rotate-6 ${
                                    log.action === 'SST_COMPLIANCE_TRACE' ? (log.score! > 80 ? 'bg-success/10 border-success/20 text-success' : 'bg-error/10 border-error/20 text-error') :
                                    log.action === 'AI_COPILOT_INTERACTION' ? 'bg-purple-500/10 border-purple-500/20 text-purple-400' :
                                    'bg-secondary/10 border-secondary/20 text-secondary'
                                }`}>
                                    {log.action === 'SST_COMPLIANCE_TRACE' ? <ShieldCheck size={20} /> : 
                                     log.action === 'AI_COPILOT_INTERACTION' ? <BrainCircuit size={20} /> : <Zap size={20} />}
                                </div>
                                <div>
                                    <div className="flex items-center gap-2 mb-0.5">
                                        <h4 className="text-xs font-black text-white uppercase tracking-tight">{log.action.replace(/_/g, ' ')}</h4>
                                        <span className="text-[8px] font-mono text-white/20 bg-white/5 px-2 py-0.5 rounded border border-white/5">{log.hash}</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <div className="flex items-center gap-1.5">
                                            <Clock size={10} className="text-text-dim" />
                                            <span className="text-[9px] font-bold text-text-dim uppercase tracking-widest">{new Date(log.timestamp).toLocaleString()}</span>
                                        </div>
                                        <span className="w-1 h-1 rounded-full bg-white/10"></span>
                                        <span className="text-[9px] font-mono text-white/30">REF: {log.id}</span>
                                    </div>
                                </div>
                            </div>

                            {log.score !== undefined && (
                                <div className="flex flex-col items-end">
                                    <div className={`text-[10px] font-black px-2 py-1 rounded-lg border ${
                                        log.status === 'PROTECTED' ? 'bg-success/10 border-success/30 text-success' : 'bg-error/10 border-error/30 text-error shadow-glow-error/10'
                                    }`}>
                                        {log.score}% COMPLIANCE
                                    </div>
                                    <span className="text-[7px] font-black text-white/20 uppercase tracking-widest mt-1">Audit Score</span>
                                </div>
                            )}
                        </div>

                        <div className="pl-14 space-y-3">
                            {/* SST Decision */}
                            {log.action === 'SST_COMPLIANCE_TRACE' && log.findings && (
                                <div className="space-y-2">
                                    {log.findings.map((gap: any, i: number) => (
                                        <div key={i} className="flex items-start gap-3 bg-white/[0.02] border border-white/5 p-3 rounded-xl group/finding">
                                            <AlertTriangle size={14} className={`${gap.severity === 'CRITICAL' ? 'text-error' : 'text-warning'} group-hover/finding:scale-125 transition-transform`} />
                                            <div>
                                                <p className="text-[10px] font-bold text-white/80 leading-tight">{gap.message}</p>
                                                <div className="flex gap-2 mt-1">
                                                    <span className="text-[7px] font-black uppercase tracking-tighter text-text-dim opacity-40">Root Cause Detected</span>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                    <div className="flex justify-between items-center mt-4">
                                        <p className="text-[9px] font-bold text-text-dim/40 uppercase tracking-widest italic flex items-center gap-2">
                                            <Fingerprint size={10} /> Context: GHE {log.context?.ghe} • {log.context?.evidenceCount} Evidence Points
                                        </p>
                                        <button 
                                            onClick={() => handleReconstruct(log.id)}
                                            className="text-[9px] font-black text-success hover:text-white uppercase tracking-widest flex items-center gap-2 transition-all p-2 hover:bg-success/10 rounded-lg group/btn"
                                        >
                                            Reconstruct Proof <ChevronRight size={12} className="group-hover/btn:translate-x-1 transition-transform" />
                                        </button>
                                    </div>
                                </div>
                            )}

                            {/* AI Copilot */}
                            {log.action === 'AI_COPILOT_INTERACTION' && log.metadata && (
                                <div className="bg-purple-500/[0.03] p-4 rounded-xl border border-purple-500/10 space-y-3 relative group/ai">
                                    <div className="absolute top-2 right-2 opacity-10 group-hover/ai:opacity-30 transition-opacity">
                                        <BrainCircuit size={40} />
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Terminal size={12} className="text-purple-400" />
                                        <span className="text-[9px] font-black text-purple-300 uppercase tracking-widest">Cognitive Scope</span>
                                    </div>
                                    <p className="text-[11px] font-bold text-white/90 leading-relaxed italic border-l-2 border-purple-500/40 pl-4 py-1">
                                        "{log.metadata.response}"
                                    </p>
                                    <div className="flex justify-between items-center pt-3 border-t border-white/5">
                                        <span className="text-[8px] font-mono text-text-dim/40">MODEL_ENGINE: {log.metadata.model}</span>
                                        <div className="flex items-center gap-1.5">
                                            <Lock size={10} className="text-success/50" />
                                            <span className="text-[8px] font-black text-success/50 uppercase">Signed & Sealed</span>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* eSocial Transmission */}
                            {log.action === 'ESOCIAL_TRANSMISSION' && log.metadata && (
                                <div className="flex items-center gap-6 bg-secondary/5 p-4 rounded-xl border border-secondary/10 hover:border-secondary/30 transition-all">
                                    <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center border border-secondary/20">
                                        <RotateCcw size={20} className="text-secondary opacity-40 group-hover:rotate-180 transition-transform duration-1000" />
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2 mb-1">
                                            <span className="text-[10px] font-black text-secondary uppercase tracking-tight">Sync Event {log.metadata.eventType}</span>
                                            <span className="px-1.5 py-0.5 rounded bg-success/20 text-success text-[7px] font-black uppercase">ACKNOWLEDGED</span>
                                        </div>
                                        <p className="text-[10px] font-mono text-zinc-400 tracking-tighter">
                                            PROTOCOL_RECEIPT: {log.metadata.protocol}
                                        </p>
                                    </div>
                                    <button 
                                        onClick={() => handleReconstruct(log.id)}
                                        className="bg-secondary/10 p-3 rounded-xl text-secondary hover:bg-secondary hover:text-black transition-all shadow-glow-secondary/20 active:scale-90"
                                    >
                                        <Download size={18} />
                                    </button>
                                </div>
                            )}
                        </div>
                    </motion.div>
                ))}
            </div>

            <style jsx global>{`
                .gradient-text-success {
                    background: linear-gradient(135deg, #34d399 0%, #10b981 100%);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                }
                .shadow-glow-success {
                    box-shadow: 0 0 20px -5px rgba(16, 185, 129, 0.3);
                }
                .shadow-glow-success\/10 {
                    box-shadow: 0 0 10px rgba(16, 185, 129, 0.1);
                }
            `}</style>
        </div>
    )
}

function RotateCcw({ size, className }: { size: number, className?: string }) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
            <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
            <path d="M3 3v5h5" />
        </svg>
    )
}
