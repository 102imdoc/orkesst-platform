

import { AIGovernanceService } from '@/domains/ai/governance.service';
import { AuditService } from '../audit/audit.service';
import { CopilotFinanceService, CopilotOperacionalService } from './domain-services';
import { CopilotContextService, CopilotContextFrame } from '@/domains/ai/services/copilot-context.service';
import { COPILOT_PROMPTS, CopilotIntent } from './intelligence/prompt-registry';
import { CollaboratorResolver } from './intelligence/resolvers/CollaboratorResolver';
import { OperationalResolver } from './intelligence/resolvers/OperationalResolver';
import { FinOpsResolver } from './intelligence/resolvers/FinOpsResolver';
import { GovernanceResolver } from './intelligence/resolvers/GovernanceResolver';
import { CopilotAction } from './types';
import { executeAction } from './actions/action.registry';

import prisma from '@/lib/prisma'; // Ensure prisma is imported

const aiGovernance = new AIGovernanceService();
const auditService = AuditService;
const contextService = new CopilotContextService();
const financeCopilot = new CopilotFinanceService();
const operationalCopilot = new CopilotOperacionalService();

/**
 * [CP-2] Tipos de Interação permitidos.
 */
export type CopilotInteractionType = 'EXPLANATION' | 'ANALYSIS' | 'SIMULATION' | 'SUGGESTION' | 'ALERT';

/**
 * [CP-1] Escopo Cognitivo permitido.
 */
export type CopilotScope = 'FINANCIAL' | 'CONTRACTS' | 'CONSUMPTION' | 'AUDIT';

import { BRAND } from "@/config/brand";

/**
 * [Bloco CP] CopilotService
 * Orquestra a camada cognitiva do Orkesst, garantindo governança e transparência.
 */
export class CopilotService {
    private readonly LOGIC_VERSION = '3.0.0-intelligence-mapped'; // Version bump Phase 46
    private readonly DISCLAIMER_VERSION = 'v1.0-legal-ready';
    private readonly LIABILITY_MESSAGE = `\n\n---\n⚠️ **Aviso (${this.DISCLAIMER_VERSION})**: Posso ajudar com análise e explicação, mas a decisão final é estritamente de responsabilidade do profissional humano autorizado. O ${BRAND.name} fornece suporte à decisão técnica e administrativa.`;

    /**
     * [Phase 49] Executes a Copilot Action side-effect.
     */
    async executeAction(action: CopilotAction, context: { userId: string, empresaClienteId: string }) {
        return executeAction(action.type, action, context);
    }

    /**
     * [CP-1, CP-2, CP-7] Processa uma requisição ao Copilot.
     */
    async processInteraction(dto: {
        userId: string;
        empresaClienteId: string;
        question: string;
        scope: CopilotScope;
        interactionType: CopilotInteractionType;
        isPilot?: boolean; // [GL-3] Flag para modo observado no piloto
        context?: any;
    }) {
        console.log(`[Copilot] Processing ${dto.interactionType} for ${dto.scope} (User: ${dto.userId})`);

        // 1. Validar Escopo e Tipo (CP-1, CP-2)
        this.validateScope(dto.scope);
        this.validateType(dto.interactionType);

        // [HF-1/H2] Proteção contra Abuso: Rate Limit por usuário/clínica
        await this.checkRateLimit(dto.userId, dto.empresaClienteId);

        // [Phase 46] Intent Detection Logic
        const intent = this.detectIntent(dto.question);
        if (intent) {
            console.log(`[Copilot] Intent Detected: ${intent}`);
        } else {
             console.log(`[Copilot] No specific intent matched. Using fallback generic logic.`);
        }

        // [HF-1/HF-3] Hardening: Feature Flag & Legal Acceptance Check
        const contratoVersionId = dto.context?.contratoVersionId;
        if (contratoVersionId) {
            const version = await (prisma as any).contratoVersion.findUnique({
                where: { id: contratoVersionId },
                include: { termAcceptance: true }
            });

            if (version) {
                if (!version.copilotEnabled) {
                    return {
                        id: 'disabled',
                        answer: `🔏 **Módulo Desativado**: O Copilot não está disponível para este contrato no momento. Entre em contato com seu administrador.`,
                        metadata: { status: 'DISABLED_BY_CONTRACT' },
                        recommendations: ["Contatar Administrador"]
                    };
                }

                if (!version.termAcceptance) {
                    return {
                        id: 'legal_pending',
                        answer: `⚖️ **Ação Necessária**: Você precisa aceitar os novos Termos de Uso e Política de IA do Orkesst para utilizar o Copilot.`,
                        metadata: { status: 'LEGAL_ACCEPTANCE_REQUIRED' },
                        recommendations: ["Revisar e aceitar Termos Legais na Central de Configurações"]
                    };
                }
            }
        }

        // 2. Iniciar Consumo de IA (Bloco J - Governança - CP-5)
        const aiUsageType = this.mapToAIUsageType(dto.interactionType);
        
        let aiEvent;
        try {
            aiEvent = await aiGovernance.startConsumption({
                usageTypeName: aiUsageType,
                quantity: 1,
                contratoVersionId: dto.context?.contratoVersionId || 'system',
                empresaClienteId: dto.empresaClienteId,
                authorId: dto.userId,
                isAutomated: false, // Copilot é estritamente assistivo (Regra de Ouro CP-1)
                context: {
                    copilotInteraction: true,
                    scope: dto.scope,
                    type: dto.interactionType,
                    intent // Audit Intent
                }
            });
        } catch (authError: any) {
            // [CP-5/CP-7] Log Governance Rejection for Audit
            if (authError.message.includes("AI Usage Rejected")) {
                const reason = authError.message.replace("AI Usage Rejected: ", "");
                return {
                    id: 'blocked',
                    answer: `🛡️ **Governança de IA**: Não pude processar sua solicitação agora.\n\n**Motivo**: ${reason}\n\nO Copilot do ${BRAND.name} segue regras estritas de limite e quota para garantir a segurança financeira do seu contrato. ${this.LIABILITY_MESSAGE}`,
                    metadata: {
                        interaction_type: dto.interactionType,
                        domain: dto.scope,
                        status: 'REJECTED_BY_GOVERNANCE',
                        reason,
                        logic_version: this.LOGIC_VERSION,
                        disclaimer_version: this.DISCLAIMER_VERSION
                    },
                    recommendations: ["Solicitar expansão de quota de IA", "Revisar faturas pendentes que bloqueiam o limite"]
                };
            }
            throw authError;
        }

        try {
            // [CP-45.1] Context Build: The "Brain" Aggregation Step
            const contextFrame = await contextService.buildContext(
                dto.empresaClienteId, 
                dto.userId, 
                dto.scope, 
                dto.context // Extra context passed from UI
            );

            // 3. Obter Dados Reais do Sistema (Read-Only) - CP-3, CP-4
            let result: any;
            let finalAnswer = "";

            // [Phase 46] Router Logic
            if (intent) {
                 finalAnswer = await this.resolveIntent(intent, contextFrame, dto.context);
                 result = {
                     narrative: finalAnswer,
                     // Extract data sources from generic result if needed or define specific ones
                     dataSources: [`INTENT:${intent}`], 
                     rawKpis: {} 
                 };
            } else {
                 // Fallback to generic domain specialist
                 result = await this.generateAnswerByDomain(dto.scope, dto.interactionType, contextFrame);
                 finalAnswer = result.narrative;
            }

            const dataUsed = { ...result.rawKpis, recentEvents: contextFrame.recentEvents };

            // 4. Registrar Interação Imutável para Auditoria Jurídica (CP-7)
            const interaction = await (prisma as any).copilotInteraction.create({
                data: {
                    empresaClienteId: dto.empresaClienteId,
                    userId: dto.userId,
                    question: dto.question,
                    answer: finalAnswer,
                    interactionType: dto.interactionType,
                    scope: dto.scope,
                    logicVersion: this.LOGIC_VERSION,
                    aiUsageEventId: aiEvent.id,
                    dataUsed, // Snapshot Forense
                    metadata: {
                        disclaimer_version: this.DISCLAIMER_VERSION,
                        data_sources: result.dataSources || this.mapDataSources(dto.scope),
                        user_context: dto.context,
                        is_pilot_interaction: dto.isPilot || false, // [GL-3]
                        intent_detected: intent
                    }
                }
            });

            // Registrar na Auditoria Geral (CP-7)
            await auditService.logTechnical({
                authorId: dto.userId,
                action: 'COPILOT_INTERACTION_RECORDED',
                entityType: 'CopilotInteraction',
                entityId: interaction.id,
                metadata: { scope: dto.scope, type: dto.interactionType, cost: aiEvent.capturedCost, intent }
            });

            // 5. Finalizar Consumo de IA
            await aiGovernance.finalizeConsumption(aiEvent.id, true);

            // 6. Retornar Resposta com Transparência e Limite de Responsabilidade (IA-7 / CP-1 / CP-6)
            const transparencyNote = `💡 [IA] Resposta assistiva. Custo: R$ ${aiEvent.capturedCost.toFixed(2)}.`;

            return {
                id: interaction.id,
                answer: `${finalAnswer}\n\n---\n${transparencyNote}${this.LIABILITY_MESSAGE}`,
                metadata: {
                    interaction_type: dto.interactionType,
                    domain: dto.scope,
                    data_sources: result.dataSources || this.mapDataSources(dto.scope),
                    ai_usage_event_id: aiEvent.id,
                    ai_usage_cost: aiEvent.capturedCost,
                    logic_version: this.LOGIC_VERSION,
                    disclaimer_version: this.DISCLAIMER_VERSION,
                    intent // Return detected intent
                },
                recommendations: result.recommendations || result.nextSteps || [],
                aiCost: aiEvent.capturedCost,
                decisionTrace: (aiEvent.context as any).decisionTrace
            };

        } catch (error: any) {
            await aiGovernance.finalizeConsumption(aiEvent.id, false, true);
            throw error;
        }
    }

    /**
     * [Phase 46] Simple Keywords Intent Detection
     */
    private detectIntent(question: string): CopilotIntent | null {
        const q = question.toLowerCase();
        
        // 1. Colaborador
        if (q.includes('apto') || q.includes('posso trabalhar')) return 'COLLABORATOR_FITNESS_CHECK';
        if (q.includes('epi') || q.includes('equipamento')) return 'COLLABORATOR_EPI_CHECK';
        if (q.includes('exame') && (q.includes('porque') || q.includes('por que'))) return 'COLLABORATOR_EXAM_EXPLANATION';

        // 2. Operacional
        if (q.includes('mudou') && (q.includes('risco') || q.includes('posto'))) return 'OPERATIONAL_RISK_CHANGE';
        if (q.includes('as o') && q.includes('precisa')) return 'OPERATIONAL_ASO_REQUIREMENT';
        if (q.includes('vencido') || q.includes('vencer')) return 'OPERATIONAL_EXPIRATION_CHECK';

        // 3. FinOps
        if (q.includes('consumo') && q.includes('aumentou')) return 'FINOPS_CONSUMPTION_INCREASE';
        if (q.includes('custo') && (q.includes('ranking') || q.includes('quais serviços'))) return 'FINOPS_COST_RANKING';
        if (q.includes('contrato') && (q.includes('estoura') || q.includes('limite'))) return 'FINOPS_CONTRACT_LIMIT';

        // 4. Governance
        if (q.includes('risco') && (q.includes('juridico') || q.includes('legal'))) return 'GOVERNANCE_RISK_AUDIT';

        return null;
    }

    /**
     * [Phase 46] Intent Router
     */
    private async resolveIntent(intent: CopilotIntent, frame: CopilotContextFrame, context: any): Promise<string> {
        switch (intent) {
            case 'COLLABORATOR_FITNESS_CHECK': return CollaboratorResolver.resolveFitnessCheck(frame);
            case 'COLLABORATOR_EPI_CHECK': return CollaboratorResolver.resolveEpiCheck(frame);
            case 'COLLABORATOR_EXAM_EXPLANATION': return CollaboratorResolver.resolveExamExplanation(frame, context);
            
            case 'OPERATIONAL_RISK_CHANGE': return OperationalResolver.resolveRiskChange(frame);
            case 'OPERATIONAL_ASO_REQUIREMENT': return OperationalResolver.resolveAsoRequirement(frame);
            case 'OPERATIONAL_EXPIRATION_CHECK': return OperationalResolver.resolveExpirationCheck(frame);

            case 'FINOPS_CONSUMPTION_INCREASE': return FinOpsResolver.resolveConsumptionIncrease(frame);
            case 'FINOPS_COST_RANKING': return FinOpsResolver.resolveCostRanking(frame);
            case 'FINOPS_CONTRACT_LIMIT': return FinOpsResolver.resolveContractLimit(frame);

            case 'GOVERNANCE_RISK_AUDIT': return GovernanceResolver.resolveRiskAudit(frame);
            
            default: return "Desculpe, não sei como responder a esse Intent específico ainda.";
        }
    }

    /**
     * [CP-1] Valida se o escopo está dentro dos domínios permitidos (Red Line).
     */
    private validateScope(scope: CopilotScope) {
        const allowedScopes: CopilotScope[] = ['FINANCIAL', 'CONTRACTS', 'CONSUMPTION', 'AUDIT'];
        if (!allowedScopes.includes(scope)) {
            throw new Error(`Escopo '${scope}' não permitido para o Copilot. Proibido: Decisões Clínicas, Laudos, Assinaturas Legais ou Auditoria Forense Validativa.`);
        }
    }

    /**
     * [CP-2] Valida se o tipo de interação é permitido.
     */
    private validateType(type: CopilotInteractionType) {
        const allowedTypes: CopilotInteractionType[] = ['EXPLANATION', 'ANALYSIS', 'SIMULATION', 'SUGGESTION', 'ALERT'];
        if (!allowedTypes.includes(type)) {
            throw new Error(`Tipo de interação '${type}' não permitido. O Copilot não toma decisões ou valida documentos.`);
        }
    }

    /**
     * Mapeia as fontes de dados baseado no escopo (Explicabilidade CP-2).
     */
    private mapDataSources(scope: CopilotScope): string[] {
        switch (scope) {
            case 'FINANCIAL': return ['Invoices', 'Payments', 'FinancialTimeline'];
            case 'CONTRACTS': return ['Contracts', 'ServiceCatalog', 'BillingPolicy'];
            case 'CONSUMPTION': return ['ConsumptionEvents', 'Quotas', 'Limits'];
            case 'AUDIT': return ['AuditLogs', 'DecisionTraces', 'EventStack'];
            default: return ['SystemRecords'];
        }
    }

    /**
     * [H2] Simples Rate Limit para proteção de custos LLM.
     */
    private async checkRateLimit(userId: string, empresaClienteId: string) {
        const lastMinutes = new Date(Date.now() - 5 * 60 * 1000); // Útimos 5 min
        const recentInteractions = await (prisma as any).copilotInteraction.count({
            where: {
                userId,
                createdAt: { gte: lastMinutes }
            }
        });

        if (recentInteractions > 15) {
            throw new Error('AI Usage Rejected: Limite de interações por período atingido (Rate Limit). Tente novamente em alguns minutos.');
        }
    }

    private mapToAIUsageType(type: CopilotInteractionType): string {
        switch (type) {
            case 'EXPLANATION': return 'analysis_low';
            case 'ANALYSIS': return 'analysis_medium';
            case 'SIMULATION': return 'analysis_medium';
            case 'SUGGESTION': return 'analysis_low';
            case 'ALERT': return 'processing_high'; // Alertas cruzam múltiplos estados
            default: return 'analysis_low';
        }
    }

    /**
     * [CP-3, CP-4] Orquestra a busca de dados no domínio correto.
     */
    private async generateAnswerByDomain(scope: CopilotScope, type: CopilotInteractionType, contextFrame: CopilotContextFrame) {
        switch (scope) {
            case 'FINANCIAL':
            case 'CONTRACTS':
                return financeCopilot.getInsights(contextFrame.contract?.id || 'unknown', type, contextFrame);
            case 'CONSUMPTION':
            case 'AUDIT':
                return operationalCopilot.getStatus(contextFrame.contract?.id || 'unknown', type, contextFrame);
            default:
                throw new Error("Domínio desconhecido.");
        }
    }
}

