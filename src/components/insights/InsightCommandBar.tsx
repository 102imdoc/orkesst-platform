'use client'

import { Search, Cpu, ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'

interface InsightCommandBarProps {
    query: string
    setQuery: (query: string) => void
    onSearch: (e: React.FormEvent) => void
    isSearching: boolean
}

const suggestions = ['Risco de ruído na matriz', 'Pendências NR-35', 'Inconsistências eSocial']

export function InsightCommandBar({ query, setQuery, onSearch, isSearching }: InsightCommandBarProps) {
    return (
        <section className="max-w-3xl mx-auto w-full mb-12">
            <form onSubmit={onSearch} className="relative group">
                <div className="absolute inset-0 bg-primary/10 blur-2xl rounded-full opacity-0 group-focus-within:opacity-100 transition-opacity duration-700"></div>
                <div className="relative glass-card !p-2 !rounded-[2rem] border-white/10 shadow-forensic flex items-center gap-4 group-focus-within:border-primary/40 transition-all">
                    <div className="pl-6 pointer-events-none">
                        <Search size={22} className="text-text-dim group-focus-within:text-primary transition-colors" />
                    </div>
                    <input 
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Pergunte sobre riscos, conformidade ou ativos de SST..."
                        className="flex-1 bg-transparent border-none outline-none py-6 text-xl font-bold text-white placeholder:text-text-dim/40"
                    />
                    <button 
                        type="submit"
                        disabled={isSearching}
                        className="mr-3 p-4 bg-primary text-white rounded-2xl hover:scale-105 transition-all shadow-glow-primary active:scale-95 disabled:opacity-50 disabled:grayscale"
                    >
                        {isSearching ? <Cpu size={20} className="animate-spin" /> : <ArrowRight size={20} />}
                    </button>
                </div>
                
                {/* Prompt Suggestions */}
                <div className="flex flex-wrap justify-center gap-3 mt-6">
                    {suggestions.map((suggestion) => (
                        <button 
                            key={suggestion}
                            type="button"
                            onClick={() => setQuery(suggestion)}
                            className="px-4 py-2 bg-white/5 border border-border-glass rounded-xl text-[10px] font-black uppercase tracking-widest text-text-muted hover:bg-white/10 hover:border-primary/30 hover:text-white transition-all"
                        >
                            {suggestion}
                        </button>
                    ))}
                </div>
            </form>
        </section>
    )
}
