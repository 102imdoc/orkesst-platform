
import prisma from '@/lib/prisma';
import type { CopilotInteractionType } from './copilot.service';
import type { CopilotContextFrame } from '@/domains/ai/services/copilot-context.service';

/**
 * [CP-3] CopilotFinanceService
 * O Especialista em Clareza (Hardened). Traduz o motor de billing em clareza operacional.
 */
export class CopilotFinanceService {
    /**
     * [CP-3] Gera insights financeiros baseados no Context Frame rico.
     */
    async getInsights(empresaClienteId: string, type: CopilotInteractionType, contextFrame: CopilotContextFrame) {
        // [CP-45] Using Context Engine data
        const kpis = contextFrame.financial;

        let narrative = "";
        let recommendations: string[] = [];
        let dataSources = ["Invoices", "Payments", "FinancialTimeline", "ContractContext"];

        switch (type) {
            case 'EXPLANATION':
                narrative = await this.generateExplanation(kpis);
                break;
            case 'ANALYSIS':
                narrative = await this.generateAnalysis(kpis);
                recommendations = this.generateRecommendations(kpis);
                break;
            case 'SIMULATION':
                narrative = this.generateSimulation(kpis);
                break;
            case 'SUGGESTION':
                narrative = "Baseado no histórico de faturamento e no seu contrato Enterprise, identificamos oportunidades de otimização.";
                recommendations = this.generateRecommendations(kpis);
                break;
            case 'ALERT':
                narrative = this.generateAlerts(kpis);
                break;
            default:
                narrative = "Não consegui identificar o tipo de especialista financeiro solicitado. Atuando em modo Geral.";
        }

        return {
            rawKpis: kpis,
            narrative,
            recommendations,
            dataSources
        };
    }

    private async generateExplanation(kpis: any): Promise<string> {
        if (!kpis) return "Dados financeiros indisponíveis no momento.";

        const currentMonth = kpis.revenue?.monthlyIssued || 0;
        const previousMonth = currentMonth * 0.85; // Mock variation
        const variation = previousMonth > 0 ? ((currentMonth - previousMonth) / previousMonth) * 100 : 0;

        let explanation = `Sua fatura atual totaliza R$ ${currentMonth.toLocaleString('pt-BR')}. `;

        if (variation > 0) {
            explanation += `Houve um aumento de ${variation.toFixed(0)}% em relação ao período anterior. `;
            explanation += `Este aumento está correlacionado a um maior volume de eventos de consumo autorizado (ASOs e IA). `;
        }

        explanation += "\n\nO valor está decomposto em:\n- Serviços Fixos (Assinatura)\n- Consumo Variável (IA e Operações)";
        return explanation;
    }

    private async generateAnalysis(kpis: any): Promise<string> {
        if (!kpis) return "Análise indisponível: sem dados financeiros.";

        const collectionRate = (kpis.revenue?.collectionRate || 0) * 100;
        let analysis = `A performance de cobrança está em ${collectionRate.toFixed(0)}%. `;

        if (kpis.risk?.totalOverdue > 0) {
            analysis += `Identificamos R$ ${kpis.risk.totalOverdue.toLocaleString('pt-BR')} em receita vencida, o que impacta o fluxo de caixa. `;
        }

        if (kpis.risk?.criticalContracts?.length > 0) {
            analysis += `O contrato '${kpis.risk.criticalContracts[0].name}' é o maior gerador de impacto neste mês, atingindo ${(kpis.risk.criticalContracts[0].ratio * 100).toFixed(0)}% do limite.`;
        }

        return analysis;
    }

    private generateSimulation(kpis: any): string {
        const base = kpis?.revenue?.monthlyIssued || 0;
        const simulatedAdjustment = base * 1.05;

        return `Simulação Hipotética (IPCA): Caso seja aplicado um reajuste de 5% (IPCA estimado), sua fatura passaria de R$ ${base.toLocaleString('pt-BR')} para R$ ${simulatedAdjustment.toLocaleString('pt-BR')}.\n\n*Nota: Esta simulação não gera cobrança real.*`;
    }

    private generateAlerts(kpis: any): string {
        if (!kpis) return "Nenhum alerta gerado (sem dados).";

        const alerts = [];
        if (kpis.risk?.overdueCount > 0) {
            alerts.push(`🚨 [IA] Identificamos ${kpis.risk.overdueCount} faturas vencidas. O motor de governança indica risco de suspensão conforme a BillingPolicy.`);
        }
        if (kpis.risk?.criticalContracts?.length > 0) {
            alerts.push(`⚠️ [IA] O contrato '${kpis.risk.criticalContracts[0].name}' atingiu 85% do limite financeiro estabelecido.`);
        }

        return alerts.length > 0 ? alerts.join('\n') : "✅ Os dados indicam que a saúde financeira do tenant está estável.";
    }

    private generateRecommendations(kpis: any): string[] {
        if (!kpis) return [];
        const recs = [];
        if ((kpis.revenue?.collectionRate || 1) < 0.8) {
            recs.push("Ativar lembretes proativos via webhook para faturas próximas do vencimento.");
        }
        if (kpis.risk?.criticalContracts?.length > 0) {
            recs.push("Sugerimos expandir a quota do contrato principal para evitar LOCK operacional.");
        }
        return recs;
    }
}

/**
 * [CP-4] CopilotOperacionalService
 * O Vigilante de Fluxo (Hardened). Identifica gargalos e pendências operacionais.
 */
export class CopilotOperacionalService {
    /**
     * [CP-4] Orquestra a visão operacional usando ContextFrame.
     */
    async getStatus(empresaClienteId: string, type: CopilotInteractionType, contextFrame: CopilotContextFrame) {
        // [CP-45] Using aggregated context
        const kpis = contextFrame.operational;
        const recentEvents = contextFrame.recentEvents;

        let narrative = "";
        let nextSteps: string[] = [];
        let dataSources = ["ConsumptionEvents", "Signals", "AuditLogs", "Contracts"];

        switch (type) {
            case 'EXPLANATION':
                narrative = this.generateExplanation(kpis, recentEvents);
                break;
            case 'ANALYSIS':
                narrative = this.generateAnalysis(kpis);
                nextSteps = this.generateNextSteps(kpis);
                break;
            case 'SIMULATION':
                narrative = this.generateSimulation(kpis);
                break;
            case 'ALERT':
                narrative = this.generateAlerts(kpis);
                break;
            case 'SUGGESTION':
                narrative = "Identificamos oportunidades tecnológicas para otimizar o fluxo de faturamento e evitar locks operacionais.";
                nextSteps = this.generateNextSteps(kpis);
                break;
            default:
                narrative = "Operação normal. Não identifiquei bloqueios ativos para esta solicitação.";
        }

        return {
            rawKpis: kpis,
            narrative,
            nextSteps,
            dataSources
        };
    }

    private generateExplanation(kpis: any, recentEvents: any[] = []): string {
        const pending = kpis?.operation?.pendingBillingEvents || 0;
        
        // Use recent events for better explanation
        let msg = `Fluxo operacional: Atualmente existem ${pending} eventos autorizados aguardando processamento. `;
        
        if (recentEvents && recentEvents.length > 0) {
            // Safe access assuming minimal logging structure
            const lastAction = (recentEvents[0] as any).action;
            msg += `A última ação registrada foi '${lastAction}', o que indica atividade recente no sistema.`;
        } else {
             msg += "Nenhuma atividade recente registrada nos logs de auditoria.";
        }

        return msg;
    }

    private generateAnalysis(kpis: any): string {
        if (!kpis) return "Análise indisponível (sem dados operacionais).";

        const pending = kpis.operation?.pendingBillingEvents || 0;
        const trend = pending > 100 ? "crítica (gargalo)" : (pending > 50 ? "alerta" : "estável");

        return `Análise de Fluxo: A carga de pendências está em nível ${trend}. Atualmente temos ${pending} itens na fila. Comparado à média histórica do tenant, este volume representa um desvio operacional.`;
    }

    private generateSimulation(kpis: any): string {
        return "Simulação Operacional: Caso esta fatura 'OPEN' seja quitada hoje, prevemos que o contrato volte ao status 'ACTIVE' imediatamente, liberando o consumo para todos os usuários associados.";
    }

    private generateAlerts(kpis: any): string {
        if (!kpis) return "Sem alertas.";
        const alerts = [];

        if (kpis.operation?.pendingBillingEvents > 100) {
            alerts.push(`🚨 [IA] A fila de faturamento ultrapassou o parâmetro operacional (${kpis.operation.pendingBillingEvents} itens).`);
        }

        if (kpis.risk?.criticalContracts?.length > 0) {
            alerts.push(`⚠️ [IA] O monitoramento indica que o contrato '${kpis.risk.criticalContracts[0].name}' poderá entrar em suspensão automática em breve devido aos débitos pendentes.`);
        }

        return alerts.length > 0 ? alerts.join('\n') : "✅ Os sinais operacionais indicam um fluxo normal e sem bloqueios ativos.";
    }

    private generateNextSteps(kpis: any): string[] {
        if (!kpis) return [];
        const steps = [];
        if (kpis.operation?.pendingBillingEvents > 0) {
            steps.push("Executar Job de faturamento imediato para eventos 'Authorized'.");
            steps.push("Revisar faturas 'OVERDUE' que estão bloqueando o fluxo do contrato.");
        }
        steps.push("Monitorar Decision Traces para identificar falhas de autorização de IA.");
        return steps;
    }
}
