'use client'

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Activity, 
  Stethoscope, 
  ShieldCheck, 
  GraduationCap, 
  AlertTriangle,
  History,
  FileText,
  UserCheck
} from 'lucide-react'

/**
 * ExecutionDashboard (OP-5.6)
 * O batimento cardíaco da operação Orkesst.
 */
export default function ExecutionDashboard() {
  const [events, setEvents] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/operational/execution')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) setEvents(data)
        else setEvents(mockEvents) // Fallback para demonstração
        setLoading(false)
      })
      .catch(() => {
        setEvents(mockEvents)
        setLoading(false)
      })
  }, [])

  return (
    <div className="p-8 space-y-8 bg-black min-h-screen text-white">
      {/* Header com Status do "Sistema Nervoso Central" */}
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
            Cérebro Operacional
          </h1>
          <p className="text-zinc-400">Monitoramento de eventos em tempo real (Execução OP-5)</p>
        </div>
        <div className="flex gap-4">
          <StatCard icon={<Activity className="w-4 h-4 text-blue-400" />} label="Status CNS" value="ONLINE" color="text-blue-400" />
          <StatCard icon={<UserCheck className="w-4 h-4 text-emerald-400" />} label="Vidas Ativas" value="1,240" color="text-emerald-400" />
        </div>
      </header>

      {/* Grid de Operação Principal */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Coluna 1: Linha do Tempo Global */}
        <section className="lg:col-span-2 space-y-6">
          <div className="flex items-center gap-2 mb-4">
            <History className="w-5 h-5 text-zinc-400" />
            <h2 className="text-xl font-medium">Fluxo de Execução</h2>
          </div>

          <div className="space-y-4">
            <AnimatePresence>
              {events.map((event, idx) => (
                <EventRow key={event.id || idx} event={event} index={idx} />
              ))}
            </AnimatePresence>
          </div>
        </section>

        {/* Coluna 2: Sentinela e Alertas de Impacto */}
        <section className="space-y-6">
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 backdrop-blur-xl">
            <div className="flex items-center gap-2 mb-6">
              <ShieldCheck className="w-5 h-5 text-orange-400" />
              <h2 className="text-xl font-medium">Sentinela P34</h2>
            </div>
            
            <div className="space-y-4">
              <ImpactAlert 
                title="PGR Desatualizado" 
                msg="Alteração de GHE na Unidade SP detectada." 
                severity="HIGH"
              />
              <ImpactAlert 
                title="PPP Pendente" 
                msg="ASO Admissional concluído para 12 colaboradores." 
                severity="LOW"
              />
              <ImpactAlert 
                title="Conformidade NR-07" 
                msg="5 exames de Audiometria com validade crítica." 
                severity="MEDIUM"
              />
            </div>

            <button className="w-full mt-6 py-3 bg-zinc-800 hover:bg-zinc-700 transition-colors rounded-xl font-medium text-sm">
              Ver Dossiê de Auditoria
            </button>
          </div>

          <div className="bg-gradient-to-br from-blue-600/20 to-emerald-600/20 border border-blue-500/20 rounded-2xl p-6">
            <h3 className="text-lg font-medium mb-2 flex items-center gap-2">
              <Activity className="w-4 h-4" />
              Geração de Valor
            </h3>
            <p className="text-zinc-400 text-sm mb-4">Consumo autorizado acumulado hoje:</p>
            <div className="text-3xl font-bold">R$ 14.280,00</div>
            <div className="text-emerald-400 text-sm mt-1">↑ 12% vs ontem</div>
          </div>
        </section>

      </div>
    </div>
  )
}

function StatCard({ icon, label, value, color }: any) {
  return (
    <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl min-w-[140px]">
      <div className="flex items-center gap-2 text-zinc-500 text-xs mb-1 uppercase tracking-wider font-semibold">
        {icon}
        {label}
      </div>
      <div className={`text-xl font-bold ${color}`}>{value}</div>
    </div>
  )
}

function EventRow({ event, index }: any) {
  const icons: any = {
    ASO: <Stethoscope className="w-5 h-5 text-blue-400" />,
    EPI_DELIVERY: <ShieldCheck className="w-5 h-5 text-emerald-400" />,
    TRAINING: <GraduationCap className="w-5 h-5 text-purple-400" />,
    TECHNICAL_CHANGE: <AlertTriangle className="w-5 h-5 text-orange-400" />
  }

  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05 }}
      className="group bg-zinc-900/30 hover:bg-zinc-800/50 border border-zinc-800/50 p-4 rounded-xl flex items-center gap-4 transition-all"
    >
      <div className="p-3 bg-zinc-800 rounded-lg group-hover:scale-110 transition-transform">
        {icons[event.type] || <Activity className="w-5 h-5" />}
      </div>
      
      <div className="flex-1">
        <div className="flex justify-between items-start">
          <h4 className="font-medium">{event.employeeName || 'Evento do Sistema'}</h4>
          <span className="text-[10px] text-zinc-500 font-mono">{new Date(event.eventDate).toLocaleTimeString()}</span>
        </div>
        <p className="text-zinc-500 text-sm">{event.type} — {event.metadata?.asoType || event.metadata?.description || 'Execução Concluída'}</p>
      </div>

      <div className="text-right">
        <div className="text-xs font-mono text-zinc-400">#{event.id?.slice(-4) || 'SYST'}</div>
        <div className="flex items-center gap-1 text-[10px] text-emerald-500 mt-1">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          Faturável
        </div>
      </div>
    </motion.div>
  )
}

function ImpactAlert({ title, msg, severity }: any) {
  const colors: any = {
    HIGH: 'border-red-500/50 bg-red-500/5 text-red-400',
    MEDIUM: 'border-orange-500/50 bg-orange-500/5 text-orange-400',
    LOW: 'border-blue-500/50 bg-blue-500/5 text-blue-400'
  }

  return (
    <div className={`p-3 border rounded-lg ${colors[severity]} space-y-1`}>
      <div className="text-xs font-bold uppercase tracking-wider">{title}</div>
      <div className="text-sm opacity-80">{msg}</div>
    </div>
  )
}

const mockEvents = [
  { id: '1', type: 'ASO', employeeName: 'João da Silva', eventDate: new Date(), metadata: { asoType: 'ADMISSIONAL' } },
  { id: '2', type: 'EPI_DELIVERY', employeeName: 'Maria Oliveira', eventDate: new Date(), metadata: { epiId: 'Botina de Segurança' } },
  { id: '3', type: 'TECHNICAL_CHANGE', eventDate: new Date(), metadata: { description: 'Novo Risco: Ruído Intermitente' } },
  { id: '4', type: 'TRAINING', employeeName: 'Carlos Souza', eventDate: new Date(), metadata: { trainingType: 'NR-35 Trabalho em Altura' } },
  { id: '5', type: 'ASO', employeeName: 'Ana Paula', eventDate: new Date(), metadata: { asoType: 'PERIODICO' } },
]
