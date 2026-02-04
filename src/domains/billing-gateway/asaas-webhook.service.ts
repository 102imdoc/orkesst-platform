import prisma from '@/lib/prisma'
import { AuditService } from '../audit/audit.service'
import { ReconcileInvoiceService } from '../billing/reconcile-invoice.service'
import { SignalService } from '../billing/signal.service'
import { AlertService } from '../billing/alert.service'

/**
 */
export const ProcessAsaasWebhookService = {
    execute: async (payload: any) => {
        const externalEventId = payload.id;
        const eventType = payload.event;
        console.log(`[ASAAS Webhook] Received event ${eventType} (${externalEventId})`);
        const existingEntry = await (prisma as any).webhookEventLog.findUnique({
            where: { externalEventId }
        });
        if (existingEntry && (existingEntry.status === 'PROCESSED' || existingEntry.status === 'IGNORED')) {
            console.warn(`[ASAAS Webhook] Event ${externalEventId} already processed. Skipping.`);
            return;
        }
        await (prisma as any).webhookEventLog.upsert({
            where: { externalEventId },
            create: {
                externalEventId,
                provider: 'ASAAS',
                eventType,
                payload,
                status: 'PENDING'
            },
            update: { payload }
        });
        try {
            switch (eventType) {
                case 'PAYMENT_RECEIVED':
                case 'PAYMENT_CONFIRMED':
                    await ProcessAsaasWebhookService.handlePaymentReceived(payload);
                    break;
                case 'PAYMENT_OVERDUE':
                    await ProcessAsaasWebhookService.handlePaymentOverdue(payload);
                    break;
                case 'PAYMENT_DELETED':
                    await ProcessAsaasWebhookService.handlePaymentDeleted(payload);
                    break;
                default:
                    console.log(`[ASAAS Webhook] Event ${eventType} not mapped. Ignoring.`);
                    await ProcessAsaasWebhookService.updateEventStatus(externalEventId, 'IGNORED');
                    return;
            }
            await ProcessAsaasWebhookService.updateEventStatus(externalEventId, 'PROCESSED');
        } catch (error: any) {
            console.error(`[ASAAS Webhook] Error processing event ${externalEventId}:`, error.message);
            await ProcessAsaasWebhookService.updateEventStatus(externalEventId, 'FAILED', error.message);
            throw error;
        }
    },
    handlePaymentReceived: async (payload: any) => {
        const { payment } = payload;
        const externalId = payment.id;
        const amountReceived = payment.value;
        return (prisma as any).$transaction(async (tx: any) => {
            const externalInvoice = await tx.externalInvoice.findUnique({
                where: { externalId },
                include: { invoice: { include: { contrato: true } } }
            });
            if (!externalInvoice) {
                throw new Error(`ExternalInvoice ${externalId} not found in system.`);
            }
            const invoice = externalInvoice.invoice;
            await tx.invoicePayment.create({
                data: {
                    invoiceId: invoice.id,
                    amount: amountReceived,
                    method: payment.billingType || 'UNKNOWN',
                    externalReference: externalId,
                    paidAt: new Date(payment.confirmedDate || payment.paymentDate || new Date()),
                    metadata: payment
                }
            });
            await ReconcileInvoiceService.execute(invoice.id);
            await SignalService.emit({
                type: 'PAYMENT_RECEIVED',
                severity: 'INFO',
                empresaClienteId: (invoice as any).contrato.empresaClienteId,
                entityId: invoice.id,
                entityType: 'Invoice',
                context: { amount: amountReceived, method: payment.billingType }
            });
        });
    },
    handlePaymentOverdue: async (payload: any) => {
        const { payment } = payload;
        const externalId = payment.id;
        const externalInvoice = await (prisma as any).externalInvoice.findUnique({
            where: { externalId },
            include: { invoice: { include: { contrato: true } } }
        });
        if (!externalInvoice) return;
        await (prisma as any).invoice.update({
            where: { id: externalInvoice.invoice.id },
            data: { status: 'OVERDUE' }
        });
        await AuditService.logFinancial({
            authorId: 'webhook_asaas',
            entityId: externalInvoice.invoice.id,
            entityType: 'Invoice',
            action: 'STATUS_OVERDUE',
            reason: 'Fatura marcada como OVERDUE via notificação do gateway.'
        });
        await AlertService.create({
            empresaClienteId: (externalInvoice.invoice as any).contrato.empresaClienteId,
            title: 'Fatura Vencida',
            message: `A fatura de ${externalInvoice.invoice.competenceMonth}/${externalInvoice.invoice.competenceYear} está em atraso.`,
            suggestedAction: 'Contatar o financeiro do cliente ou aguardar suspensão política.',
            severity: 'HIGH',
            metadata: { invoiceId: externalInvoice.invoice.id }
        });
        await SignalService.emit({
            type: 'INVOICE_OVERDUE',
            severity: 'HIGH',
            empresaClienteId: (externalInvoice.invoice as any).contrato.empresaClienteId,
            entityId: externalInvoice.invoice.id,
            entityType: 'Invoice'
        });
    },
    handlePaymentDeleted: async (payload: any) => {
        const { payment } = payload;
        const externalId = payment.id;
        const externalInvoice = await (prisma as any).externalInvoice.findUnique({
            where: { externalId },
            include: { invoice: true }
        });
        if (!externalInvoice) return;
        await (prisma as any).invoice.update({
            where: { id: externalInvoice.invoice.id },
            data: { status: 'CANCELED' }
        });
    },
    updateEventStatus: async (externalEventId: string, status: string, error?: string) => {
        await (prisma as any).webhookEventLog.update({
            where: { externalEventId },
            data: {
                status,
                error: error ?? null,
                processedAt: status === 'PROCESSED' ? new Date() : null
            }
        });
    }
}
