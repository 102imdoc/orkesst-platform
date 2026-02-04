import prisma from '@/lib/prisma'
import { ServiceType, BillingUnit } from '@prisma/client'

export interface CreateClinicServiceInput {
    name: string
    internalCode?: string
    description?: string
    type: ServiceType

    // Operational Behavior
    requiresEmployee: boolean
    requiresStructure: boolean
    isBatchEnabled: boolean
    generatesDocument: boolean
    requiresFormalConclusion: boolean

    // Financial Behavior
    generatesConsumption: boolean
    billingModel: 'UNITARY' | 'RECURRENT' | 'PER_LIFE' | 'PROJECT'
    logicUnit: BillingUnit

    // Governance
    status: 'ACTIVE' | 'DRAFT' | 'SUSPENDED'
    requiresPriorAuth: boolean
    criticality: number

    // Internal Reference
    basePrice: number
    estimatedMargin: number
}

export const ClinicService = {
    /**
     * Lista todos os serviços do catálogo.
     */
    async listServices(params?: { status?: string; type?: ServiceType }) {
        return await prisma.servicoCatalogo.findMany({
            where: {
                ...(params?.status ? { status: params.status } : {}),
                ...(params?.type ? { type: params.type } : {}),
            },
            orderBy: { name: 'asc' }
        })
    },

    /**
     * Cadastra um novo serviço no DNA operacional da clínica.
     */
    async createService(input: CreateClinicServiceInput) {
        return await prisma.servicoCatalogo.create({
            data: {
                name: input.name,
                internalCode: input.internalCode,
                description: input.description,
                type: input.type,

                requiresEmployee: input.requiresEmployee,
                requiresStructure: input.requiresStructure,
                isBatchEnabled: input.isBatchEnabled,
                generatesDocument: input.generatesDocument,
                requiresFormalConclusion: input.requiresFormalConclusion,

                generatesConsumption: input.generatesConsumption,
                billingModel: input.billingModel,
                logicUnit: input.logicUnit,

                status: input.status,
                requiresPriorAuth: input.requiresPriorAuth,
                criticality: input.criticality,

                basePrice: input.basePrice,
                estimatedMargin: input.estimatedMargin
            }
        })
    },

    /**
     * Busca um serviço específico pelo ID.
     */
    async getById(id: string) {
        return await prisma.servicoCatalogo.findUnique({
            where: { id }
        })
    },

    /**
     * Atualiza o status de um serviço (Suspensão, Ativação).
     */
    async updateStatus(id: string, status: 'ACTIVE' | 'DRAFT' | 'SUSPENDED') {
        return await prisma.servicoCatalogo.update({
            where: { id },
            data: { status }
        })
    }
}
