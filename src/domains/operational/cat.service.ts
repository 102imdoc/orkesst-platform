import prisma from '@/lib/prisma'
import { AuditService } from '@/domains/audit/audit.service'
import { AlertService } from '@/domains/billing/alert.service'

/**
 * Serviço de Gestão de CAT (S-2210).
 * Foco em conformidade legal e resposta rápida a acidentes.
 */
export const CatService = {
    /**
     * Registra uma nova CAT (Comunicação de Acidente de Trabalho).
     */
    async registerCat(data: {
        employeeId: string;
        occurrenceDate: string;
        type: 'TYPICAL' | 'TRAJETO' | 'DISEASE';
        severity: 'LEVE' | 'MODERADA' | 'GRAVE' | 'OBITO';
        cid?: string;
        bodyPart?: string;
        agent?: string;
        description?: string;
        authorId: string;
    }) {
        // 1. Criar o registro da lesão/acidente
        const injury = await (prisma as any).occupationInjury.create({
            data: {
                employeeId: data.employeeId,
                occurrenceDate: new Date(data.occurrenceDate),
                type: data.type,
                severity: data.severity,
                cid: data.cid,
                bodyPart: data.bodyPart,
                agent: data.agent,
                description: data.description,
                authorId: data.authorId
            }
        })

        // 2. Gerar número de protocolo (Simulado S-2210)
        const catNumber = `S2210-${Date.now()}-${Math.floor(Math.random()*1000)}`
        await (prisma as any).occupationInjury.update({
            where: { id: injury.id },
            data: { catNumber }
        })

        // 3. Registrar Evento Operacional para Rastreabilidade
        const event = await (prisma as any).operationalEvent.create({
            data: {
                type: 'CAT_REGISTERED',
                employeeId: data.employeeId,
                eventDate: new Date(data.occurrenceDate),
                authorId: data.authorId,
                status: 'COMPLETED',
                metadata: {
                    injuryId: injury.id,
                    catNumber,
                    type: data.type,
                    severity: data.severity
                }
            }
        })

        // 4. Alertar Governança (Alta Criticidade)
        await (AlertService as any).create({
            empresaClienteId: 'SYSTEM',
            severity: data.severity === 'GRAVE' || data.severity === 'OBITO' ? 'CRITICAL' : 'HIGH',
            title: `🚩 CAT Registrada: ${data.type}`,
            message: `Acidente de trabalho registrado para o colaborador. Protocolo: ${catNumber}`,
            metadata: { injuryId: injury.id, employeeId: data.employeeId }
        })

        // 5. Log de Auditoria
        await AuditService.logAction({
            authorId: data.authorId,
            category: 'OPERATIONAL',
            action: 'CAT_REGISTERED',
            entityType: 'OccupationInjury',
            entityId: injury.id,
            nextState: { ...injury, catNumber }
        })

        return { injury: { ...injury, catNumber }, event }
    },

    /**
     * Busca todas as CATs de um trabalhador.
     */
    async getEmployeeInjuries(employeeId: string) {
        return (prisma as any).occupationInjury.findMany({
            where: { employeeId },
            orderBy: { occurrenceDate: 'desc' }
        })
    }
}
