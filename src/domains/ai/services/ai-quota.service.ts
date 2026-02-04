
import prisma from '@/lib/prisma';

export const AiQuotaService = {
    /**
     * Verifica se há cota disponível para o tipo de uso.
     */
    async checkQuota(contractId: string, usageType: string): Promise<{ allowed: boolean; remaining: number; cost: number }> {
        // [MOCK] Definição de Custos por Tipo
        const COSTS: any = {
            'AI_ANALYSIS': 1,
            'FORENSIC_DOSSIER': 50, // Custo alto para documento certificado
            'RISK_PREDICTION': 5
        };

        const cost = COSTS[usageType] || 1;

        // [MOCK] Simula saldo do cliente
        // Em prod, buscaria no banco: Contract.credits
        const currentBalance = 500; // Saldo fixo para simulação
        
        // Simular uso atual acumulado na sessão/demo
        // Em prod, seria: select sum(cost) from ConsumptionEvent where ...
        const used = Math.floor(Math.random() * 50); 
        
        const remaining = currentBalance - used;

        if (remaining < cost) {
            return { allowed: false, remaining, cost };
        }

        return { allowed: true, remaining, cost };
    },

    /**
     * Reserva cota antes da execução (Transação Otimista).
     */
    async reserveQuota(contractId: string, usageType: string): Promise<boolean> {
        const check = await this.checkQuota(contractId, usageType);
        if (!check.allowed) {
            console.warn(`[AiQuotaService] Quota exceeded for ${usageType}. Req: ${check.cost}, Rem: ${check.remaining}`);
            return false;
        }

        // [TODO] Decrementar atomicamente no banco
        console.log(`[AiQuotaService] Quota reserved for ${usageType} on contract ${contractId}. Cost: ${check.cost}`);
        return true;
    }
};
