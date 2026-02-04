import prisma from '@/lib/prisma'
import { AuditService } from '@/domains/audit/audit.service'

/**
 * Serviço de Gestão de EPI (OP-8).
 * Governança técnica de entrega e conformidade.
 */
export const EpiService = {
    /**
     * Cadastra um novo EPI no catálogo técnico.
     */
    async createEpi(data: {
        name: string;
        ca: string;
        manufacturer?: string;
        protectionType?: string;
        caValidity?: string;
        lifeDays?: number;
    }) {
        return (prisma as any).epiCatalog.create({
            data: {
                ...data,
                caValidity: data.caValidity ? new Date(data.caValidity) : null
            }
        })
    },

    /**
     * Registra a entrega de um EPI para um colaborador.
     */
    async registerDelivery(data: {
        employeeId: string;
        epiId: string;
        deliveryDate: string;
        signatureData?: string;
        authorId: string;
    }) {
        const epi = await (prisma as any).epiCatalog.findUnique({
            where: { id: data.epiId }
        })

        if (!epi) throw new Error('EPI não encontrado no catálogo.')

        // Calcula validade da entrega baseada na vida útil do equipamento
        const deliveryDate = new Date(data.deliveryDate)
        const expiryDate = epi.lifeDays ? new Date(deliveryDate.getTime() + epi.lifeDays * 24 * 60 * 60 * 1000) : null

        const delivery = await (prisma as any).epiDelivery.create({
            data: {
                employeeId: data.employeeId,
                epiId: data.epiId,
                deliveryDate,
                expiryDate,
                signatureData: data.signatureData,
                authorId: data.authorId
            }
        })

        // Log de Auditoria
        await AuditService.logAction({
            authorId: data.authorId,
            category: 'OPERATIONAL',
            action: 'EPI_DELIVERY',
            entityType: 'Employee',
            entityId: data.employeeId,
            nextState: delivery
        })

        return delivery
    },

    /**
     * Vincula um EPI como obrigatório para um GHE.
     */
    async requireEpiForGHE(gheId: string, epiId: string, mandatory: boolean = true) {
        return (prisma as any).epiRequirement.create({
            data: { gheId, epiId, mandatory }
        })
    },

    /**
     * Lista a situação de EPIs de um trabalhador vs exigências do GHE.
     */
    async getEmployeeEpiStatus(employeeId: string) {
        const employee = await (prisma as any).employee.findUnique({
            where: { id: employeeId },
            include: {
                history: {
                    where: { status: 'ACTIVE' },
                    orderBy: { startDate: 'desc' },
                    take: 1,
                    include: {
                        ghe: {
                            include: {
                                epiRequirements: {
                                    include: { epiCatalog: true }
                                }
                            }
                        }
                    }
                },
                epiDeliveries: {
                    include: { epiCatalog: true },
                    orderBy: { deliveryDate: 'desc' }
                }
            }
        })

        if (!employee) return null

        const currentGHE = employee.history[0]?.ghe
        const requirements = currentGHE?.epiRequirements || []

        // Verifica conformidade de cada exigência
        const compliance = requirements.map((req: any) => {
            const lastDelivery = employee.epiDeliveries.find((d: any) => d.epiId === req.epiId)
            const isExpired = lastDelivery?.expiryDate ? new Date() > new Date(lastDelivery.expiryDate) : false

            return {
                epiName: req.epiCatalog.name,
                ca: req.epiCatalog.ca,
                mandatory: req.mandatory,
                lastDeliveryDate: lastDelivery?.deliveryDate,
                expiryDate: lastDelivery?.expiryDate,
                status: !lastDelivery ? 'PENDING' : isExpired ? 'EXPIRED' : 'VALID'
            }
        })

        return {
            employeeName: employee.name,
            gheName: currentGHE?.name,
            compliance
        }
    }
}
