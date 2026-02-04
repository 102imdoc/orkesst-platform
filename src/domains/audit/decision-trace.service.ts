import prisma from '@/lib/prisma'

/**
 * DecisionTraceService (OP-FORENSIC-V2)
 * Captura a trilha de lógica imutável por trás de decisões de conformidade.
 * Essencial para auditorias e defesa jurídica.
 */
export const DecisionTraceService = {
    /**
     * Registra um snapshot da decisão técnica.
     */
    async captureTrace(entityId: string, authorId: string, decision: any) {
        const trace = {
            id: `trace-${Date.now()}`,
            entityId,
            authorId,
            timestamp: new Date(),
            logicVersion: 'OP-INT-V1',
            context: decision.context || {}, // Snapshot do GHE/EPIs/Docs
            findings: decision.gaps || [],
            recommendations: decision.recommendations || [],
            score: decision.score
        }

        // Em prod, isso seria persistido em uma tabela imutável (AuditLog ou IntelligenceTrace)
        // No mock, vamos usar o prisma proxy se suportar ou apenas logar
        try {
            await (prisma as any).auditLog.create({
                data: {
                    action: 'SST_COMPLIANCE_TRACE',
                    entityType: 'EMPLOYEE',
                    entityId,
                    userId: authorId,
                    metadata: trace
                }
            })
        } catch (error) {
            console.warn('[DecisionTrace] Fallback to console log:', trace)
        }

        return trace
    },

    /**
     * Recupera o histórico de trilhas para uma entidade.
     */
    async getTraceHistory(entityId: string) {
        return await (prisma as any).auditLog.findMany({
            where: {
                entityId,
                action: 'SST_COMPLIANCE_TRACE'
            },
            orderBy: { createdAt: 'desc' }
        })
    }
}
