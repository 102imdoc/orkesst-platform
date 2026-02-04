import prisma from '@/lib/prisma'
import { AuthorizationService } from '@/domains/authorization/authorization.service'

export interface RegisterConsumptionInput {
    contratoId: string
    servicoCatalogoId: string
    userId: string
    externalRefId?: string // Identificador para idempotência (evita cobrança duplicada)
    metadata?: any
}

export const BillingService = {
    /**
     * Registra um consumo, garantindo que ele passe pelo firewall de autorização.
     */
    registerConsumption: async (input: RegisterConsumptionInput) => {
        console.log(`[BillingService] Registering consumption for Contract ${input.contratoId}`);

        // 0. [Idempotency] Verifica se o evento já existe
        if (input.externalRefId) {
            const existing = await (prisma as any).consumptionEvent.findUnique({
                where: { externalRefId: input.externalRefId }
            });

            if (existing) {
                console.log(`[BillingService] Idempotency Hit: Event ${existing.id} already exists for ref ${input.externalRefId}`);
                return existing;
            }
        }

        // 1. [A1] Autorização (Firewall)
        const auth = await AuthorizationService.authorizeConsumption({
            contratoId: input.contratoId,
            servicoCatalogoId: input.servicoCatalogoId, userId: input.userId
        })

        if (!auth.allowed) {
            console.warn(`[BillingService] Consumption Rejected: ${auth.reason}`);
            // Persiste o evento como 'REJECTED' para trilha forense
            return (prisma as any).consumptionEvent.create({
                data: {
                    contratoId: input.contratoId,
                    servicoCatalogoId: input.servicoCatalogoId, userId: input.userId,
                    status: 'REJECTED',
                    auditReason: auth.reason,
                    externalRefId: input.externalRefId, // Mantém o registro mesmo se rejeitado
                    metadata: input.metadata || {}
                }
            })
        }

        // 2. [A2] Registro de Consumo Atômico
        return prisma.$transaction(async (tx: any) => {
            const event = await tx.consumptionEvent.create({
                data: {
                    contratoId: input.contratoId,
                    servicoCatalogoId: input.servicoCatalogoId, userId: input.userId,
                    contratoVersionId: auth.contratoVersionId,
                    servicoContratadoId: auth.servicoContratadoId,
                    status: 'AUTHORIZED',
                    operationalOccurredAt: new Date(),
                    externalRefId: input.externalRefId,
                    metadata: input.metadata || {}
                }
            })

            return event
        })
    }
}
