
import { AIUsageCostModel } from '../entities/ai-usage-cost-model.entity';
import { AIConsumptionEvent, AIConsumptionStatus } from '../entities/ai-consumption-event.entity';

// Tabela de Preços Base (Hardcoded para V1, futuramente vindo do banco)
const MOCK_PRICING_TABLE = {
    'GPT-4-TURBO': { unitCost: 0.0001, unit: 'TOKEN' },
    'GPT-3.5-TURBO': { unitCost: 0.00001, unit: 'TOKEN' },
    'CLAUDE-3-OPUS': { unitCost: 0.00015, unit: 'TOKEN' },
    'DALL-E-3': { unitCost: 0.040, unit: 'IMAGE' }, // Custo por imagem
    'WHISPER-1': { unitCost: 0.006, unit: 'MINUTE' }
};

// Margem Padrão de Segurança (Covering IOF, Taxes & Operation)
const DEFAULT_MARGIN_FACTOR = 1.6; // 60% Markup

export class AiCostService {
    
    /**
     * Calcula o custo de uma transação de IA com base no modelo e volume.
     * @param modelName Nome do modelo (ex: 'GPT-4-TURBO')
     * @param usageAmount Quantidade utilizada (tokens, minutos, imagens)
     */
    static calculateTransactionCost(modelName: string, usageAmount: number): number {
        const pricing = MOCK_PRICING_TABLE[modelName as keyof typeof MOCK_PRICING_TABLE];
        if (!pricing) {
            console.warn(`[AiCostService] Model ${modelName} not found in pricing table. Using fallback cost 0.`);
            return 0;
        }

        const baseCost = pricing.unitCost * usageAmount;
        const finalCost = baseCost * DEFAULT_MARGIN_FACTOR;
        
        // Arredondamento seguro (4 casas decimais)
        return Math.round(finalCost * 10000) / 10000;
    }

    /**
     * Cria o evento de consumo de IA pronto para persistência.
     */
    static createConsumptionEvent(
        authorId: string, 
        modelName: string, 
        inputTokens: number, 
        outputTokens: number,
        contextType: string = 'FORENSIC_TRACE'
    ): AIConsumptionEvent {
        const totalTokens = inputTokens + outputTokens;
        const cost = this.calculateTransactionCost(modelName, totalTokens);

        return new AIConsumptionEvent({
            aiUsageTypeId: modelName,
            contratoVersionId: 'V1-STANDARD',
            authorId: authorId,
            isAutomated: true,
            context: { type: contextType, model: modelName },
            estimatedCost: cost,
            capturedCost: cost,
            costModelVersion: 1,
            status: AIConsumptionStatus.PENDING_BILLING as any, // Ajuste temporário se o enum diferir
            occurredAt: new Date()
        });
    }
}
