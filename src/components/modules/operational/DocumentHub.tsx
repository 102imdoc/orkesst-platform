'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  FileText, 
  Plus, 
  History, 
  CheckCircle2, 
  AlertCircle, 
  Clock,
  ArrowRightLeft,
  Search,
  Download,
  Eye
} from 'lucide-react'

/**
 * DocumentHub (OP-6.6)
 * O centro de prova legal do Orkesst.
 */
export default function DocumentHub() {
  const [selectedType, setSelectedType] = useState('ALL')

  return (
    <div className="p-8 space-y-8 bg-black min-h-screen text-white">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
            Central de Provas (OP-6)
          </h1>
          <p className="text-zinc-400">Gestão de Documentos SST e Versionamento Forense</p>
        </div>
        <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 px-6 py-3 rounded-2xl font-bold transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-blue-500/20">
          <Plus className="w-5 h-5" />
          Gerar Novo Documento
        </button>
      </header>

      {/* Filtros e Busca */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-center bg-zinc-900/50 p-4 rounded-2xl border border-zinc-800">
        <div className="flex gap-2">
          {['ALL', 'PGR', 'PCMSO', 'LTCAT', 'PPP'].map(type => (
            <button 
              key={type}
              onClick={() => setSelectedType(type)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                selectedType === type ? 'bg-zinc-100 text-black' : 'text-zinc-500 hover:bg-zinc-800'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
          <input 
            type="text" 
            placeholder="Buscar por unidade ou data..." 
            className="w-full pl-10 pr-4 py-2 bg-zinc-800 border border-zinc-700 rounded-xl text-sm outline-none focus:ring-2 ring-blue-500 transition-all"
          />
        </div>
      </div>

      {/* Grid de Documentos */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        <DocumentCard 
          type="PGR" 
          unidade="Unidade Matriz - São Paulo" 
          version="2.4.0" 
          status="ACTIVE" 
          lastChange="Alteração de Riscos no GHE-Produção"
          date="25 Out, 2025"
        />
        <DocumentCard 
          type="PCMSO" 
          unidade="Unidade Matriz - São Paulo" 
          version="1.1.2" 
          status="OUTDATED" 
          lastChange="Novos exames derivados pelo SENTINELA"
          date="10 Out, 2025"
        />
        <DocumentCard 
          type="LTCAT" 
          unidade="Unidade Matriz - São Paulo" 
          version="1.0.0" 
          status="ACTIVE" 
          lastChange="Emissão Inicial"
          date="01 Set, 2025"
        />
      </div>

      {/* Histórico Recente de Versões */}
      <section className="bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden shadow-2xl">
        <div className="p-6 border-b border-zinc-800 flex items-center justify-between">
          <h2 className="text-xl font-bold flex items-center gap-3">
            <History className="w-6 h-6 text-zinc-400" />
            Linha do Tempo Documental
          </h2>
          <button className="text-sm font-bold text-blue-400 hover:underline">Ver Histórico Completo</button>
        </div>
        <div className="divide-y divide-zinc-800">
          <HistoryRow 
            doc="PGR - Versão 2.4.0" 
            action="Publicação" 
            author="Eng. Roberto Silva" 
            date="Hoje, 14:20" 
            reason="Ajuste de GHE Assistido por IA"
          />
          <HistoryRow 
            doc="PPP - João da Silva" 
            action="Atualização Automática" 
            author="Sistema (Sentinela)" 
            date="Ontem, 09:15" 
            reason="ASO Periódico Registrado"
          />
          <HistoryRow 
            doc="PCMSO - Versão 1.1.2" 
            action="Congelamento" 
            author="Dr. Marcos Lima" 
            date="20 Out, 2025" 
            reason="Fechamento de Ciclo Anual"
          />
        </div>
      </section>
    </div>
  )
}

function DocumentCard({ type, unidade, version, status, lastChange, date }: any) {
  const isOutdated = status === 'OUTDATED'

  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 relative group overflow-hidden"
    >
      <div className={`absolute top-0 right-0 px-4 py-1 text-[10px] font-bold rounded-bl-xl ${
        isOutdated ? 'bg-orange-500/20 text-orange-400' : 'bg-emerald-500/20 text-emerald-400'
      }`}>
        {status}
      </div>

      <div className="flex items-start gap-4 mb-6">
        <div className={`p-4 rounded-2xl ${isOutdated ? 'bg-orange-600/10' : 'bg-blue-600/10'}`}>
          <FileText className={`w-8 h-8 ${isOutdated ? 'text-orange-400' : 'text-blue-400'}`} />
        </div>
        <div>
          <h3 className="text-2xl font-black">{type}</h3>
          <p className="text-zinc-500 text-sm font-medium">{unidade}</p>
        </div>
      </div>

      <div className="space-y-4 mb-8">
        <div className="flex justify-between items-center text-sm">
          <span className="text-zinc-500">Versão Atual</span>
          <span className="font-mono font-bold text-zinc-300">v{version}</span>
        </div>
        <div className="flex justify-between items-center text-sm">
          <span className="text-zinc-500">Última Atualização</span>
          <span className="font-bold text-zinc-300">{date}</span>
        </div>
        <div className="p-3 bg-zinc-800/30 rounded-xl border border-zinc-800 mt-2">
          <p className="text-[10px] text-zinc-600 font-bold uppercase mb-1">Motivo da Alteração</p>
          <p className="text-xs text-zinc-400 line-clamp-1 italic">{lastChange}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <button className="flex items-center justify-center gap-2 bg-zinc-800 hover:bg-zinc-700 py-3 rounded-xl text-sm font-bold transition-colors">
          <Eye className="w-4 h-4" />
          Ver
        </button>
        <button className="flex items-center justify-center gap-2 bg-zinc-100 hover:bg-white text-black py-3 rounded-xl text-sm font-bold transition-colors">
          <Download className="w-4 h-4" />
          Baixar
        </button>
      </div>

      {isOutdated && (
        <div className="mt-4 flex items-center gap-2 text-[10px] text-orange-400 font-bold animate-pulse">
          <AlertCircle className="w-3 h-3" />
          ATUALIZAÇÃO RECOMENDADA PELO SENTINELA
        </div>
      )}
    </motion.div>
  )
}

function HistoryRow({ doc, action, author, date, reason }: any) {
  return (
    <div className="p-4 flex flex-col sm:flex-row items-center gap-4 hover:bg-zinc-800/20 transition-colors group">
      <div className="w-10 h-10 bg-zinc-800 rounded-full flex items-center justify-center shrink-0 border border-zinc-700">
        <Clock className="w-5 h-5 text-zinc-500" />
      </div>
      <div className="flex-1 text-center sm:text-left">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-bold">{doc}</span>
          <span className="text-xs px-2 py-0.5 bg-zinc-800 text-zinc-400 rounded uppercase font-bold tracking-tighter">{action}</span>
        </div>
        <p className="text-xs text-zinc-500 mt-1">Por {author} — <span className="italic">"{reason}"</span></p>
      </div>
      <div className="text-[10px] font-mono text-zinc-600">
        {date}
      </div>
      <button className="p-2 opacity-0 group-hover:opacity-100 hover:bg-zinc-700 rounded-lg transition-all">
        <ArrowRightLeft className="w-4 h-4 text-blue-400" />
      </button>
    </div>
  )
}
