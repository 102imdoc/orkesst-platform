'use client'

import { motion } from 'framer-motion'
import { HeaderIdentity } from './HeaderIdentity'
import { StatusPills } from './StatusPills'
import { AlertsPanel } from './AlertsPanel'
import { OperationalContext } from './OperationalContext'
import { RiskPanel } from './RiskPanel'
import { ExamsPanel } from './ExamsPanel'
import { EpiPanel } from './EpiPanel'
import { DocumentsPanel } from './DocumentsPanel'
import { Timeline } from './Timeline'
import { ActionsPanel } from './ActionsPanel'
import { AiInsightCard } from '@/components/modules/ai/AiInsightCard'

interface CockpitDashboardProps {
    employeeId: string
    data: any
}

export function CockpitDashboard({ employeeId, data }: CockpitDashboardProps) {
    // Framer Motion Variants - Refined for "System Scan" effect
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1, delayChildren: 0.3 }
        }
    }

    const itemVariants = {
        hidden: { opacity: 0, y: 20, filter: 'blur(10px)' },
        visible: { 
            opacity: 1, 
            y: 0,
            filter: 'blur(0px)',
            transition: { type: 'spring', stiffness: 80, damping: 20 } as const
        }
    }

    return (
        <motion.div 
            initial="hidden" 
            animate="visible" 
            variants={containerVariants}
            className="flex flex-col gap-10 cockpit-wrapper"
        >
            {/* Layer 1: Identidade Executiva */}
            <motion.div variants={itemVariants}>
                <HeaderIdentity employee={data.employee} />
            </motion.div>

            {/* Layer 2: Status Grid - Alta Densidade */}
            <motion.div variants={itemVariants}>
                <StatusPills status={data.status} />
            </motion.div>

            <div className="dashboard-grid lg:!grid-cols-[8fr,4fr] !gap-10">
                <div className="flex flex-col gap-10 overflow-hidden">
                    {/* Layer 2.5: AI Forensic Insights */}
                    <motion.div variants={itemVariants}>
                        <AiInsightCard insights={data.aiInsights} />
                    </motion.div>

                    {/* Layer 3: Alertas Críticos */}
                    <motion.div variants={itemVariants}>
                        <AlertsPanel alerts={data.alerts} />
                    </motion.div>

                    {/* Layer 5: Riscos PGR / Agentes */}
                    <motion.div variants={itemVariants}>
                        <RiskPanel risks={data.risks} />
                    </motion.div>

                    {/* Layer 6: PCMSO / Saúde */}
                    <motion.div variants={itemVariants}>
                        <ExamsPanel exams={data.health.exams} />
                    </motion.div>

                    {/* Layer 7: Proteção Individual / EPI */}
                    <motion.div variants={itemVariants}>
                        <EpiPanel evidence={data.evidence} />
                    </motion.div>

                    {/* Layer 4: Contexto Operacional & Estrutura */}
                    <motion.div variants={itemVariants}>
                        <OperationalContext data={data.structure} />
                    </motion.div>

                    {/* Layer 8: Documentação & Auditoria */}
                    <motion.div variants={itemVariants}>
                        <DocumentsPanel documents={data.documents} />
                    </motion.div>
                </div>

                <aside className="flex flex-col gap-10">
                    {/* Layer 10: Menu Tático (Sticky Behavior via CSS) */}
                    <motion.div variants={itemVariants} className="sticky top-44 z-40">
                        <ActionsPanel employeeId={employeeId} employeeName={data.employee.name} />
                    </motion.div>

                    {/* Layer 9: Timeline Forense */}
                    <motion.div variants={itemVariants}>
                        <Timeline events={data.timeline} />
                    </motion.div>
                </aside>
            </div>
        </motion.div>
    )
}
