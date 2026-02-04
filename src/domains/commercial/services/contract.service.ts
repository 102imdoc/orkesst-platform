
import prisma from '@/lib/prisma';

export const ContractService = {
    /**
     * Verifica se existe um contrato ativo para o cliente e se o serviço é autorizado.
     */
    async authorizeService(empresaId: string, serviceKey: string): Promise<{ authorized: boolean; contractId?: string; reason?: string }> {
        // [MOCK] Simulação de busca de contrato ativo
        // No futuro, isso fará query no `ContratoVersion`
        const contract = await (prisma as any).contrato.findFirst({
            where: { empresaClienteId: empresaId, status: 'ACTIVE' }
        });
        
        console.log(`[ContractService] Searching for contract: empresaId=${empresaId}, status=ACTIVE`);
        console.log(`[ContractService] Result:`, contract);

        if (!contract) {
            return { authorized: false, reason: 'NO_ACTIVE_CONTRACT' };
        }

        // [MOCK] Regras de Serviço (Hardcoded V1)
        const allowedServices = ['AI_ANALYSIS', 'ESOCIAL_S2220', 'ASO_GENERATION'];
        if (!allowedServices.includes(serviceKey)) {
            return { authorized: false, contractId: contract.id, reason: 'SERVICE_NOT_IN_SCOPE' };
        }

        return { authorized: true, contractId: contract.id };
    },

    /**
     * Recupera o contrato ativo com detalhes de SLA e Plano.
     */
    async getActiveContract(empresaId: string) {
        return (prisma as any).contrato.findFirst({
            where: { empresaClienteId: empresaId, status: 'ACTIVE' },
            include: { versions: true } // Mock expandido
        });
    }
};
