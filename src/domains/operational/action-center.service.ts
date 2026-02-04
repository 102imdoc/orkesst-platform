import prisma from '@/lib/prisma'
import { CausalAnalysisService } from './causal-analysis.service'
import { AuditService } from '@/domains/audit/audit.service'

/**
 * ActionCenterService (LEGAL-WORKFLOW-V1)
 * Centraliza a orquestração de ações de conformidade em larga escala.
 */
export const ActionCenterService = {
    /**
     * Agrega todos os gaps críticos e altos da plataforma. (Simulado)
     */
    async getGlobalPendingActions() {
        // Em produção, isso faria um scan real ou consumiria um cache/tabela de gaps
        // Aqui, para o MVP Modernization, vamos simular a agregação de alguns colaboradores
        const employees = await (prisma as any).employee.findMany({
            take: 20,
            include: { empresaCliente: true }
        })

        const globalActions: any[] = []

        for (const emp of employees) {
            const analysis = await CausalAnalysisService.analyzeComplianceGaps(emp.id, 'SYSTEM_SCAN')
            
            const recommendations = 'recommendations' in analysis ? analysis.recommendations : []
            
            analysis.gaps.forEach(gap => {
                globalActions.push({
                    id: `GAP-${emp.id}-${gap.type}-${Date.now()}`,
                    employeeId: emp.id,
                    employeeName: emp.name,
                    company: emp.empresaCliente.name,
                    type: gap.type,
                    severity: gap.severity,
                    message: gap.message,
                    risk: gap.risk,
                    recommendedAction: recommendations[0] || 'Validar conformidade'
                })
            })
        }

        // Ordenar por severidade (Critical -> High)
        return globalActions.sort((a, b) => {
            const priority: any = { 'CRITICAL': 0, 'HIGH': 1, 'MEDIUM': 2 }
            return priority[a.severity] - priority[b.severity]
        })
    },

    /**
     * Resolve ações em massa (Bulk Action).
     */
    async resolveActionsBulk(actionIds: string[], authorId: string) {
        // Lógica de resolução (ex: disparar agendamento de exames ou protocolos)
        // Aqui simulamos o registro na auditoria
        await AuditService.logAction({
            authorId,
            category: 'LEGAL',
            action: 'BULK_RESOLVE_COMPLIANCE_GAPS',
            entityType: 'System',
            entityId: 'GLOBAL_ACTION_CENTER',
            metadata: { 
                actionCount: actionIds.length,
                timestamp: new Date()
            }
        })

        return { success: true, resolved: actionIds.length }
    }
}
