import prisma from '@/lib/prisma'
import { AuditService } from '@/domains/audit/audit.service'

/**
 * Serviço de Domínio para Gestão de Exames e Protocolos (NR-07).
 */
export const ExamService = {
    /**
     * Identifica todos os exames exigidos para um colaborador com base na sua alocação atual.
     */
    async getRequiredExams(employeeId: string) {
        // 1. Obter o colaborador e sua alocação de GHE atual
        const employee = await (prisma as any).employee.findUnique({
            where: { id: employeeId },
            include: {
                employmentHistory: {
                    where: { status: 'ACTIVE' },
                    orderBy: { startDate: 'desc' },
                    take: 1
                }
            }
        })

        if (!employee || !employee.employmentHistory[0]?.gheId) {
            return []
        }

        const gheId = employee.employmentHistory[0].gheId

        // 2. Buscar serviços aplicados ao GHE que sejam do tipo EXAM ou ASO
        const appliedServices = await (prisma as any).servicoAplicado.findMany({
            where: {
                targetType: 'GHE',
                targetId: gheId,
                servicoCatalogo: {
                    type: { in: ['EXAM', 'ASO'] }
                }
            },
            include: {
                servicoCatalogo: true
            }
        })

        return appliedServices.map((s: any) => ({
            id: s.servicoCatalogo.id,
            name: s.servicoCatalogo.name,
            type: s.servicoCatalogo.type,
            rules: s.rules
        }))
    },

    /**
     * Gera um Protocolo de Exames (Encaminhamento) formalizado.
     */
    async generateProtocol(employeeId: string, authorId: string) {
        const exams = await this.getRequiredExams(employeeId)
        
        if (exams.length === 0) {
            throw new Error('Nenhum exame pendente ou configurado para o GHE deste colaborador.')
        }

        // Criar Evento Operacional de Protocolo
        const event = await (prisma as any).operationalEvent.create({
            data: {
                type: 'EXAM_PROTOCOL',
                employeeId,
                eventDate: new Date(),
                authorId,
                status: 'COMPLETED',
                metadata: {
                    exams,
                    generatedAt: new Date().toISOString(),
                    instructions: 'Trabalhador deve comparecer à clínica conveniada portando este protocolo e documento oficial com foto.'
                }
            }
        })

        await AuditService.logAction({
            authorId,
            category: 'OPERATIONAL',
            action: 'GENERATE_EXAM_PROTOCOL',
            entityType: 'OperationalEvent',
            entityId: event.id,
            nextState: event
        })

        return event
    }
}
