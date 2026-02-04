'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { 
  Stethoscope, 
  ShieldCheck, 
  GraduationCap, 
  AlertTriangle,
  History,
  FileSearch,
  Receipt
} from 'lucide-react'

/**
 * EmployeeTimeline (OP-5.6)
 * Rastro audital de um trabalhador individual.
 */
export function EmployeeTimeline({ employeeId, events: initialEvents }: { employeeId?: string, events?: any[] }) {
  const [events, setEvents] = React.useState<any[]>(initialEvents || [])
  const [loading, setLoading] = React.useState(!initialEvents && !!employeeId)

  React.useEffect(() => {
    if (employeeId && !initialEvents) {
      fetch(`/api/operational/execution?employeeId=${employeeId}`)
        .then(res => res.json())
        .then(data => {
          setEvents(data)
          setLoading(false)
        })
        .catch(() => setLoading(false))
    }
  }, [employeeId, initialEvents])

  if (loading) return <div className="p-12 text-center text-zinc-500">Carregando rastro legal...</div>

  if (!events || events.length === 0) {
    return (
      <div className="p-12 text-center bg-zinc-900/50 border border-zinc-800 rounded-3xl">
        <History className="w-12 h-12 text-zinc-700 mx-auto mb-4" />
        <h3 className="text-xl font-bold text-zinc-500">Nenhum evento registrado</h3>
        <p className="text-zinc-600 mt-2">Este colaborador ainda não possui histórico operacional no CNS.</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-4 px-2">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <History className="w-6 h-6 text-blue-400" />
          Timeline Legal
        </h2>
        <button className="text-sm font-medium text-blue-400 hover:text-blue-300 flex items-center gap-1">
          <FileSearch className="w-4 h-4" />
          Gerar PPP Completo
        </button>
      </div>

      <div className="relative">
        {/* Linha vertical central */}
        <div className="absolute left-6 top-4 bottom-4 w-px bg-zinc-800" />

        <div className="space-y-8">
          {events.map((event, idx) => (
            <TimelineItem key={event.id || idx} event={event} />
          ))}
        </div>
      </div>
    </div>
  )
}

function TimelineItem({ event }: { event: any }) {
  const icons: any = {
    ASO: <Stethoscope className="w-5 h-5 text-blue-400" />,
    EPI_DELIVERY: <ShieldCheck className="w-5 h-5 text-emerald-400" />,
    TRAINING: <GraduationCap className="w-5 h-5 text-purple-400" />,
    TECHNICAL_CHANGE: <AlertTriangle className="w-5 h-5 text-orange-400" />
  }

  const bgColor: any = {
    ASO: 'bg-blue-400/10 border-blue-400/20',
    EPI_DELIVERY: 'bg-emerald-400/10 border-emerald-400/20',
    TRAINING: 'bg-purple-400/10 border-purple-400/20',
    TECHNICAL_CHANGE: 'bg-orange-400/10 border-orange-400/20'
  }

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="relative pl-16 group"
    >
      {/* Icone na linha */}
      <div className={`absolute left-2.5 top-0 p-2 rounded-full border bg-zinc-950 z-10 ${bgColor[event.type] || 'bg-zinc-800 border-zinc-700'}`}>
        {icons[event.type] || <History className="w-5 h-5" />}
      </div>

      <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl group-hover:border-zinc-700 transition-all shadow-lg hover:shadow-black/50">
        <div className="flex justify-between items-start mb-4">
          <div>
            <div className="text-[10px] text-zinc-500 font-mono tracking-widest uppercase mb-1">
              {new Date(event.eventDate).toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' })}
            </div>
            <h4 className="text-lg font-bold">{event.type === 'ASO' ? `ASO ${event.metadata?.asoType}` : event.type}</h4>
          </div>
          <div className="flex gap-2">
            {event.consumptions?.map((c: any, i: number) => (
              <div key={i} className="flex items-center gap-1.5 px-3 py-1 bg-zinc-800 border border-zinc-700 rounded-full text-[10px] font-mono font-bold text-zinc-400">
                <Receipt className="w-3 h-3 text-emerald-400" />
                {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(c.totalPrice)}
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <span className="text-[10px] text-zinc-600 font-bold uppercase tracking-tight">Vínculo Estrutural</span>
            <p className="text-sm text-zinc-400 truncate">{event.gheName || 'GHE Padrão'}</p>
          </div>
          <div className="space-y-1">
            <span className="text-[10px] text-zinc-600 font-bold uppercase tracking-tight">Detalhes do Evento</span>
            <p className="text-sm text-zinc-400 italic">
              {event.metadata?.derivedExams ? `Derivados: ${event.metadata.derivedExams.map((e: any) => e.name).join(', ')}` : 
               event.metadata?.description || 'Nenhuma observação técnica.'}
            </p>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-zinc-800/50 flex justify-between items-center text-[10px]">
          <span className="text-zinc-600 font-mono">HASH: {event.id?.slice(0, 12).toUpperCase()}</span>
          <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-500 rounded font-bold">AUDITADO</span>
        </div>
      </div>
    </motion.div>
  )
}
