import prisma from '@/lib/prisma';
import type { CreateContractInput, AddServiceInput } from './types';

/**
 */
export const ContractsService = {
    createContract: async (input: CreateContractInput) => {
        return (prisma as any).$transaction(async (tx: any) => {
            const contract = await tx.contrato.create({
                data: {
                    empresaClienteId: input.empresaClienteId,
                    name: input.name,
                    status: 'DRAFT',
                },
            })
            const version = await tx.contratoVersion.create({
                data: {
                    contratoId: contract.id,
                    versionNumber: 1,
                    billingCycleDay: input.billingCycleDay,
                    readjustmentDate: input.readjustmentDate,
                    totalFinancialLimit: input.totalFinancialLimit,
                    validFrom: new Date(),
                },
            })
            return tx.contrato.update({
                where: { id: contract.id },
                data: { currentVersionId: version.id },
                include: { versions: true },
            })
        })
    },
    addServiceToContract: async (input: AddServiceInput) => {
        const contract = await (prisma as any).contrato.findUnique({
            where: { id: input.contratoId },
            select: { currentVersionId: true },
        })
        if (!contract?.currentVersionId) {
            throw new Error('Contrato não possui uma versão ativa.')
        }
        return (prisma as any).$transaction(async (tx: any) => {
            const service = await tx.servicoContratado.create({
                data: {
                    contratoVersionId: contract.currentVersionId!,
                    servicoCatalogoId: input.servicoCatalogoId,
                    name: input.name,
                    billingType: input.billingType,
                    status: 'active',
                },
            })
            const serviceVersion = await tx.servicoContratadoVersion.create({
                data: {
                    servicoContratadoId: service.id,
                    unitPrice: input.price, fixedPeriodicPrice: 0,
                    billingRuleId: input.billingRuleId,
                    validFrom: new Date(),
                },
            })
            return tx.servicoContratado.update({
                where: { id: service.id },
                data: { currentVersionId: serviceVersion.id },
            })
        })
    },
    activateContract: async (contractId: string) => {
        return (prisma as any).contrato.update({
            where: { id: contractId },
            data: { status: 'ACTIVE' },
        })
    },
    suspendContract: async (contractId: string, reason?: string) => {
        return (prisma as any).contrato.update({
            where: { id: contractId },
            data: { status: 'SUSPENDED' },
        })
    }
}
