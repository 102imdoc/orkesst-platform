'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { ShieldPlus, HardHat, FileEdit, AlertCircle, Stethoscope, ChevronRight, Zap, Target, ArrowUpRight } from 'lucide-react'
import { EpiDeliveryModal } from '@/components/modules/operational/EpiDeliveryModal'
import { AsoRequestModal } from '@/components/modules/operational/AsoRequestModal'
import { CatRegistrationModal } from '@/components/modules/operational/CatRegistrationModal'
import { useAccess } from '@/hooks/useAccess'

interface ActionsPanelProps {
    employeeId: string
    employeeName: string
}

export function ActionsPanel({ employeeId, employeeName }: ActionsPanelProps) {
    const { can } = useAccess()
    const [isEpiModalOpen, setIsEpiModalOpen] = useState(false)
    const [isAsoModalOpen, setIsAsoModalOpen] = useState(false)
    const [isCatModalOpen, setIsCatModalOpen] = useState(false)

    const ActionButton = ({ icon: Icon, label, description, color, onClick, variant = 'primary' }: any) => (
        <button 
            onClick={onClick}
            className={`group relative flex items-center justify-between gap-6 p-6 rounded-[2rem] border transition-all duration-500 text-left overflow-hidden ${
                variant === 'primary' 
                ? 'bg-primary/5 border-primary/20 hover:border-primary/50 hover:bg-primary/10' 
                : variant === 'secondary'
                ? 'bg-secondary/5 border-secondary/20 hover:border-secondary/50 hover:bg-secondary/10'
                : 'bg-bg-hover/40 border-border-glass hover:border-white/20 hover:bg-bg-hover/60'
            }`}
        >
            <div className={`absolute top-0 right-0 w-32 h-32 -mr-16 -mt-16 rounded-full opacity-[0.03] transition-all duration-700 group-hover:scale-150 group-hover:opacity-[0.08] ${color === 'primary' ? 'bg-primary' : color === 'secondary' ? 'bg-secondary' : 'bg-white'}`}></div>
            
            <div className="flex items-center gap-6">
                <div className={`p-4 rounded-2xl border transition-all duration-500 shadow-glow group-hover:scale-110 group-hover:rotate-3 ${
                    color === 'primary' 
                    ? 'bg-primary/10 border-primary/30 text-primary' 
                    : color === 'secondary'
                    ? 'bg-secondary/10 border-secondary/30 text-secondary'
                    : 'bg-white/5 border-white/10 text-white'
                }`}>
                    <Icon size={24} />
                </div>
                <div>
                    <h5 className="text-sm font-black text-white uppercase tracking-widest !m-0 group-hover:text-primary transition-colors">{label}</h5>
                    <p className="text-[10px] font-medium text-text-dim uppercase tracking-widest mt-1.5 opacity-60 leading-none">{description}</p>
                </div>
            </div>
            
            <div className="p-2 rounded-xl bg-white/5 border border-white/10 opacity-0 group-hover:opacity-100 transition-all translate-x-4 group-hover:translate-x-0">
                <ArrowUpRight size={16} className="text-white" />
            </div>
        </button>
    )

    return (
        <section className="glass-card !p-8 shadow-glow border-border-glass h-full flex flex-col">
            <header className="flex justify-between items-center mb-10 pb-6 border-b border-border-glass/50">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary/10 rounded-lg border border-primary/20">
                        <ShieldPlus size={18} className="text-primary" />
                    </div>
                    <div>
                        <h4 className="text-sm font-black text-white uppercase tracking-widest !m-0">Menu Tático</h4>
                        <p className="text-[9px] font-black text-text-dim uppercase tracking-widest mt-1">Ferramentas de Governança Ativa</p>
                    </div>
                </div>
                <div className="p-2 bg-bg-hover/50 rounded-lg border border-border-glass">
                    <Target size={14} className="text-text-dim" />
                </div>
            </header>
            
            <div className="flex flex-col gap-4 flex-1">
                {can('VIEW_PCMSO') && (
                    <ActionButton 
                        icon={Stethoscope}
                        label="Novo Protocolo ASO"
                        description="Solicitação Técnica NR-07"
                        color="primary"
                        onClick={() => setIsAsoModalOpen(true)}
                    />
                )}
                
                {can('DELIVER_EPI') && (
                    <ActionButton 
                        icon={HardHat}
                        label="Registrar Entrega EPI"
                        description="Vincular CA NR-06"
                        color="secondary"
                        variant="secondary"
                        onClick={() => setIsEpiModalOpen(true)}
                    />
                )}
                
                {can('REGISTER_CAT') && (
                    <ActionButton 
                        icon={FileEdit}
                        label="Emitir CAT eSocial"
                        description="Evento S-2210 Acidente"
                        color="white"
                        variant="tertiary"
                        onClick={() => setIsCatModalOpen(true)}
                    />
                )}

                <div className="mt-4">
                    <ActionButton 
                        icon={Zap}
                        label="Transição de GHE"
                        description="Reenquadramento Técnico"
                        color="white"
                        variant="tertiary"
                    />
                </div>
            </div>

            <div className="mt-8 p-6 rounded-[2rem] bg-bg-hover/30 border border-border-glass/50 text-[9px] font-black text-text-dim uppercase tracking-[0.2em] leading-relaxed text-center shadow-inner">
                As ações acima disparam gatilhos automáticos para a inteligência de risco e eSocial.
            </div>


            {isEpiModalOpen && (
                <EpiDeliveryModal 
                    employeeId={employeeId} 
                    employeeName={employeeName}
                    onClose={() => setIsEpiModalOpen(false)}
                    onSuccess={() => {
                        setIsEpiModalOpen(false)
                        window.location.reload()
                    }}
                />
            )}

            {isAsoModalOpen && (
                <AsoRequestModal 
                    employeeId={employeeId} 
                    employeeName={employeeName}
                    onClose={() => setIsAsoModalOpen(false)}
                    onSuccess={() => {
                        setIsAsoModalOpen(false)
                        window.location.reload()
                    }}
                />
            )}

            {isCatModalOpen && (
                <CatRegistrationModal 
                    employeeId={employeeId} 
                    employeeName={employeeName}
                    onClose={() => setIsCatModalOpen(false)}
                    onSuccess={() => {
                        setIsCatModalOpen(false)
                        window.location.reload()
                    }}
                />
            )}
        </section>
    )
}
