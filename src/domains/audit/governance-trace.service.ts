import prisma from '@/lib/prisma'

/**
 * GovernanceTraceService (OP-GOVERNANCE-V1)
 * Rastreia eventos de governança exigidos por contrato e LGPD.
 * - Auditoria de IA (Anexo II)
 * - Prova Técnica de eSocial (Anexo III)
 */
export const GovernanceTraceService = {
    /**
     * Registra uma interação com IA para fins de auditoria LGPD.
     */
    async logAiInteraction(userId: string, employeeId: string, prompt: string, response: string) {
        // [PHASE 6] Commercial Gatekeeper
        // 1. Identificar Empresa (Mock via Employee ou Contexto)
        const empresaId = 'company-1'; 

        // 2. Verificar Contrato e Cota
        // Dynamic import para evitar dependência circular se houver
        const { ContractService } = await import('@/domains/commercial/services/contract.service');
        const { AiQuotaService } = await import('@/domains/ai/services/ai-quota.service');

        const auth = await ContractService.authorizeService(empresaId, 'AI_ANALYSIS');
        if (!auth.authorized) {
            console.warn(`[GovernanceTrace] AI Blocked: ${auth.reason}`);
            throw new Error(`AI Usage Blocked: ${auth.reason}`);
        }

        const quota = await AiQuotaService.checkQuota(auth.contractId!, 'forensic_analysis');
        if (!quota.allowed) {
            console.warn(`[GovernanceTrace] AI Blocked: QUOTA_EXCEEDED`);
            throw new Error('AI Usage Blocked: Monthly Quota Exceeded');
        }

        // [IA-FINOPS] Cálculo de Custo em Tempo Real (Estimativa)
        // Assumindo 1 char ~= 0.25 token para simplificação ou usar tokenizer real
        // Hardcoded GPT-4-TURBO para o exemplo
        const estimatedPromptTokens = Math.ceil(prompt.length / 4);
        const estimatedResponseTokens = Math.ceil(response.length / 4);
        const totalTokens = estimatedPromptTokens + estimatedResponseTokens;
        
        const { AiCostService } = await import('@/domains/ai/services/ai-cost.service');
        const cost = AiCostService.calculateTransactionCost('GPT-4-TURBO', totalTokens);

        // 3. Reservar Cota (Commit)
        await AiQuotaService.reserveQuota(auth.contractId!, 'forensic_analysis');

        return (prisma as any).auditLog.create({
            data: {
                action: 'AI_COPILOT_INTERACTION',
                category: 'GOVERNANCE', // Categoria Híbrida: GOVERNANCE + FINOPS
                entityType: 'EMPLOYEE',
                entityId: employeeId,
                userId: userId,
                metadata: {
                    prompt,
                    response,
                    model: 'gpt-4-turbo',
                    tokens: { input: estimatedPromptTokens, output: estimatedResponseTokens, total: totalTokens },
                    cost: { currency: 'BRL', value: cost, marginFactor: 1.6 },
                    timestamp: new Date()
                }
            }
        })
    },

    /**
     * Registra a transmissão bem sucedida ao eSocial (Prova Técnica).
     */
    async logEsocialTransmission(employeeId: string, eventType: string, protocol: string) {
        return (prisma as any).auditLog.create({
            data: {
                action: 'ESOCIAL_TRANSMISSION',
                category: 'GOVERNANCE',
                entityType: 'EMPLOYEE',
                entityId: employeeId,
                userId: 'SYSTEM_GATEWAY',
                metadata: {
                    eventType,
                    protocol,
                    status: 'SUCCESS',
                    governmentTimestamp: new Date().toISOString()
                }
            }
        })
    }
}
