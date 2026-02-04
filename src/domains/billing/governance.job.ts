import prisma from '@/lib/prisma';
import { AuditService } from '../audit/audit.service';
import { SignalService } from './signal.service';
import { AlertService } from './alert.service';

const auditService = AuditService;
const signalService = SignalService;
const alertService = AlertService;

/**
 * [E1] FinancialGovernanceJob
 * Job agendado para avaliar inadimplência e aplicar políticas de suspensão.
 * 
 * Execução: Diária (Cron).
 * Princípio: Decisões baseadas em política configurada, nunca cegas.
 */
export class FinancialGovernanceJob {
    async execute() {
        console.log(`[FinancialGovernanceJob] Starting daily financial health check: ${new Date().toISOString()}`);

        if (!prisma) {
            throw new Error('[FinancialGovernanceJob] Prisma client is not initialized.');
        }

        // 1. Buscar todas as Invoices OVERDUE (vencidas e não pagas totalmente)
        const overdueInvoices = await prisma.invoice.findMany({
            where: {
                status: 'OVERDUE',
                dueDate: { lt: new Date() }
            },
            include: {
                contrato: {
                    include: {
                        empresaCliente: {
                            include: { billingPolicy: true }
                        }
                    }
                }
            }
        }) as any[];

        // 2. Agrupar por contrato para evitar múltiplas ações no mesmo contrato
        const contractsToEvaluate = new Map<string, any>();
        for (const inv of overdueInvoices) {
            if (!contractsToEvaluate.has(inv.contratoId)) {
                contractsToEvaluate.set(inv.contratoId, {
                    contract: inv.contrato,
                    invoices: []
                });
            }
            contractsToEvaluate.get(inv.contratoId).invoices.push(inv);
        }

        const results = {
            evaluated: contractsToEvaluate.size,
            suspended: 0,
            notified: 0
        };

        // 3. Avaliar cada contrato contra a política da clínica
        for (const [contractId, data] of contractsToEvaluate.entries()) {
            const { contract, invoices } = data;
            const policy = contract.empresaCliente.billingPolicy;

            // Se não houver política, usamos um default conservador (5 dias)
            const toleranceDays = policy?.toleranceDays ?? 5;
            const autoSuspend = policy?.autoSuspend ?? true;

            // Encontrar a fatura mais antiga em atraso
            const oldestDueDate = invoices.reduce((min: Date, inv: any) =>
                inv.dueDate < min ? inv.dueDate : min,
                invoices[0].dueDate
            );

            const daysOverdue = Math.floor((new Date().getTime() - oldestDueDate.getTime()) / (1000 * 60 * 60 * 24));

            if (daysOverdue >= toleranceDays) {
                if (autoSuspend && contract.status !== 'SUSPENDED') {
                    // [E3] Suspensão Granular (TOTAL inicialmente conforme solicitado)
                    await this.suspendContract(contractId, daysOverdue, policy?.suspensionScope || 'TOTAL', contract.empresaClienteId);
                    results.suspended++;
                }
            } else if (daysOverdue >= (policy?.notifyBeforeDays ?? 2)) {
                // [G3] Alerta Preventivo de Inadimplência
                await alertService.create({
                    empresaClienteId: contract.empresaClienteId,
                    title: 'Vencimento Iminente',
                    message: `O contrato ${contract.name} possui faturas em atraso há ${daysOverdue} dias. A suspensão ocorrerá em ${toleranceDays - daysOverdue} dias.`,
                    suggestedAction: 'Verificar status do pagamento ou contatar o cliente.',
                    severity: 'MEDIUM',
                    metadata: { contractId, daysOverdue }
                });
                results.notified++;
            }
        }

        console.log(`[FinancialGovernanceJob] Finished. Results:`, results);
        return results;
    }

    private async suspendContract(contractId: string, days: number, scope: string, empresaClienteId: string) {
        console.warn(`[FinancialGovernanceJob] Suspending Contract ${contractId} due to ${days} days of delinquency. Scope: ${scope}`);

        await prisma.$transaction(async (tx: any) => {
            await tx.contrato.update({
                where: { id: contractId },
                data: { status: 'SUSPENDED' }
            });

            // [E3] Registro de Auditoria (Essencial para defesa jurídica)
            await auditService.logFinancial({
                authorId: 'financial_governance_job',
                entityId: contractId,
                entityType: 'Contrato',
                action: 'AUTO_SUSPENSION',
                reason: `Suspensão automática aplicada após ${days} dias de inadimplência. Escopo político: ${scope}.`,
                nextState: { status: 'SUSPENDED' }
            });

            // [G2] Sinal de Suspensão
            await signalService.emit({
                type: 'SUSPENSION_APPLIED',
                severity: 'CRITICAL',
                empresaClienteId,
                entityId: contractId,
                entityType: 'Contrato',
                context: { daysOverdue: days, scope }
            });

            // [G3] Alerta de Suspensão
            await alertService.create({
                empresaClienteId,
                title: 'Contrato Suspenso',
                message: `O contrato foi suspenso automaticamente após ${days} dias de atraso.`,
                suggestedAction: 'Notificar cliente e aguardar regularização financeira.',
                severity: 'CRITICAL',
                metadata: { contractId, scope }
            });
        });
    }
}
