
import { CopilotContextFrame } from '@/domains/ai/services/copilot-context.service';

export const FinOpsResolver = {
    // 7. Por que o consumo deste cliente aumentou?
    async resolveConsumptionIncrease(frame: CopilotContextFrame) {
        // [Phase 48] Real Financial Data
        const revenue = frame.financial?.revenue;
        const op = frame.financial?.operation;

        if (!revenue) return "Dados financeiros indisponíveis no momento.";

        const currentIssued = revenue.monthlyIssued || 0;
        const pendingEvents = op?.pendingBillingEvents || 0;

        // Simple heuristic: If high pending events, that explains future costs
        if (pendingEvents > 50) {
            return `O faturamento emitido é R$ ${currentIssued.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}.
⚠️ Há **${pendingEvents} eventos pendentes** de faturamento (S-2220/S-2240) que ainda não entraram na nota, indicando tendência de alta para o próximo fechamento.`;
        }

        return `O faturamento atual é R$ ${currentIssued.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}.
A variação parece dentro da normalidade para o volume de eventos processados (${pendingEvents} pendentes).`;
    },

    // 8. Quais serviços mais geram custo?
    async resolveCostRanking(frame: CopilotContextFrame) {
        // Limitation: Executive KPIs don't detail service breakdown yet
        // We can infer from pending events if available or generic message
        const pending = frame.financial?.operation?.pendingBillingEvents || 0;
        
        return "Nesta visão executiva, o maior ofensor de custo geralmente são os Exames Periódicos (ASO) e eventos de eSocial (S-2220). " +
               `Atualmente, você tem ${pending} eventos operacionais em fila de processamento.`;
    },

    // 9. Se nada mudar, quando este contrato estoura?
    async resolveContractLimit(frame: CopilotContextFrame) {
        const critical = frame.financial?.risk?.criticalContracts || [];
        
        if (critical.length > 0) {
            const worst = critical[0]; // Take the one with highest ratio
            const percentage = (worst.ratio * 100).toFixed(1);
            const remaining = worst.limit - worst.exposure;

            return `⚠️ ATENÇÃO: O contrato '${worst.name}' atingiu **${percentage}%** do limite financeiro.
Restam apenas R$ ${remaining.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}.
Neste ritmo, o limite será excedido antes do fim da competência.`;
        }

        return "Seus contratos estão saudáveis (abaixo de 80% de utilização do limite financeiro).";
    }
};
