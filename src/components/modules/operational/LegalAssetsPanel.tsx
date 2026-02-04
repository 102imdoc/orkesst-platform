'use client'

import { motion } from 'framer-motion'
import { 
    FileText, 
    Download, 
    FileSearch, 
    BrainCircuit, 
    ShieldCheck, 
    CheckCircle2, 
    Clock, 
    History,
    ChevronRight,
    Search,
    Filter
} from 'lucide-react'

interface LegalAsset {
    docType: string
    version: string
    status: string
    updatedAt: string
}

interface LegalAssetsPanelProps {
    assets: LegalAsset[]
}

export function LegalAssetsPanel({ assets }: LegalAssetsPanelProps) {
    // Adicionando um card especial para o PPP
    const pppAsset = {
        docType: 'PPP Real-time (Digital)',
        version: 'v4.2',
        status: 'GENERATE_AI',
        description: 'Perfil Profissiográfico Previdenciário gerado automaticamente via API OP-6.'
    }

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    }

    const itemVariants = {
        hidden: { opacity: 0, y: 15 },
        visible: { opacity: 1, y: 0 }
    }

    return (
        <div className="flex flex-col gap-6">
            <header className="flex justify-between items-center bg-white/[0.02] border border-border-glass p-6 rounded-2xl relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-1 h-full bg-primary shadow-glow-primary"></div>
                <div className="flex items-center gap-5">
                    <div className="p-3 bg-primary/10 rounded-xl border border-primary/20 shadow-glow-primary/10 group-hover:scale-110 transition-transform duration-500">
                        <FileText size={24} className="text-primary" />
                    </div>
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <span className="text-[9px] font-black text-white/40 uppercase tracking-[0.2em]">Gestão de Evidências</span>
                            <span className="w-1 h-1 rounded-full bg-white/20"></span>
                            <span className="text-[9px] font-black text-primary uppercase tracking-widest">Legal Proof Engine</span>
                        </div>
                        <h3 className="text-2xl font-black text-white tracking-tighter leading-none mb-1">Audit <span className="gradient-text-primary">Hub Assets</span></h3>
                        <p className="text-[10px] font-bold text-text-dim uppercase tracking-widest">Repositório de Documentos de Conformidade Técnica</p>
                    </div>
                </div>
                
                <div className="flex gap-2">
                    <div className="relative group/search">
                        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/20" />
                        <input 
                            type="text" 
                            placeholder="Buscar Documento..."
                            className="bg-white/5 border border-white/10 rounded-xl py-2 pl-9 pr-4 text-[10px] font-bold text-white outline-none focus:border-primary/40 focus:bg-white/[0.08] transition-all w-[180px]"
                        />
                    </div>
                    <button className="p-2 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all">
                        <Filter size={14} className="text-white/40" />
                    </button>
                </div>
            </header>

            <motion.div 
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
            >
                {/* PPP Special Card */}
                <motion.div 
                    variants={itemVariants}
                    className="glass-card !bg-primary/[0.03] border-primary/20 hover:border-primary/40 transition-all shadow-glow-primary/5 group relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 p-3 flex items-center gap-1.5">
                        <div className="px-2 py-0.5 rounded bg-primary text-black text-[7px] font-black uppercase tracking-tighter">AI AGENT ACTIVE</div>
                    </div>
                    
                    <div className="flex items-center gap-4 mb-6">
                        <div className="p-3 bg-primary/20 rounded-xl border border-primary/30 group-hover:rotate-12 transition-transform duration-500">
                            <BrainCircuit size={24} className="text-primary" />
                        </div>
                        <div>
                            <h4 className="text-sm font-black text-white tracking-tight leading-none mb-1">PPP Real-time</h4>
                            <span className="text-[9px] font-mono text-primary">{pppAsset.version} | Digital Sync</span>
                        </div>
                    </div>

                    <p className="text-[10px] font-medium text-text-dim/80 mb-6 leading-relaxed">
                        Gerado automaticamente consolidando riscos, EPIs e exames médicos em tempo real para fins previdenciários.
                    </p>

                    <div className="flex gap-2">
                        <button className="flex-1 bg-primary text-black py-2 rounded-lg text-[9px] font-black uppercase tracking-widest hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2">
                            <Download size={14} /> Download Digital
                        </button>
                    </div>
                </motion.div>

                {/* Legacy Assets */}
                {assets.map((asset, idx) => (
                    <motion.div 
                        key={idx}
                        variants={itemVariants}
                        className="glass-card !bg-white/[0.01] border-white/5 hover:border-white/10 transition-all group"
                    >
                        <div className="flex justify-between items-start mb-6">
                            <div className="p-3 bg-white/5 rounded-xl border border-white/10 group-hover:bg-white/10 transition-all">
                                <FileSearch size={20} className="text-text-dim group-hover:text-white transition-colors" />
                            </div>
                            <div className="text-right">
                                <div className={`text-[8px] font-black px-1.5 py-0.5 rounded uppercase ${asset.status === 'CONCLUIDO' ? 'bg-success/10 text-success' : 'bg-warning/10 text-warning'}`}>
                                    {asset.status}
                                </div>
                                <div className="text-[7px] font-mono text-white/20 mt-1 uppercase tracking-widest">{asset.updatedAt}</div>
                            </div>
                        </div>

                        <h4 className="text-sm font-black text-white tracking-tight mb-1">{asset.docType} Historizado</h4>
                        <span className="text-[9px] font-bold text-text-dim uppercase tracking-widest opacity-40">Versão: v{asset.version || '1.0'}</span>

                        <div className="mt-8 pt-4 border-t border-white/5 flex gap-2">
                            <button className="flex-1 bg-white/[0.03] hover:bg-white/5 border border-white/10 py-2 rounded-lg text-[8px] font-black uppercase tracking-widest transition-all flex items-center justify-center gap-2">
                                <History size={12} className="opacity-40" /> Histórico
                            </button>
                            <button className="p-2 bg-white/[0.03] hover:bg-white/5 border border-white/10 rounded-lg transition-all">
                                <Download size={14} className="text-text-dim" />
                            </button>
                        </div>
                    </motion.div>
                ))}

                {/* Placeholder for new upload */}
                <motion.div 
                    variants={itemVariants}
                    className="glass-card !bg-transparent border-dashed border-white/10 hover:border-primary/20 hover:bg-white/[0.01] transition-all flex flex-col items-center justify-center py-10 cursor-pointer group"
                >
                    <div className="w-10 h-10 rounded-full border border-dashed border-white/20 flex items-center justify-center text-white/20 group-hover:border-primary group-hover:text-primary transition-all">
                        <Download size={20} className="rotate-180" />
                    </div>
                    <span className="text-[9px] font-black text-text-dim uppercase tracking-widest mt-4">Importar Asset Legado</span>
                </motion.div>
            </motion.div>
        </div>
    )
}
