import prisma from '@/lib/prisma';
import { SignalService } from '../billing/signal.service';
import { AuditService } from '../audit/audit.service';

const signalService = SignalService;
const auditService = AuditService;

/**
 * [J] AIGovernanceService
 * Orquestra o uso de IA garantindo previsibilidade financeira e conformidade.
 */
export class AIGovernanceService {
    /**
     * [IA-4] Simula o impacto de um uso de IA antes da execução.
     * Regra de Ouro: Simulação nunca gera evento nem emite sinais de alerta.
     */
    async simulateUsage(usageTypeName: string, quantity = 1, empresaClienteId: string) {
        console.log(`[AIGovernance] Simulating AI impact for ${usageTypeName} (Tenant: ${empresaClienteId})`);

        const usageType = await (prisma as any).aIUsageType.findFirst({
            where: { name: usageTypeName },
            include: { costModels: { where: { isActive: true } } }
        });

        if (!usageType) {
            throw new Error(`AI Usage Type ${usageTypeName} not found.`);
        }

        const costModel = usageType.costModels[0];
        if (!costModel) {
            throw new Error(`Active cost model for ${usageTypeName} not found.`);
        }

        const unitPrice = Number(costModel.unitCost) * Number(costModel.marginFactor);
        const estimatedCost = unitPrice * quantity;

        // [IA-5] Verificar quotas/limites em modo simulação (sem side-effects)
        const contract = await (prisma as any).contrato.findFirst({
            where: { empresaClienteId, status: 'ACTIVE' },
            include: {
                versions: { where: { validTo: null } },
                invoices: { where: { status: { in: ['OPEN', 'EXTERNAL_PENDING', 'PAID_PARTIAL', 'OVERDUE'] } } }
            }
        });

        if (!contract) {
            return {
                allowed: false,
                reason: 'Nenhum contrato ativo encontrado.',
                estimatedCost,
                warnings: ['A clínica não possui um contrato financeiro ativo.']
            };
        }

        const version = contract.versions[0];
        const limit = Number(version?.totalFinancialLimit || 0);
        const currentExposure = contract.invoices.reduce((acc: number, inv: any) => acc + Number(inv.totalAmount), 0);

        const isWithinLimit = (currentExposure + estimatedCost <= limit);
        const remainingLimit = Math.max(0, limit - currentExposure - estimatedCost);

        const warnings: string[] = [];
        if (currentExposure + estimatedCost > limit * 0.8) {
            warnings.push(`Atenção: Uso de IA atingirá ${(((currentExposure + estimatedCost) / limit) * 100).toFixed(0)}% do limite financeiro.`);
        }

        return {
            allowed: isWithinLimit,
            reason: isWithinLimit ? 'Permitido' : 'Limite financeiro insuficiente.',
            estimatedCost,
            quotaRemainingAfter: 'TBD', // Em prod, calcularia quota técnica por tipo
            financialLimitAfter: remainingLimit,
            riskLevel: usageType.riskLevel,
            requiresConfirmation: usageType.requiresApproval,
            canBeAutomated: usageType.canBeAutomated,
            warnings,
            costModelVersion: costModel.version
        };
    }

    /**
   * [IA-5] Verifica se o uso está dentro das quotas operacionais (volume mensal).
   */
    async checkOperationalQuota(contratoId: string, usageTypeId: string) {
        const now = new Date();
        const month = now.getMonth() + 1;
        const year = now.getFullYear();

        const quota = await (prisma as any).aIQuota.findUnique({
            where: {
                contratoId_aiUsageTypeId_currentYear_currentMonth: {
                    contratoId,
                    aiUsageTypeId: usageTypeId,
                    currentYear: year,
                    currentMonth: month
                }
            }
        });

        if (!quota) return { allowed: true }; // Sem quota explícita = liberado (ou conforme política)

        if (quota.used >= quota.monthlyLimit) {
            return {
                allowed: false,
                reason: `Quota mensal de IA atingida (${quota.used}/${quota.monthlyLimit}).`,
                type: 'OPERATIONAL_QUOTA'
            };
        }

        return { allowed: true, quotaId: quota.id };
    }

    /**
     * [IA-5] Verifica limites técnicos (Proteção contra loops e abuso).
     */
    async checkTechnicalLimits(empresaClienteId: string, usageTypeName: string) {
        // Placeholder para lógica de Rate Limiting ou Anomalia
        // Em produção, consultaria Redis ou similar
        return { allowed: true };
    }

    /**
   * [IA-5] Verifica se o uso está dentro das quotas e limites financeiros.
   */
    async checkQuotas(empresaClienteId: string, estimatedCost: number, usageTypeName?: string) {
        // 1. Verificar Limite Financeiro do Contrato (Limite Global)
        const contract = await (prisma as any).contrato.findFirst({
            where: { empresaClienteId, status: 'ACTIVE' },
            include: {
                versions: { where: { validTo: null } },
                invoices: { where: { status: { in: ['OPEN', 'EXTERNAL_PENDING', 'PAID_PARTIAL', 'OVERDUE'] } } }
            }
        });

        if (!contract) return { allowed: false, reason: 'Nenhum contrato ativo encontrado.' };

        const version = contract.versions[0];
        const limit = Number(version?.totalFinancialLimit || 0);
        const currentExposure = contract.invoices.reduce((acc: number, inv: any) => acc + Number(inv.totalAmount), 0);

        if (currentExposure + estimatedCost > limit) {
            await signalService.emit({
                type: 'QUOTA_THRESHOLD',
                severity: 'HIGH',
                empresaClienteId,
                context: { limit, exposure: currentExposure, cost: estimatedCost, type: 'FINANCIAL_LIMIT' }
            });
            return { allowed: false, reason: 'Limite financeiro do contrato atingido.' };
        }

        // 2. Verificar Quota Operacional (Volume Mensal por Tipo)
        if (usageTypeName) {
            const usageType = await (prisma as any).aIUsageType.findUnique({ where: { name: usageTypeName } });
            if (usageType) {
                const opCheck = await this.checkOperationalQuota(contract.id, usageType.id);
                if (!opCheck.allowed) return opCheck;
            }
        }

        // 3. Verificar Limites Técnicos
        if (usageTypeName) {
            const techCheck = await this.checkTechnicalLimits(empresaClienteId, usageTypeName);
            if (!techCheck.allowed) return techCheck;
        }

        return { allowed: true };
    }

    /**
     * [IA-6] Governança de Automação vs Assistência.
     * Define se a IA pode agir (Automated) ou apenas sugerir (Assistive).
     */
    async authorizeUsage(dto: {
        usageTypeName: string;
        isAutomated: boolean;
        empresaClienteId: string;
        estimatedCost: number;
        userConfirmed?: boolean; // De decisões UX
    }) {
        const simulation = await this.simulateUsage(dto.usageTypeName, 1, dto.empresaClienteId);
        const mode = dto.isAutomated ? 'AUTOMATED' : 'ASSISTIVE';

        console.log(`[AIGovernance] Authorizing IA Usage: ${dto.usageTypeName} in Mode: ${mode}`);

        // 1. Princípio de Não-Responsabilidade: IA nunca decide sozinha em casos críticos.
        if (mode === 'AUTOMATED' && !simulation.canBeAutomated) {
            return {
                authorized: false,
                reason: `O uso '${dto.usageTypeName}' é estritamente ASSISTIVO por política de risco jurídico.`
            };
        }

        // 2. Exigência de Confirmação Humana (Human-in-the-loop)
        if (mode === 'AUTOMATED' && simulation.requiresConfirmation && dto.userConfirmed !== true) {
            return {
                authorized: false,
                reason: `Este processamento exige confirmação humana explícita antes da execução.`,
                requiresConfirmation: true
            };
        }

        // 3. Regra de Quotas e Limites (IA-5)
        const quotaCheck = await this.checkQuotas(dto.empresaClienteId, dto.estimatedCost, dto.usageTypeName);
        if (!quotaCheck.allowed) {
            return { authorized: false, reason: (quotaCheck as any).reason };
        }

        // 4. Registro de Decisão (Decision Trace)
        if (mode === 'AUTOMATED') {
            await auditService.logOperational({
                authorId: 'system-ai',
                entityId: dto.usageTypeName,
                entityType: 'AIUsageType',
                action: 'AI_AUTOMATION_AUTHORIZED',
                metadata: {
                    mode,
                    type: dto.usageTypeName,
                    confirmedByHuman: !!dto.userConfirmed,
                    rulesApplied: ['IA-6_RESPONSIBILITY_LIMIT', 'IA-6_HUMAN_IN_THE_LOOP']
                }
            });
        }

        return { authorized: true, simulation, mode };
    }

    /**
   * [IA-2] Seleciona o modelo de custo ativo para um tipo de uso.
   * Regra de Ouro: Captura temporal exata.
   */
    private async getActiveCostModel(usageTypeId: string) {
        const model = await (prisma as any).aIUsageCostModel.findFirst({
            where: {
                aiUsageTypeId: usageTypeId,
                isActive: true,
                validFrom: { lte: new Date() },
                OR: [
                    { validTo: null },
                    { validTo: { gte: new Date() } }
                ]
            },
            orderBy: { version: 'desc' }
        });

        if (!model) {
            throw new Error(`Nenhum modelo de custo ativo encontrado para o tipo ${usageTypeId}.`);
        }

        return model;
    }

    /**
     * [IA-2] Atualiza o modelo de custo (Gera Nova Versão).
     * Regra de Ouro: Nunca sobrescrever, sempre versionar.
     */
    async updateCostModel(dto: {
        usageTypeName: string;
        unitCost: number;
        costUnit: string;
        marginFactor?: number
    }) {
        const usageType = await (prisma as any).aIUsageType.findUnique({
            where: { name: dto.usageTypeName }
        });

        if (!usageType) throw new Error("AI Usage Type not found.");

        await prisma.$transaction(async (tx: any) => {
            // 1. Deprecar versão atual
            const current = await tx.aIUsageCostModel.findFirst({
                where: { aiUsageTypeId: usageType.id, isActive: true },
                orderBy: { version: 'desc' }
            });

            const nextVersion = current ? current.version + 1 : 1;
            const now = new Date();

            if (current) {
                await tx.aIUsageCostModel.update({
                    where: { id: current.id },
                    data: { isActive: false, validTo: now }
                });
            }

            // 2. Criar nova versão
            return tx.aIUsageCostModel.create({
                data: {
                    aiUsageTypeId: usageType.id,
                    unitCost: dto.unitCost,
                    costUnit: dto.costUnit,
                    marginFactor: dto.marginFactor || 1.2,
                    version: nextVersion,
                    isActive: true,
                    validFrom: now
                }
            });
        });
    }

    /**
   * [IA-3] Inicia um fluxo de consumo de IA.
   * Regra de Ouro: O evento nasce ANTES da execução.
   */
    async startConsumption(dto: {
        usageTypeName: string;
        quantity: number;
        contratoVersionId: string;
        empresaClienteId: string;
        authorId: string;
        isAutomated: boolean;
        context?: any;
        userConfirmed?: boolean;
    }) {
        console.log(`[AIGovernance] Authorizing AI consumption for ${dto.usageTypeName} by ${dto.authorId}`);

        // 1. Simular e Autorizar (IA-4, IA-5, IA-6)
        const usageType = await (prisma as any).aIUsageType.findUnique({
            where: { name: dto.usageTypeName }
        });

        if (!usageType) throw new Error("AI Usage Type not found.");

        // [HF-1] Hardening: AI Feature Flag check
        const contratoVersion = await (prisma as any).contratoVersion.findUnique({
            where: { id: dto.contratoVersionId }
        });

        if (contratoVersion && !contratoVersion.aiEnabled) {
            throw new Error('AI Usage Rejected: IA desabilitada para este contrato por política administrativa.');
        }

        const costModel = await this.getActiveCostModel(usageType.id);
        const estimatedCost = Number(costModel.unitCost) * Number(costModel.marginFactor) * dto.quantity;

        const auth = await this.authorizeUsage({
            usageTypeName: dto.usageTypeName,
            isAutomated: dto.isAutomated,
            empresaClienteId: dto.empresaClienteId,
            estimatedCost,
            ...(dto.userConfirmed !== undefined && { userConfirmed: dto.userConfirmed })
        });

        if (!auth.authorized) {
            throw new Error(`AI Usage Rejected: ${auth.reason}`);
        }

        // 2. Criar Evento em estado AUTHORIZED (IA-3)
        return (prisma as any).aIConsumptionEvent.create({
            data: {
                aiUsageTypeId: usageType.id,
                contratoVersionId: dto.contratoVersionId,
                authorId: dto.authorId,
                isAutomated: dto.isAutomated,
                context: {
                    ...dto.context,
                    aiMode: auth.mode,
                    decisionTrace: {
                        authorizedAt: new Date(),
                        rulesApplied: ['IA-6_RESPONSIBILITY_LIMIT'],
                        userConfirmed: dto.userConfirmed
                    }
                },
                estimatedCost: estimatedCost,
                capturedCost: estimatedCost,
                costModelVersion: costModel.version,
                status: 'AUTHORIZED'
            }
        });
    }

    /**
     * [IA-3] Finaliza um fluxo de consumo de IA.
     */
    async finalizeConsumption(eventId: string, success: boolean, isUserError = false) {
        const event = await (prisma as any).aIConsumptionEvent.findUnique({ where: { id: eventId } });
        if (!event) throw new Error("AI Consumption Event not found.");

        if (event.status !== 'AUTHORIZED') {
            throw new Error(`Cannot finalize event in status ${event.status}`);
        }

        const nextStatus = success ? 'EXECUTED' : 'FAILED';
        const capturedCost = (success || isUserError) ? event.capturedCost : 0;

        return (prisma as any).aIConsumptionEvent.update({
            where: { id: eventId },
            data: {
                status: nextStatus,
                capturedCost,
                occurredAt: new Date()
            }
        });
    }

    /**
     * [IA-3] Atalho para casos simples (Registro síncrono).
     */
    async recordConsumption(dto: {
        usageTypeName: string;
        quantity: number;
        contratoVersionId: string;
        empresaClienteId: string;
        authorId: string;
        isAutomated: boolean;
        context?: any;
        userConfirmed?: boolean;
    }) {
        const event = await this.startConsumption(dto);
        return this.finalizeConsumption(event.id, true);
    }

    /**
   * [IA-1] Seed de tipos de uso e modelos de custo (Setup inicial).
   */
    async seedInitialModels() {
        const categories = [
            {
                name: 'analysis_low',
                risk: 'LOW',
                desc: 'Explicações, resumos, traduções e sugestões textuais.',
                cost: 0.01, unit: 'OPERATION', auto: true
            },
            {
                name: 'analysis_medium',
                risk: 'MEDIUM',
                desc: 'Cruzamento de dados internos, insights operacionais e detecção de inconsistências.',
                cost: 0.05, unit: 'OPERATION', auto: true
            },
            {
                name: 'processing_high',
                risk: 'HIGH',
                desc: 'Geração de documentos, análise técnica estruturada e consolidação regulatória.',
                cost: 0.25, unit: 'DOCUMENT', auto: false, approval: true
            },
            {
                name: 'automation_critical',
                risk: 'CRITICAL',
                desc: 'Execução automática de ações, disparo de fluxos e alteração de estado no sistema.',
                cost: 1.00, unit: 'OPERATION', auto: false, approval: true
            }
        ];

        for (const cat of categories) {
            const usageType = await (prisma as any).aIUsageType.upsert({
                where: { name: cat.name },
                update: {
                    riskLevel: cat.risk,
                    description: cat.desc,
                    canBeAutomated: cat.auto,
                    requiresApproval: cat.approval || false
                },
                create: {
                    name: cat.name,
                    riskLevel: cat.risk as any,
                    description: cat.desc,
                    canBeAutomated: cat.auto,
                    requiresApproval: cat.approval || false
                }
            });

            // Garantir ao menos um modelo de custo ativo por tipo
            const existingModel = await (prisma as any).aIUsageCostModel.findFirst({
                where: { aiUsageTypeId: usageType.id, isActive: true }
            });

            if (!existingModel) {
                await (prisma as any).aIUsageCostModel.create({
                    data: {
                        aiUsageTypeId: usageType.id,
                        unitCost: cat.cost,
                        costUnit: cat.unit,
                        marginFactor: 1.2,
                        version: 1,
                        isActive: true
                    }
                });
            }
        }
    }
}
