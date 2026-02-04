import prisma from '@/lib/prisma'
import type { AuthorizationInput, AuthorizationResult } from './types'

export const AuthorizationService = {
    /**
     * O firewall de negócio do sistema. 
     */
    authorizeConsumption: async (input: AuthorizationInput): Promise<AuthorizationResult> => {
        // 1. Busca o contrato e a versão vigente com o serviço específico
        const contract = await prisma.contrato.findUnique({
            where: { id: input.contratoId },
            include: {
                versions: {
                    orderBy: { versionNumber: 'desc' },
                    take: 1,
                    include: {
                        services: {
                            where: {
                                servicoCatalogoId: input.servicoCatalogoId
                            }
                        }
                    }
                }
            }
        })

        if (!contract) {
            return { allowed: false, reason: 'Contrato não encontrado.' }
        }

        // Validação de Status Global do Contrato
        if (contract.status !== 'ACTIVE') {
            return { allowed: false, reason: `Contrato bloqueado (Status: ${contract.status}).` }
        }

        const currentVersion = contract.versions[0]
        if (!currentVersion) {
            return { allowed: false, reason: 'Nenhuma versão de contrato encontrada.' }
        }

        // 2. Validação de Vínculo do Serviço
        const service = currentVersion.services[0]
        if (!service) {
            return { allowed: false, reason: 'Serviço não consta na vigência atual do contrato.' }
        }

        // Validação de Status Granular do Serviço
        if (service.status !== 'active') {
            return { allowed: false, reason: 'Serviço suspenso operacionalmente para este contrato.' }
        }

        return {
            allowed: true,
            contratoVersionId: currentVersion.id,
            servicoContratadoId: service.id
        }
    }
}
