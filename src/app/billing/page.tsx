'use client'

import {
  CreditCard,
  ArrowUpRight,
  Download,
  Search,
  Filter,
  ChevronDown,
  ChevronUp,
  FileText,
  Calendar,
  AlertCircle,
  CheckCircle2,
  Clock,
  ExternalLink,
  DollarSign,
  TrendingUp,
  ShieldCheck,
  Building2,
  Receipt
} from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const initialMockInvoices = [
  { id: 'INV-2026-001', competence: 'Janeiro/2026', total: 4250.50, status: 'OPEN', dueDate: '15/02/2026', paidValue: 0, method: 'Boleto Digital' },
  { id: 'INV-2025-012', competence: 'Dezembro/2025', total: 3890.00, status: 'PAID', dueDate: '15/01/2026', paidValue: 3890.00, method: 'Cartão de Crédito' },
  { id: 'INV-2025-011', competence: 'Novembro/2025', total: 2150.00, status: 'OVERDUE', dueDate: '15/12/2025', paidValue: 0, method: 'PIX Automático' },
]

export default function BillingPage() {
  const [selectedInvoice, setSelectedInvoice] = useState<any>(initialMockInvoices[0])
  const [expandedSection, setExpandedSection] = useState<string | null>('cons')
  const [isIssuing, setIsIssuing] = useState(false)

  const handleIssueInvoice = async () => {
    if (!selectedInvoice || isIssuing) return
    setIsIssuing(true)
    setTimeout(() => {
      setIsIssuing(false)
      alert('Integração simulada: Fatura enviada para o gateway financeiro.')
    }, 1500)
  }

  return (
    <div className="flex flex-col gap-10 p-8 max-w-[1600px] mx-auto min-h-screen bg-bg-card/20 pb-24">
      {/* Layer 1: Financial Executive Header */}
      <header className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
        <div>
          <h1 className="text-4xl font-black text-white tracking-tighter !m-0 flex items-center gap-4">
            Financial Governance <span className="text-primary opacity-20">/</span> Billing
          </h1>
          <p className="text-[11px] font-black text-text-dim uppercase tracking-[0.3em] mt-3 flex items-center gap-3">
             <span className="w-1.5 h-1.5 rounded-full bg-success shadow-glow-success animate-pulse"></span>
             Consolidação Financeira • Competência 2026
          </p>
        </div>

        <div className="flex items-center gap-4">
          <div className="glass-card !bg-primary/5 !border-primary/20 !p-4 px-8 flex items-center gap-6">
              <div className="flex flex-col">
                <span className="text-[10px] font-black text-primary uppercase tracking-widest mb-1">Total Pendente</span>
                <span className="text-2xl font-black text-white tracking-tighter">R$ 6.400,50</span>
              </div>
              <div className="w-px h-10 bg-primary/20"></div>
              <div className="flex flex-col">
                <span className="text-[10px] font-black text-text-dim uppercase tracking-widest mb-1">Próximo Vencimento</span>
                <span className="text-sm font-black text-white uppercase">15 Fev • 2026</span>
              </div>
          </div>
          <button className="btn-base bg-primary text-black font-black uppercase tracking-widest text-[10px] px-8 py-5 rounded-2xl shadow-glow-primary hover:scale-105 transition-all active:scale-95">
             Upgrade Plan
          </button>
        </div>
      </header>

      {/* Layer 2: Main Billing Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-[420px,1fr] gap-10 items-start">
        
        {/* Sidebar: Invoice History */}
        <aside className="flex flex-col gap-6">
            <div className="glass-card !p-8 border-border-glass h-full">
                <div className="flex justify-between items-center mb-10">
                    <h3 className="label-caps !text-[11px] flex items-center gap-2">
                        <Calendar size={14} className="text-primary" /> Histórico de Faturas
                    </h3>
                    <div className="relative group">
                        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-dim group-focus-within:text-primary transition-all" />
                        <input 
                            type="text" 
                            placeholder="Buscar..."
                            className="bg-bg-hover/50 border border-border-glass rounded-xl py-2 pl-10 pr-4 text-[10px] font-black text-white focus:outline-none focus:border-primary w-32 transition-all"
                        />
                    </div>
                </div>

                <div className="flex flex-col gap-4">
                    {initialMockInvoices.map((inv) => (
                        <motion.div
                            key={inv.id}
                            whileHover={{ scale: 1.02, x: 5 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => setSelectedInvoice(inv)}
                            className={`p-6 rounded-[2rem] border cursor-pointer transition-all relative overflow-hidden group ${
                                selectedInvoice?.id === inv.id 
                                ? 'bg-primary-glow/10 border-primary shadow-glow-primary/5' 
                                : 'bg-bg-hover/30 border-border-glass/40 hover:border-primary/20'
                            }`}
                        >
                            <div className="flex justify-between items-center relative z-10">
                                <div className="flex items-center gap-4">
                                    <div className={`p-3 rounded-2xl border transition-all ${
                                        selectedInvoice?.id === inv.id ? 'bg-primary text-black' : 'bg-white/5 border-border-glass text-text-dim'
                                    }`}>
                                        <FileText size={18} />
                                    </div>
                                    <div>
                                        <span className="text-[10px] font-black uppercase tracking-widest text-text-dim block mb-1">{inv.id}</span>
                                        <h4 className="text-sm font-black text-white uppercase tracking-tight leading-none">{inv.competence}</h4>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <span className="text-lg font-black text-white tracking-tighter block leading-none mb-2">R$ {inv.total.toFixed(2)}</span>
                                    <span className={`text-[8px] font-black uppercase tracking-[0.2em] px-2 py-0.5 rounded-full border ${
                                        inv.status === 'PAID' ? 'bg-success/10 text-success border-success/20' : 
                                        inv.status === 'OVERDUE' ? 'bg-error/10 text-error border-error/20' : 
                                        'bg-warning/10 text-warning border-warning/20'
                                    }`}>
                                        {inv.status}
                                    </span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <footer className="mt-12 pt-8 border-t border-border-glass/20 flex items-center justify-between opacity-50 hover:opacity-100 transition-opacity cursor-pointer group">
                    <span className="text-[9px] font-black text-text-dim uppercase tracking-widest group-hover:text-primary">Ver histórico completo</span>
                    <TrendingUp size={14} className="text-text-dim group-hover:text-primary transition-transform group-hover:translate-x-1" />
                </footer>
            </div>

            {/* Tactical Info Card */}
            <div className="glass-card !bg-secondary-glow/5 !border-secondary/20 !p-8 overflow-hidden relative group">
                <div className="absolute -top-10 -right-10 opacity-[0.05] rotate-12 group-hover:scale-110 transition-transform duration-1000">
                    <ShieldCheck size={180} />
                </div>
                <div className="relative z-10">
                    <h4 className="text-xs font-black text-secondary uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                        <ShieldCheck size={16} /> Auditoria Ativa
                    </h4>
                    <p className="text-[11px] text-text-dim font-medium leading-relaxed">
                        Todas as faturas são reconciliadas automaticamente contra o log de eventos do <span className="text-white font-black">Open Platform API</span>.
                    </p>
                </div>
            </div>
        </aside>

        {/* Main: Invoice Detail */}
        <main className="flex flex-col gap-10 min-h-[800px]">
            {selectedInvoice ? (
                <div className="flex flex-col gap-10">
                    {/* Detail Header */}
                    <div className="glass-card !p-12 relative overflow-hidden group border-border-glass">
                        {/* Background Ornament */}
                        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/5 blur-[120px] -z-10 group-hover:bg-primary/10 transition-all duration-1000"></div>
                        
                        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-10">
                            <div className="flex items-center gap-8">
                                <div className="p-6 bg-primary/10 rounded-[2.5rem] border border-primary/20 shadow-glow-primary/5 group-hover:rotate-12 transition-transform duration-500">
                                    <Receipt size={48} className="text-primary" />
                                </div>
                                <div>
                                    <div className="flex items-center gap-3 mb-4">
                                        <div className={`px-4 py-1 rounded-full border text-[9px] font-black uppercase tracking-[0.2em] ${
                                            selectedInvoice.status === 'PAID' ? 'bg-success/10 text-success border-success/30' : 
                                            selectedInvoice.status === 'OVERDUE' ? 'bg-error/10 text-error border-error/30' : 
                                            'bg-warning/10 text-warning border-warning/30'
                                        }`}>
                                            Status: {selectedInvoice.status}
                                        </div>
                                        <div className="h-1 w-1 rounded-full bg-border-glass"></div>
                                        <span className="text-[10px] font-black text-text-dim uppercase tracking-widest">Vencimento: {selectedInvoice.dueDate}</span>
                                    </div>
                                    <h2 className="text-5xl font-black text-white tracking-tighter !m-0 leading-none">Competência {selectedInvoice.competence}</h2>
                                    <p className="text-xs font-bold text-text-dim uppercase tracking-widest mt-4">Documento Fiscal: {selectedInvoice.id} • Provisão Finalizada</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 self-end lg:self-center">
                                <button className="p-4 bg-white/5 border border-border-glass rounded-2xl hover:bg-white/10 transition-all group/dl">
                                    <Download size={22} className="text-text-dim group-hover/dl:text-white transition-colors" />
                                </button>
                                <button 
                                    onClick={handleIssueInvoice}
                                    disabled={isIssuing}
                                    className="btn-base bg-white text-black font-black uppercase tracking-widest text-[11px] px-10 py-5 rounded-2xl shadow-glow transition-all hover:scale-105 active:scale-95 disabled:opacity-50"
                                >
                                    {isIssuing ? 'Emitindo...' : 'Solicitar Fatura PDF'}
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Financial Breakdown */}
                    <div className="glass-card !p-0 border-border-glass overflow-hidden shadow-glow">
                        <header className="p-8 border-b border-border-glass/40 flex justify-between items-center bg-white/[0.01]">
                            <h3 className="label-caps !text-[12px] flex items-center gap-3">
                                <DollarSign size={16} className="text-primary" /> Detalhamento de Provisão
                            </h3>
                            <div className="flex items-center gap-4 text-[10px] font-black text-text-dim uppercase tracking-widest">
                                <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full bg-primary/40"></div> Recorrente
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full bg-secondary/40"></div> Variável
                                </div>
                            </div>
                        </header>

                        <div className="p-8 space-y-8">
                            {/* Group: Recurring */}
                            <div className="space-y-4">
                                <div className="flex justify-between items-center">
                                    <h4 className="text-[11px] font-black text-white uppercase tracking-[0.2em] flex items-center gap-3">
                                        <span className="w-1 h-3 bg-primary rounded-full"></span> Assinaturas de Plataforma
                                    </h4>
                                    <span className="text-sm font-black text-white tracking-tighter">R$ 2.500,00</span>
                                </div>
                                <div className="grid grid-cols-1 gap-3">
                                    <div className="flex justify-between items-center p-5 bg-white/[0.02] border border-border-glass/30 rounded-2xl hover:bg-white/[0.04] transition-all group">
                                        <div className="flex items-center gap-4">
                                            <div className="p-2 bg-primary/10 rounded-xl border border-primary/20 text-primary group-hover:bg-primary group-hover:text-black transition-all">
                                                <Building2 size={14} />
                                            </div>
                                            <span className="text-xs font-bold text-text-muted group-hover:text-white transition-colors">Plano Corporate (Multi-Tenant SST)</span>
                                        </div>
                                        <span className="font-mono text-xs font-bold text-text-dim">R$ 2.150,00</span>
                                    </div>
                                    <div className="flex justify-between items-center p-5 bg-white/[0.02] border border-border-glass/30 rounded-2xl hover:bg-white/[0.04] transition-all group">
                                        <div className="flex items-center gap-4">
                                            <div className="p-2 bg-primary/10 rounded-xl border border-primary/20 text-primary group-hover:bg-primary group-hover:text-black transition-all">
                                                <ShieldCheck size={14} />
                                            </div>
                                            <span className="text-xs font-bold text-text-muted group-hover:text-white transition-colors">Suporte Compliance 24/7 (SLA Gold)</span>
                                        </div>
                                        <span className="font-mono text-xs font-bold text-text-dim">R$ 350,00</span>
                                    </div>
                                </div>
                            </div>

                            {/* Group: Consumption */}
                            <div className="space-y-4">
                                <div className="flex justify-between items-center pointer" onClick={() => setExpandedSection(expandedSection === 'cons' ? null : 'cons')}>
                                    <h4 className="text-[11px] font-black text-white uppercase tracking-[0.2em] flex items-center gap-3">
                                        <span className="w-1 h-3 bg-secondary rounded-full"></span> Consumo sob demanda
                                    </h4>
                                    <div className="flex items-center gap-4">
                                        <span className="text-sm font-black text-white tracking-tighter">R$ 1.750,50</span>
                                        {expandedSection === 'cons' ? <ChevronUp size={16} className="text-text-dim" /> : <ChevronDown size={16} className="text-text-dim" />}
                                    </div>
                                </div>
                                
                                <AnimatePresence>
                                    {expandedSection === 'cons' && (
                                        <motion.div 
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: 'auto', opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            className="overflow-hidden"
                                        >
                                            <div className="grid grid-cols-1 gap-3 pt-2">
                                                {[
                                                    { name: 'Atestados de Saúde (ASO)', qty: '23 eventos', val: 'R$ 1.150,00', href: '/consumption' },
                                                    { name: 'eSocial S-2220 / S-2240', qty: '12 eventos', val: 'R$ 600,00', href: '/consumption' },
                                                    { name: 'Processamento IA (Voz/Texto)', qty: 'AI Metering', val: 'R$ 0,50', href: '/consumption' }
                                                ].map((item, i) => (
                                                    <div key={i} className="flex justify-between items-center p-6 bg-secondary/5 border border-secondary/10 rounded-2xl group/sub hover:bg-secondary/10 transition-all">
                                                        <div className="flex items-center gap-5">
                                                            <div className="flex flex-col">
                                                                <span className="text-xs font-black text-white uppercase tracking-tight">{item.name}</span>
                                                                <span className="text-[9px] font-black text-secondary/60 uppercase tracking-widest mt-1">{item.qty}</span>
                                                            </div>
                                                        </div>
                                                        <div className="flex items-center gap-6">
                                                            <span className="font-mono text-xs font-black text-white">{item.val}</span>
                                                            <Link href={item.href} className="p-2 bg-black/40 rounded-lg border border-white/5 opacity-40 group-hover/sub:opacity-100 group-hover/sub:bg-secondary group-hover/sub:text-black transition-all">
                                                                <ExternalLink size={14} />
                                                            </Link>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </div>

                        {/* Final Summary Overlay */}
                        <footer className="p-12 bg-white/[0.02] border-t border-border-glass/40">
                            <div className="flex flex-col items-end gap-6">
                                <div className="flex flex-col gap-3 w-full lg:w-[400px]">
                                    <div className="flex justify-between text-xs font-black text-text-dim uppercase tracking-widest">
                                        <span>Subtotal de Provisão</span>
                                        <span className="text-white">R$ {selectedInvoice.total.toFixed(2)}</span>
                                    </div>
                                    <div className="flex justify-between text-xs font-black text-success uppercase tracking-widest">
                                        <span>Bônus / Créditos Aplicados</span>
                                        <span>- R$ 0,00</span>
                                    </div>
                                    <div className="h-px bg-border-glass/40 my-2"></div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-sm font-black text-white uppercase tracking-[0.2em]">Total Final</span>
                                        <span className="text-4xl font-black text-white tracking-tighter shadow-glow-primary/10">R$ {selectedInvoice.total.toFixed(2)}</span>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4 pt-10 border-t border-border-glass/20 w-full mt-10">
                                    <div className="flex-1 flex flex-col gap-2">
                                        <span className="text-[10px] font-black text-text-dim uppercase tracking-widest">Método de Liquidação</span>
                                        <div className="flex items-center gap-3">
                                            <CreditCard size={18} className="text-primary" />
                                            <span className="text-sm font-black text-white uppercase tracking-tight">{selectedInvoice.method}</span>
                                        </div>
                                    </div>
                                    <button className="flex items-center gap-3 bg-secondary text-black font-black uppercase tracking-widest text-[10px] px-8 py-5 rounded-2xl shadow-glow-secondary hover:scale-105 active:scale-95 transition-all">
                                        Download Memorial Descritivo <ArrowUpRight size={16} />
                                    </button>
                                </div>
                            </div>
                        </footer>
                    </div>

                    {/* Urgent Overdue Notice */}
                    {selectedInvoice.status === 'OVERDUE' && (
                        <motion.div 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="p-8 bg-error-glow/10 border border-error shadow-glow-error/10 rounded-[2.5rem] flex items-center gap-8 group"
                        >
                            <div className="p-5 bg-error text-black rounded-2xl group-hover:animate-bounce transition-all">
                                <AlertCircle size={32} />
                            </div>
                            <div className="flex-1">
                                <h4 className="text-lg font-black text-error uppercase tracking-tight mb-2">Protocolo de Pagamento Atrasado</h4>
                                <p className="text-sm font-medium text-error/80 leading-relaxed max-w-2xl">
                                    Identificamos uma pendência na liquidação desta competência. Regularize agora para evitar a interrupção parcial dos serviços de processamento IA e envios de lotes ao eSocial.
                                </p>
                            </div>
                            <button className="btn-base bg-error text-black font-black uppercase tracking-widest text-[11px] px-8 py-5 rounded-2xl hover:bg-white transition-all shadow-glow-error">
                                Gerar 2ª Via Atualizada
                            </button>
                        </motion.div>
                    )}
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center gap-8 glass-card !p-24 border-dashed border-border-glass text-center">
                    <div className="p-10 bg-white/5 rounded-full relative">
                        <CreditCard size={64} className="text-text-dim opacity-30" />
                        <div className="absolute inset-0 bg-primary/10 blur-[60px] rounded-full -z-10 animate-pulse"></div>
                    </div>
                    <div className="space-y-4">
                        <h3 className="text-2xl font-black text-white uppercase tracking-tight">Seleção de Extrato Financeiro</h3>
                        <p className="text-sm text-text-dim font-medium max-w-md">Selecione uma competência no painel lateral para acessar o detalhamento forense de consumo, faturas e recibos auditáveis.</p>
                    </div>
                </div>
            )}
        </main>
      </div>

      <style jsx global>{`
        @keyframes pulse-soft {
            0%, 100% { opacity: 0.4; }
            50% { opacity: 1; }
        }
        .animate-pulse-soft { animation: pulse-soft 3s infinite ease-in-out; }
      `}</style>
    </div>
  )
}
