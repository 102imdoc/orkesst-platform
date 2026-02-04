'use client'

import {
  Plus,
  Search,
  Layers,
  Activity,
  ShieldCheck,
  ClipboardList,
  MoreVertical,
  ArrowUpRight,
  Calculator,
  Stethoscope,
  Microscope,
  FileText,
  Cpu,
  Info,
  History,
  AlertTriangle,
  FileCheck,
  BarChart3
} from 'lucide-react'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ServiceForm } from '@/components/catalog/ServiceForm'

export default function CatalogPage() {
  const [services, setServices] = useState<any[]>([])
  const [showModal, setShowModal] = useState(false)
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')

  const fetchServices = async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/operational/services')
      const data = await res.json()
      setServices(data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchServices()
  }, [])

  const filteredServices = services.filter(s =>
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.type.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const getServiceIcon = (type: string) => {
    switch (type) {
      case 'ASO': return <Stethoscope size={24} />
      case 'EXAM': return <Microscope size={24} />
      case 'IA_SERVICE': return <Cpu size={24} />
      case 'ESOCIAL_EVENT': return <Activity size={24} />
      case 'CONSULTANCY': return <ClipboardList size={24} />
      default: return <FileText size={24} />
    }
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  }

  return (
    <div className="flex flex-col gap-10 p-8 max-w-[1600px] mx-auto min-h-screen pb-24 relative">
      {/* Aesthetic Background Element */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full -z-10 pointer-events-none"></div>

      {/* Header Section */}
      <header className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
        <motion.div 
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-primary/10 rounded-lg border border-primary/20">
              <ClipboardList size={18} className="text-primary" />
            </div>
            <span className="label-caps !text-primary">Service Intelligence</span>
          </div>
          <h1 className="text-5xl font-black text-white tracking-tighter !m-0">
            Catálogo de <span className="gradient-text">Serviços</span>
          </h1>
          <p className="text-[11px] font-black text-text-dim uppercase tracking-[0.3em] mt-4 flex items-center gap-3">
            <span className="w-1.5 h-1.5 rounded-full bg-primary shadow-glow-primary animate-pulse"></span>
            Gestão do DNA Operacional e Protocolos de Auditoria
          </p>
        </motion.div>

        <motion.button 
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="btn-base bg-primary text-black font-black uppercase tracking-widest text-[10px] px-8 py-5 rounded-2xl shadow-glow-primary hover:scale-105 transition-all group active:scale-95"
          onClick={() => setShowModal(true)}
        >
          <Plus size={18} className="group-hover:rotate-90 transition-transform duration-500" />
          <span>Registrar Novo DNA</span>
        </motion.button>
      </header>

      {/* Stats Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Serviços Ativos', value: services.length, icon: Layers, color: 'primary' },
          { label: 'Tipologias', value: new Set(services.map(s => s.type)).size, icon: Activity, color: 'secondary' },
          { label: 'Com Auditoria', value: services.filter(s => s.generatesConsumption).length, icon: ShieldCheck, color: 'success' },
          { label: 'Margem Média', value: `${services.length > 0 ? (services.reduce((acc, s) => acc + Number(s.estimatedMargin), 0) / services.length * 100).toFixed(0) : 0}%`, icon: Calculator, color: 'accent' }
        ].map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-card !p-6 flex items-center gap-5 border-border-glass hover:border-white/20 transition-all group"
          >
            <div className={`p-4 bg-${stat.color}/10 rounded-2xl border border-${stat.color}/20 group-hover:scale-110 transition-transform duration-500`}>
              <stat.icon size={24} className={`text-${stat.color}`} />
            </div>
            <div>
              <p className="label-caps !text-[9px] !mb-1">{stat.label}</p>
              <p className="text-3xl font-black text-white tracking-tighter leading-none">{stat.value}</p>
            </div>
          </motion.div>
        ))}
      </section>

      {/* Main Content Area */}
      <section className="glass-card !p-0 border-border-glass overflow-hidden shadow-forensic">
        <header className="p-8 border-b border-border-glass flex flex-col md:flex-row justify-between items-center gap-6 bg-white/[0.01]">
          <div className="search-bar relative w-full md:w-[400px] group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-dim group-focus-within:text-primary transition-colors" size={20} />
            <input
              type="text"
              placeholder="Localizar serviço ou tipologia..."
              className="w-full bg-bg-card border border-border-glass rounded-2xl py-4 pl-12 pr-6 text-sm font-bold text-white outline-none focus:border-primary transition-all shadow-glow hover:bg-bg-hover"
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="flex gap-2">
            {['Todos', 'Saúde', 'Fiscal', 'Documentos'].map((filter) => (
                <button 
                    key={filter}
                    className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest border transition-all ${filter === 'Todos' ? 'bg-primary/10 border-primary/20 text-primary shadow-glow-primary/10' : 'bg-white/5 border-border-glass text-text-dim hover:text-white'}`}
                >
                    {filter}
                </button>
            ))}
          </div>
        </header>

        <div className="p-8">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-32 gap-6">
                <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                <p className="label-caps !text-text-dim">Consultando Matriz Operacional...</p>
            </div>
          ) : filteredServices.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-32 opacity-20 grayscale scale-90">
              <Layers size={80} className="mb-6" />
              <p className="label-caps !text-lg">Matriz de serviços vazia</p>
            </div>
          ) : (
            <motion.div 
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-8"
            >
              {filteredServices.map((service) => (
                <motion.div 
                    key={service.id} 
                    variants={itemVariants}
                    className="glass-card !p-0 group hover:border-primary/40 transition-all shadow-glow hover:bg-white/[0.03] flex flex-col"
                >
                  <div className="p-8 flex-1">
                    <header className="flex justify-between items-start mb-6">
                      <div className={`p-4 rounded-2xl border transition-all duration-500 shadow-glow group-hover:scale-110 ${
                        service.type === 'ASO' ? 'bg-primary/10 border-primary/20 text-primary' : 
                        service.type === 'EXAM' ? 'bg-success/10 border-success/20 text-success' : 
                        'bg-accent/10 border-accent/20 text-accent'
                      }`}>
                        {getServiceIcon(service.type)}
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <span className="text-[9px] font-mono font-bold text-text-dim opacity-40">#{service.id?.substring(0, 8).toUpperCase() || 'NEW-DNA'}</span>
                        <div className="flex gap-1">
                            {service.generatesConsumption && <div className="w-1.5 h-1.5 rounded-full bg-success shadow-glow-success" title="Evento Faturável" />}
                            {service.requiresFormalConclusion && <div className="w-1.5 h-1.5 rounded-full bg-primary shadow-glow-primary" title="Exige Conclusão" />}
                        </div>
                      </div>
                    </header>

                    <div className="space-y-4">
                      <div className="flex items-center gap-2">
                        <span className={`text-[8px] font-black uppercase tracking-[0.2em] ${
                             service.type === 'ASO' ? 'text-primary' : 
                             service.type === 'EXAM' ? 'text-success' : 
                             'text-accent'
                        }`}>{service.type}</span>
                        <div className="flex-1 h-[1px] bg-border-glass/20" />
                      </div>
                      <h3 className="text-xl font-black text-white tracking-tighter leading-tight !m-0 line-clamp-2 min-h-[3rem] group-hover:text-primary transition-colors">
                        {service.name}
                      </h3>
                      <p className="text-[11px] font-medium text-text-muted leading-relaxed line-clamp-3 h-[3.3rem]">
                        {service.description || 'Este serviço não possui descrição técnica detalhada nos logs do sistema.'}
                      </p>
                    </div>
                  </div>

                  <footer className="p-8 pt-0 mt-auto">
                    <div className="bg-white/[0.02] border border-border-glass p-5 rounded-2xl flex justify-between items-center group-hover:bg-primary/5 group-hover:border-primary/20 transition-all">
                      <div className="flex flex-col">
                        <span className="text-[8px] font-black text-text-dim uppercase tracking-widest">Pricing Base</span>
                        <div className="flex items-center gap-2">
                            <span className="text-lg font-black text-white tracking-tighter">
                                R$ {(Number(service.basePrice) * (1 + Number(service.estimatedMargin))).toFixed(2)}
                            </span>
                            <span className="text-[9px] font-mono text-text-dim line-through opacity-40">R$ {Number(service.basePrice).toFixed(2)}</span>
                        </div>
                      </div>
                      <button className="p-3 bg-white/5 border border-border-glass rounded-xl text-text-dim hover:text-white hover:bg-primary hover:border-primary transition-all group-hover:shadow-glow-primary">
                        <ArrowUpRight size={18} />
                      </button>
                    </div>
                  </footer>
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </section>

      {showModal && (
        <ServiceForm
          onClose={() => setShowModal(false)}
          onSuccess={fetchServices}
        />
      )}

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
