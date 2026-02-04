'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
    Plus, 
    X, 
    Calculator, 
    Info, 
    Settings2, 
    ShieldAlert, 
    Fingerprint,
    Zap,
    FileText,
    ShieldCheck,
    Coins,
    Workflow,
    AlertCircle
} from 'lucide-react'
import { ServiceType, BillingUnit } from '@prisma/client'

interface ServiceFormProps {
  onClose: () => void
  onSuccess: () => void
}

type TabType = 'identity' | 'operation' | 'governance'

export function ServiceForm({ onClose, onSuccess }: ServiceFormProps) {
  const [activeTab, setActiveTab] = useState<TabType>('identity')
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    internalCode: '',
    description: '',
    type: 'OTHER' as ServiceType,

    // Operation
    requiresEmployee: true,
    requiresStructure: false,
    isBatchEnabled: false,
    generatesDocument: false,
    requiresFormalConclusion: true,

    // Financial
    generatesConsumption: true,
    billingModel: 'UNITARY',
    logicUnit: 'EVENT' as BillingUnit,

    // Governance
    status: 'ACTIVE',
    requiresPriorAuth: false,
    criticality: 1,

    // Internal Ref
    basePrice: 0,
    estimatedMargin: 0.2
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await fetch('/api/operational/services', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })
      if (res.ok) {
        onSuccess()
        onClose()
      } else {
        alert('Erro ao salvar serviço')
      }
    } catch (error) {
      console.error(error)
      alert('Erro na comunicação com o servidor')
    } finally {
      setLoading(false)
    }
  }

  const tabs = [
      { id: 'identity', label: 'Identidade', icon: Fingerprint, color: 'primary' },
      { id: 'operation', label: 'Operação', icon: Workflow, color: 'secondary' },
      { id: 'governance', label: 'Governança', icon: ShieldCheck, color: 'success' }
  ]

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/80 backdrop-blur-xl">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="glass-card !p-0 w-full max-w-2xl border-border-glass overflow-hidden shadow-glow-primary/5"
      >
        <header className="p-8 border-b border-border-glass flex justify-between items-start bg-white/[0.02]">
          <div>
            <div className="flex items-center gap-3 mb-2">
                <div className="p-1.5 bg-primary/20 rounded-lg border border-primary/30">
                    <Zap size={14} className="text-primary" />
                </div>
                <span className="label-caps !text-primary !text-[9px]">SST Core DNA</span>
            </div>
            <h3 className="text-3xl font-black text-white tracking-tighter !m-0">Projeto do <span className="gradient-text">Serviço</span></h3>
            <p className="text-[10px] font-black text-text-dim uppercase tracking-widest mt-1.5 opacity-60">
                Arquitetura de Protocolo e Regras de Negócio
            </p>
          </div>
          <button 
            className="p-3 bg-white/5 border border-border-glass rounded-2xl hover:bg-error/20 hover:border-error/40 hover:text-error transition-all group"
            onClick={onClose}
          >
            <X size={20} className="group-hover:rotate-90 transition-transform duration-300" />
          </button>
        </header>

        <nav className="flex p-2 bg-bg-hover/50 border-b border-border-glass">
          {tabs.map((tab) => (
            <button
                key={tab.id}
                className={`flex-1 flex items-center justify-center gap-3 py-4 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                    activeTab === tab.id 
                    ? `bg-${tab.color}/10 text-${tab.color} border border-${tab.color}/20 shadow-glow-${tab.color}/5` 
                    : 'text-text-dim hover:text-white hover:bg-white/5 border border-transparent'
                }`}
                onClick={() => setActiveTab(tab.id as TabType)}
            >
                <tab.icon size={16} /> {tab.label}
            </button>
          ))}
        </nav>

        <form onSubmit={handleSubmit} className="p-10">
          <div className="min-h-[350px]">
            <AnimatePresence mode="wait">
                {activeTab === 'identity' && (
                    <motion.div 
                        key="identity"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 10 }}
                        className="space-y-8"
                    >
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-3 col-span-full">
                                <label className="label-caps !text-text-dim !text-[10px]">Nome Comercial do Serviço</label>
                                <input
                                    type="text"
                                    placeholder="Ex: ASO Admissional / PGR Anual"
                                    className="w-full bg-bg-card border border-border-glass rounded-2xl py-4 px-6 text-sm font-black text-white focus:outline-none focus:border-primary transition-all shadow-glow"
                                    value={formData.name}
                                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="space-y-3">
                                <label className="label-caps !text-text-dim !text-[10px]">Tipologia Operacional</label>
                                <select
                                    className="w-full bg-bg-card border border-border-glass rounded-2xl py-4 px-6 text-sm font-black text-white focus:outline-none focus:border-primary transition-all shadow-glow cursor-pointer appearance-none"
                                    value={formData.type}
                                    onChange={e => setFormData({ ...formData, type: e.target.value as ServiceType })}
                                >
                                    <option value="ASO">ASO (Atestado)</option>
                                    <option value="EXAM">Exame Complementar</option>
                                    <option value="SST_DOC">Documento SST (PGR/LTCAT)</option>
                                    <option value="ESOCIAL_EVENT">eSocial (Evento)</option>
                                    <option value="IA_SERVICE">Serviço de IA</option>
                                    <option value="CONSULTANCY">Consultoria</option>
                                    <option value="TRAINING">Treinamento</option>
                                    <option value="OTHER">Outros</option>
                                </select>
                            </div>
                            <div className="space-y-3">
                                <label className="label-caps !text-text-dim !text-[10px]">Identificador de Protocolo</label>
                                <input
                                    type="text"
                                    placeholder="DNA-SST-001"
                                    className="w-full bg-bg-card border border-border-glass rounded-2xl py-4 px-6 text-sm font-mono font-bold text-white focus:outline-none focus:border-primary transition-all shadow-glow uppercase"
                                    value={formData.internalCode}
                                    onChange={e => setFormData({ ...formData, internalCode: e.target.value })}
                                />
                            </div>
                            <div className="space-y-3 col-span-full">
                                <label className="label-caps !text-text-dim !text-[10px]">Estratégia e Escopo Técnico</label>
                                <textarea
                                    rows={3}
                                    placeholder="Descreva a finalidade técnica e o output esperado deste serviço..."
                                    className="w-full bg-bg-card border border-border-glass rounded-2xl py-4 px-6 text-sm font-medium text-white focus:outline-none focus:border-primary transition-all shadow-glow resize-none"
                                    value={formData.description}
                                    onChange={e => setFormData({ ...formData, description: e.target.value })}
                                />
                            </div>
                        </div>
                    </motion.div>
                )}

                {activeTab === 'operation' && (
                    <motion.div 
                        key="operation"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 10 }}
                        className="space-y-6"
                    >
                        <div className="bg-secondary/5 border border-secondary/20 p-6 rounded-3xl space-y-4">
                            <p className="label-caps !text-secondary !text-[9px] mb-4">Parâmetros de Exigibilidade</p>
                            
                            {[
                                { id: 'requiresEmployee', label: 'Vínculo com Colaborador', desc: 'Exige um CPF ativo para registro', icon: Fingerprint },
                                { id: 'requiresStructure', label: 'Dependência Estrutural', desc: 'Exige Unidade/Setor/Cargo', icon: Workflow },
                                { id: 'generatesDocument', label: 'Geração de Artefato Digital', desc: 'Produz PDF ou Backup Forense', icon: FileText },
                                { id: 'isBatchEnabled', label: 'Execução em Lote', desc: 'Permite processamento massivo', icon: Zap }
                            ].map((flag) => (
                                <label key={flag.id} className="flex items-center justify-between p-4 bg-black/20 border border-white/5 rounded-2xl hover:bg-black/40 transition-all cursor-pointer group">
                                    <div className="flex items-center gap-4">
                                        <div className="p-2 bg-white/5 rounded-xl text-text-dim group-hover:text-secondary transition-colors">
                                            <flag.icon size={16} />
                                        </div>
                                        <div>
                                            <p className="text-[11px] font-black text-white uppercase tracking-tight">{flag.label}</p>
                                            <p className="text-[9px] font-medium text-text-dim">{flag.desc}</p>
                                        </div>
                                    </div>
                                    <div className="switch-wrapper">
                                        <input 
                                            type="checkbox" 
                                            className="sr-only peer"
                                            checked={(formData as any)[flag.id]}
                                            onChange={e => setFormData({ ...formData, [flag.id]: e.target.checked })}
                                            id={flag.id}
                                        />
                                        <div className="w-12 h-6 bg-bg-card border border-border-glass rounded-full peer peer-checked:bg-secondary transition-all relative after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-6 shadow-glow"></div>
                                    </div>
                                </label>
                            ))}
                        </div>
                    </motion.div>
                )}

                {activeTab === 'governance' && (
                    <motion.div 
                        key="governance"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 10 }}
                        className="space-y-8"
                    >
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-4">
                                <label className="label-caps !text-text-dim !text-[10px]">Políticas de Faturamento</label>
                                <div className="p-5 bg-white/[0.02] border border-border-glass rounded-2xl flex items-center gap-4">
                                    <input 
                                        type="checkbox" 
                                        className="h-5 w-5 rounded-lg bg-bg-card border-border-glass text-success focus:ring-success"
                                        checked={formData.generatesConsumption}
                                        onChange={e => setFormData({ ...formData, generatesConsumption: e.target.checked })}
                                    />
                                    <div>
                                        <p className="text-[11px] font-black text-white uppercase">Evento Faturável</p>
                                        <p className="text-[9px] text-text-dim">Gera consumo no AICostModel</p>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <label className="label-caps !text-text-dim !text-[10px]">Unidade de Medida Lógica</label>
                                <select
                                    className="w-full bg-bg-card border border-border-glass rounded-2xl py-4 px-6 text-sm font-black text-white focus:outline-none focus:border-success transition-all shadow-glow cursor-pointer appearance-none"
                                    value={formData.logicUnit}
                                    onChange={e => setFormData({ ...formData, logicUnit: e.target.value as BillingUnit })}
                                >
                                    <option value="EVENT">Per Evento (Unitário)</option>
                                    <option value="MONTHLY">Assinatura Mensal</option>
                                    <option value="LIFE">Per Vida (Vidas Ativas)</option>
                                    <option value="ANALYSIS">Per Análise (AI)</option>
                                </select>
                            </div>

                            <div className="space-y-4 col-span-full">
                                <div className="flex justify-between items-center mb-2">
                                    <label className="label-caps !text-text-dim !text-[10px]">Nível de Criticidade Forense</label>
                                    <span className="text-[10px] font-black text-success uppercase">Level {formData.criticality}</span>
                                </div>
                                <input 
                                    type="range" min="1" max="5"
                                    className="w-full h-1.5 bg-bg-card rounded-lg appearance-none cursor-pointer accent-success"
                                    value={formData.criticality}
                                    onChange={e => setFormData({ ...formData, criticality: parseInt(e.target.value) })}
                                />
                                <div className="flex justify-between text-[8px] font-black text-text-dim uppercase tracking-widest px-1">
                                    <span>Informativo</span>
                                    <span>Crítico</span>
                                </div>
                            </div>
                        </div>

                        <div className="bg-success/10 border border-success/30 p-8 rounded-[2.5rem] flex items-center gap-8 relative overflow-hidden group">
                           <div className="absolute top-0 right-0 p-8 opacity-[0.03] rotate-12 group-hover:scale-110 transition-transform duration-700">
                               <Coins size={120} />
                           </div>
                           <div className="p-4 bg-success/20 rounded-2xl border border-success/30 shadow-glow-success/10 relative z-10">
                               <Calculator size={32} className="text-success" />
                           </div>
                           <div className="relative z-10">
                               <h5 className="text-lg font-black text-success uppercase tracking-tight !m-0">Projeção Monetária Base</h5>
                               <p className="text-[11px] text-text-muted font-bold mt-2 leading-relaxed">
                                   Custo Ref: <span className="text-white">R$ {formData.basePrice.toFixed(2)}</span> • 
                                   Margem Plan: <span className="text-white">{(formData.estimatedMargin * 100).toFixed(0)}%</span>
                               </p>
                               <p className="text-[9px] text-success/60 font-black uppercase tracking-widest mt-2 flex items-center gap-2">
                                   <Zap size={10} /> Preço Final Dinâmico por Contrato
                               </p>
                           </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
          </div>

          <footer className="mt-12 pt-8 border-t border-border-glass flex justify-end gap-5">
            <button 
                type="button" 
                className="text-[11px] font-black text-text-dim hover:text-white uppercase tracking-widest px-8 transition-colors"
                onClick={onClose}
            >
                Descartar
            </button>
            <button 
                type="submit" 
                className={`btn-base px-12 py-5 !rounded-2xl font-black uppercase tracking-widest text-[11px] transition-all shadow-glow flex items-center gap-3 ${
                    activeTab === 'identity' ? 'btn-primary-glow shadow-glow-primary' :
                    activeTab === 'operation' ? 'bg-secondary text-black shadow-glow-secondary' :
                    'bg-success text-black shadow-glow-success'
                }`}
                disabled={loading}
            >
              {loading ? (
                  <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
              ) : (
                  <>Finalizar Registro <ShieldAlert size={16} /></>
              )}
            </button>
          </footer>
        </form>
      </motion.div>

      <style jsx global>{`
        .gradient-text {
          background: linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
      `}</style>
    </div>
  )
}
