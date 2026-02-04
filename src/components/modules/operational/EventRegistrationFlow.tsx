'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Stethoscope, 
  ShieldCheck, 
  GraduationCap, 
  ChevronRight, 
  X,
  CheckCircle2,
  Info
} from 'lucide-react'

type Step = 'TYPE' | 'DETAILS' | 'IMPACT' | 'SUCCESS'

/**
 * EventRegistrationFlow (OP-5.6)
 * Fluxo guiado para execução operacional.
 */
export default function EventRegistrationFlow({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState<Step>('TYPE')
  const [eventType, setEventType] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const handleNext = () => {
    if (step === 'TYPE') setStep('DETAILS')
    else if (step === 'DETAILS') {
      setLoading(true)
      // Simula cálculo de impacto / derivação
      setTimeout(() => {
        setStep('IMPACT')
        setLoading(false)
      }, 800)
    }
    else if (step === 'IMPACT') setStep('SUCCESS')
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="bg-zinc-900 border border-zinc-800 rounded-3xl w-full max-w-xl overflow-hidden shadow-2xl"
      >
        {/* Progress Bar */}
        <div className="h-1 bg-zinc-800 w-full">
          <motion.div 
            className="h-full bg-blue-500" 
            animate={{ width: step === 'TYPE' ? '25%' : step === 'DETAILS' ? '50%' : step === 'IMPACT' ? '75%' : '100%' }}
          />
        </div>

        <div className="p-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-xl font-bold">Novo Evento Operacional</h2>
            <button onClick={onClose} className="p-2 hover:bg-zinc-800 rounded-full transition-colors">
              <X className="w-5 h-5 text-zinc-500" />
            </button>
          </div>

          <AnimatePresence mode="wait">
            {step === 'TYPE' && (
              <motion.div 
                key="type"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="grid grid-cols-1 sm:grid-cols-3 gap-4"
              >
                <TypeOption 
                  icon={<Stethoscope className="w-6 h-6 text-blue-400" />} 
                  label="ASO" 
                  selected={eventType === 'ASO'} 
                  onClick={() => { setEventType('ASO'); handleNext(); }} 
                />
                <TypeOption 
                  icon={<ShieldCheck className="w-6 h-6 text-emerald-400" />} 
                  label="Entrega EPI" 
                  selected={eventType === 'EPI'} 
                  onClick={() => { setEventType('EPI'); handleNext(); }} 
                />
                <TypeOption 
                  icon={<GraduationCap className="w-6 h-6 text-purple-400" />} 
                  label="Treinamento" 
                  selected={eventType === 'TRAINING'} 
                  onClick={() => { setEventType('TRAINING'); handleNext(); }} 
                />
              </motion.div>
            )}

            {step === 'DETAILS' && (
              <motion.div 
                key="details"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-semibold text-zinc-500 uppercase">Colaborador</label>
                    <select className="w-full mt-1 bg-zinc-800 border border-zinc-700 p-3 rounded-xl focus:ring-2 ring-blue-500 outline-none">
                      <option>Selecione um colaborador...</option>
                      <option>João da Silva (Recepcionista)</option>
                      <option>Maria Oliveira (Operadora de Máquinas)</option>
                    </select>
                  </div>
                  {eventType === 'ASO' && (
                    <div>
                      <label className="text-xs font-semibold text-zinc-500 uppercase">Tipo de ASO</label>
                      <select className="w-full mt-1 bg-zinc-800 border border-zinc-700 p-3 rounded-xl focus:ring-2 ring-blue-500 outline-none">
                        <option>Admissional</option>
                        <option>Periódico</option>
                        <option>Mudança de Função</option>
                      </select>
                    </div>
                  )}
                </div>

                <div className="flex gap-4 pt-4">
                  <button onClick={() => setStep('TYPE')} className="flex-1 py-3 text-zinc-400 font-medium">Voltar</button>
                  <button 
                    onClick={handleNext} 
                    className="flex-1 py-3 bg-blue-600 hover:bg-blue-500 rounded-xl font-bold flex items-center justify-center gap-2"
                  >
                    {loading ? 'Calculando Impacto...' : 'Continuar'}
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {step === 'IMPACT' && (
              <motion.div 
                key="impact"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="bg-blue-600/10 border border-blue-500/20 p-4 rounded-2xl flex gap-3">
                  <Info className="w-5 h-5 text-blue-400 shrink-0" />
                  <div className="text-sm">
                    <p className="font-bold text-blue-400">Avaliação Técnica do CNS</p>
                    <p className="text-blue-200/70">Baseado no GHE deste colaborador, os seguintes efeitos serão disparados:</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <ImpactRow label="Exames Derivados" value="Audiometria, Espirometria" />
                  <ImpactRow label="Consumo Autorizado" value="R$ 185,00" />
                  <ImpactRow label="Documentos Impactados" value="PPP (Atualização), Prontuário" />
                </div>

                <div className="flex gap-4 pt-4">
                  <button onClick={() => setStep('DETAILS')} className="flex-1 py-3 text-zinc-400 font-medium">Revisar</button>
                  <button 
                    onClick={handleNext} 
                    className="flex-1 py-3 bg-emerald-600 hover:bg-emerald-500 rounded-xl font-bold flex items-center justify-center gap-2"
                  >
                    Confirmar Execução
                    <CheckCircle2 className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {step === 'SUCCESS' && (
              <motion.div 
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8 space-y-4"
              >
                <div className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10 text-emerald-500" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Execução Registrada!</h3>
                  <p className="text-zinc-500">O evento foi amarrado à cadeia técnica e o consumo já foi autorizado.</p>
                </div>
                <button 
                  onClick={onClose} 
                  className="w-full py-4 bg-zinc-800 hover:bg-zinc-700 rounded-2xl font-bold"
                >
                  Fechar Assistente
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  )
}

function TypeOption({ icon, label, selected, onClick }: any) {
  return (
    <button 
      onClick={onClick}
      className={`p-6 border rounded-2xl flex flex-col items-center gap-3 transition-all ${
        selected ? 'bg-zinc-100/5 border-zinc-200' : 'bg-transparent border-zinc-800 hover:border-zinc-700 hover:bg-zinc-800/30'
      }`}
    >
      {icon}
      <span className="font-medium text-sm">{label}</span>
    </button>
  )
}

function ImpactRow({ label, value }: { label: string, value: string }) {
  return (
    <div className="flex justify-between p-3 bg-zinc-800/50 rounded-xl text-sm">
      <span className="text-zinc-400">{label}</span>
      <span className="font-bold text-zinc-200">{value}</span>
    </div>
  )
}
