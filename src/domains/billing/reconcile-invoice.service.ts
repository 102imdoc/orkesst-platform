import prisma from '@/lib/prisma';
import { AuditService } from '../audit/audit.service';
import { FinancialGovernanceService } from './governance.service';

export const ReconcileInvoiceService = {
    /**
     * [D2] Lógica de Conciliação: Determina o estado da fatura pela soma dos pagamentos.
     */
    execute: async (invoiceId: string) => {
        console.log(`[ReconcileInvoiceService] Reconciling Invoice: ${invoiceId}`);

        return prisma.$transaction(async (tx: any) => {
            const invoice = await tx.invoice.findUnique({
                where: { id: invoiceId },
                include: { payments: true }
            });

            if (!invoice) throw new Error('Invoice not found for reconciliation');

            const totalAmount = Number(invoice.totalAmount);
            const totalPaid = invoice.payments.reduce((acc: number, p: any) => acc + Number(p.amount), 0);

            let newStatus = invoice.status;

            // [D2] Regras Canônicas de Estado
            if (totalPaid === 0) {
                newStatus = invoice.dueDate < new Date() ? 'OVERDUE' : 'EXTERNAL_PENDING';
            } else if (totalPaid < totalAmount) {
                newStatus = 'PAID_PARTIAL';
            } else if (totalPaid >= totalAmount) {
                newStatus = 'PAID';
            }

            const statusChanged = invoice.status !== newStatus;

            if (statusChanged) {
                await tx.invoice.update({
                    where: { id: invoice.id },
                    data: { status: newStatus }
                });

                await AuditService.logFinancial({
                    authorId: 'system_reconciliation_engine',
                    entityId: invoice.id,
                    entityType: 'Invoice',
                    action: 'RECONCILIATION_SYNC',
                    reason: `Conciliação financeira: Total Faturado R$ ${totalAmount}, Total Pago R$ ${totalPaid}. Status alterado de ${invoice.status} para ${newStatus}.`,
                    nextState: { status: newStatus, totalPaid }
                });

                await FinancialGovernanceService.updateContractExposure(invoice.contratoId);
            }

            return {
                invoiceId: invoice.id,
                status: newStatus,
                totalAmount,
                totalPaid,
                balance: Math.max(0, totalAmount - totalPaid),
                statusChanged
            };
        });
    }
}
