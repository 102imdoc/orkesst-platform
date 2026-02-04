'use client'

import { useState } from 'react'
import { Command, Cpu, Sparkles, MessageSquare } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { InsightCommandBar } from '@/components/insights/InsightCommandBar'
import { AiInsightCard } from '@/components/insights/AiInsightCard'
import { DocumentSourceViewer } from '@/components/insights/DocumentSourceViewer'

// --- Types (Shared) ---
interface Insight {
    id: string
    title: string
    content: string
    source: {
        docName: string
        section: string
        page: number
        hash: string
    }
    consumption: {
        tokens: number
        impact: string
    }
    category: 'regulatory' | 'operational' | 'safety'
    timestamp: string
}

export default function InsightsPage() {
    const [query, setQuery] = useState('')
    const [isSearching, setIsSearching] = useState(false)
    const [selectedInsight, setSelectedInsight] = useState<Insight | null>(null)
    const [results, setResults] = useState<Insight[]>([])
    
    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault()
        if (!query.trim()) return

        setIsSearching(true)
        setSelectedInsight(null)
        
        // Mocking RAG delay for Phase 27 Demonstration
        setTimeout(() => {
            setResults([
                {
                    id: 'INS-001',
                    title: 'Exposição a Ruído vs. Proteção Existente',
                    content: 'A análise dos PGRs da Unidade Matriz indica que 12 funcionários no setor de Usinagem estão expostos a níveis acima de 85dB. Embora o Protetor Auricular (EPI-004) esteja distribuído, a validade do CA (Certificado de Aprovação) expira em 15 dias, gerando um risco imediato de não-conformidade com a NR-15.',
                    category: 'regulatory',
                    timestamp: 'Agora',
                    source: {
                        docName: 'PGR_Matriz_2026.pdf',
                        section: 'Riscos Físicos / Ruído',
                        page: 42,
                        hash: '0x8f2d...4a12'
                    },
                    consumption: {
                        tokens: 420,
                        impact: 'R$ 0,12'
                    }
                },
                {
                    id: 'INS-002',
                    title: 'Gargalo em Treinamentos NR-35',
                    content: 'Identificamos que 85% dos colaboradores em campo possuem certificados de Trabalho em Altura (NR-35) que vencem no próximo trimestre. A capacidade atual da agenda Pro está 95% comprometida, sugerindo a necessidade de abertura de turmas extras para evitar paralisações operacionais.',
                    category: 'operational',
                    timestamp: '2 min atrás',
                    source: {
                        docName: 'Matriz_Treinamentos_V1.xlsx',
                        section: 'Dashboard de Validade',
                        page: 1,
                        hash: '0x3c9a...9e77'
                    },
                    consumption: {
                        tokens: 280,
                        impact: 'R$ 0,08'
                    }
                },
                {
                    id: 'INS-003',
                    title: 'Inconsistência S-2220 (eSocial)',
                    content: 'Detectamos 5 ASOs realizados na última semana que ainda não possuem o evento S-2220 transmitido ao governo. O prazo legal de 15 dias para o envio encerra em 48 horas. Recomenda-se a geração imediata do XML forense.',
                    category: 'regulatory',
                    timestamp: '10 min atrás',
                    source: {
                        docName: 'Transmissões_eSocial_Log.json',
                        section: 'Queue / Pending',
                        page: 12,
                        hash: '0xb5e1...11d0'
                    },
                    consumption: {
                        tokens: 150,
                        impact: 'R$ 0,04'
                    }
                }
            ])
            setIsSearching(false)
        }, 1500)
    }

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    }

    return (
        <div className="flex flex-col min-h-screen bg-bg-main relative overflow-hidden">
            {/* Background Aesthetic */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-primary/5 blur-[120px] rounded-full -z-10 pointer-events-none"></div>
            
            <div className="flex flex-col gap-10 p-8 max-w-[1400px] mx-auto w-full pb-24 relative z-10 transition-all duration-500">
                
                {/* Header Section */}
                <header className="flex flex-col items-center text-center gap-6 mt-12 mb-10">
                    <motion.div 
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="p-4 bg-primary/10 rounded-3xl border border-primary/20 shadow-glow-primary/20 mb-4"
                    >
                        <Command size={32} className="text-primary" />
                    </motion.div>
                    
                    <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.1 }}
                    >
                        <h1 className="text-6xl font-black text-white tracking-tighter !m-0">
                            Orkesst Insight <span className="gradient-text">Engine</span>
                        </h1>
                        <p className="text-[12px] font-black text-text-dim uppercase tracking-[0.4em] mt-6 flex items-center justify-center gap-4">
                            <span className="w-2 h-2 rounded-full bg-secondary shadow-glow-secondary animate-pulse"></span>
                            Semantic Search & Regulatory Intelligence (NRs / PGR / eSocial)
                        </p>
                    </motion.div>
                </header>

                <InsightCommandBar 
                    query={query}
                    setQuery={setQuery}
                    onSearch={handleSearch}
                    isSearching={isSearching}
                />

                {/* Results Section */}
                <div className={`grid gap-10 transition-all duration-700 ${selectedInsight ? 'grid-cols-1 lg:grid-cols-[1fr,450px]' : 'grid-cols-1'}`}>
                    
                    {/* Main Feed */}
                    <main className="flex flex-col gap-8">
                        {isSearching ? (
                            <div className="flex flex-col items-center justify-center py-24 gap-6">
                                <div className="relative">
                                    <div className="absolute inset-0 bg-primary blur-3xl opacity-20 animate-pulse"></div>
                                    <Sparkles size={64} className="text-primary animate-bounce" />
                                </div>
                                <div className="text-center">
                                    <h3 className="text-xl font-black text-white uppercase tracking-tighter mb-2">Processando Conhecimento Regulatório</h3>
                                    <p className="text-[10px] font-black text-text-dim uppercase tracking-[0.2em] animate-pulse">Recuperando fragmentos de documentos (RAG)...</p>
                                </div>
                            </div>
                        ) : results.length > 0 ? (
                            <motion.div 
                                variants={containerVariants}
                                initial="hidden"
                                animate="visible"
                                className="flex flex-col gap-6"
                            >
                                <div className="flex items-center justify-between mb-4">
                                    <span className="label-caps !text-[11px] font-black">{results.length} Insights Forenses Localizados</span>
                                    <div className="flex items-center gap-4 text-[10px] font-black text-text-dim uppercase tracking-widest">
                                        Filtrar por: <span className="text-white cursor-pointer hover:text-primary">Todos</span>
                                    </div>
                                </div>

                                {results.map((insight) => (
                                    <AiInsightCard 
                                        key={insight.id}
                                        insight={insight}
                                        isSelected={selectedInsight?.id === insight.id}
                                        onClick={() => setSelectedInsight(insight)}
                                    />
                                ))}
                            </motion.div>
                        ) : (
                            <div className="flex flex-col items-center justify-center py-32 opacity-20 grayscale scale-90 transition-all hover:grayscale-0 hover:opacity-100 duration-1000">
                                <MessageSquare size={80} className="mb-6" />
                                <p className="label-caps !text-lg text-center">Inicie uma pesquisa para extrair inteligência</p>
                            </div>
                        )}
                    </main>

                    {/* Context Side Panel (Explainability) */}
                    <AnimatePresence>
                        {selectedInsight && (
                            <DocumentSourceViewer 
                                insight={selectedInsight}
                                onClose={() => setSelectedInsight(null)}
                            />
                        )}
                    </AnimatePresence>
                </div>
            </div>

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
