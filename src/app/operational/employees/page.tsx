'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { EmployeeDashboard } from '@/components/modules/operational/EmployeeDashboard'
import { EmployeeForm } from '@/components/modules/operational/EmployeeForm'
import { ChevronLeft, Users, UserPlus, Fingerprint } from 'lucide-react'

export default function EmployeesPage() {
    const router = useRouter()
    const [view, setView] = useState<'DASHBOARD' | 'ADMIT'>('DASHBOARD')

    // Mock companyId 
    const companyId = 'company-1'

    return (
        <div className="employees-page p-8 max-w-[1700px] mx-auto animate-in">
            <header className="page-header flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-8 pb-10 border-b border-border-glass">
                <div className="header-left">
                    <AnimatePresence mode="wait">
                        {view !== 'DASHBOARD' && (
                            <motion.button 
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -10 }}
                                className="flex items-center gap-2 text-text-dim hover:text-secondary font-bold text-xs uppercase tracking-widest mb-6 transition-colors group"
                                onClick={() => setView('DASHBOARD')}
                            >
                                <ChevronLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> 
                                Voltar ao Painel
                            </motion.button>
                        )}
                    </AnimatePresence>
                    
                    <div className="flex items-center gap-3 mb-3">
                        <div className="p-2 bg-primary-glow/20 rounded-lg border border-primary/20">
                            <Fingerprint className="text-primary" size={20} />
                        </div>
                        <span className="label-caps !text-primary">Human Assets & Governance</span>
                    </div>
                    
                    <h1 className="text-5xl font-black gradient-text tracking-tighter !m-0">
                        {view === 'DASHBOARD' ? 'Gestão de Vidas' : 'Nova Admissão'}
                    </h1>
                    <p className="text-text-muted mt-3 max-w-xl font-medium">
                        {view === 'DASHBOARD' 
                            ? 'Controle histórico, técnico e documental da força de trabalho. Sincronização em tempo real com o eSocial.' 
                            : 'Inicie o fluxo de admissão técnica. O sistema disparará automaticamente as inteligências de GHE e GHEAdvisor.'}
                    </p>
                </div>

                <div className="header-actions flex gap-4 w-full md:w-auto">
                    {view === 'DASHBOARD' && (
                        <button 
                            className="btn-base btn-primary-glow px-8 py-4 !rounded-2xl shadow-glow-primary flex items-center gap-3"
                            onClick={() => setView('ADMIT')}
                        >
                            <UserPlus size={18} /> Admitir Colaborador
                        </button>
                    )}
                </div>
            </header>

            <main className="page-content">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={view}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3, ease: 'easeOut' }}
                    >
                        {view === 'DASHBOARD' ? (
                            <EmployeeDashboard
                                empresaId={companyId}
                                onAddEmployee={() => setView('ADMIT')}
                                onViewEmployee={(emp) => {
                                    router.push(`/operational/employees/${emp.id}`)
                                }}
                            />
                        ) : (
                            <div className="flex justify-center pt-8">
                                <EmployeeForm
                                    empresaId={companyId}
                                    onClose={() => setView('DASHBOARD')}
                                    onSuccess={() => setView('DASHBOARD')}
                                />
                            </div>
                        )}
                    </motion.div>
                </AnimatePresence>
            </main>
        </div>
    )
}
