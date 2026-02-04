import prisma from './prisma';
import { AuditService } from '../domains/audit/audit.service';
import { SignalService } from '../domains/billing/signal.service';

const auditService = AuditService;
const signalService = SignalService;

/**
 * [H4] FinancialReconciliationService
 * Resolve desvios entre o estado local e o provedor externo (ASAAS).
 * Princípio: "Never trust, always verify".
 */
export class FinancialReconciliationService {
    /**
     * Varre faturas em estados pendentes (OPEN, EXTERNAL_PENDING) 
     * e valida contra o gateway.
     */
    async reconcileAll(empresaClienteId: string) {
        console.log(`[Reconciliation] Starting full financial check for Client ${empresaClienteId}`);

        const doubtfulInvoices = await (prisma as any).invoice.findMany({
            where: {
                contrato: { empresaClienteId },
                status: { in: ['OPEN', 'EXTERNAL_PENDING', 'PAID_PARTIAL', 'OVERDUE'] }
            },
            include: { externalInvoice: true }
        });

        const results = { checked: doubtfulInvoices.length, fixed: 0, alerts: 0 };

        for (const inv of doubtfulInvoices) {
            if (!inv.externalInvoice) {
                // [CENÁRIO H4.1] Fatura local sem registro externo (Desync Crítico)
                await this.handleCriticalDesync(inv, 'Fatura local sem espelho no ASAAS.');
                results.alerts++;
                continue;
            }

            // Simulação: Comparar status do gateway vs local
            // (Em prod, faria uma chamada ao AsaasProvider.getInvoice(id))
            const gatewayStatus = inv.externalInvoice.externalStatus; // Simplificado

            if (gatewayStatus === 'RECEIVED' && inv.status !== 'PAID') {
                // [TRANSICAO EXPLICITA] Falha no Webhook detectada pelo Job de Reconciliação
                await this.forceReconciliation(inv.id, 'PAID', 'Reconciliação automática (Fatura paga no Gateway).');
                results.fixed++;
            }
        }

        return results;
    }

    private async handleCriticalDesync(invoice: any, reason: string) {
        console.error(`[CRITICAL DESYNC] Invoice ${invoice.id}: ${reason}`);

        await signalService.emit({
            type: 'INVOICE_OVERDUE', // Simplificando como alerta de risco
            severity: 'CRITICAL',
            empresaClienteId: invoice.contrato.empresaClienteId,
            entityId: invoice.id,
            entityType: 'Invoice',
            context: { reason, desync: true }
        });

        await auditService.logFinancial({
            authorId: 'reconciliation_service',
            entityId: invoice.id,
            entityType: 'Invoice',
            action: 'DESYNC_DETECTED',
            reason
        });
    }

    private async forceReconciliation(invoiceId: string, targetStatus: string, reason: string) {
        return prisma.invoice.update({
            where: { id: invoiceId },
            data: {
                status: targetStatus as any,
                updatedAt: new Date()
            }
        });
    }
}
