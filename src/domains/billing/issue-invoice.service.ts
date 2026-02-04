import prisma from '@/lib/prisma';
import { BillingGatewayService } from '../billing-gateway/billing-gateway.service';
import { AuditService } from '../audit/audit.service';
import { ExternalInvoice } from './entities/external-invoice.entity';

export const IssueInvoiceToGatewayService = {
    async execute(invoiceId: string) {
        console.log(`[IssueInvoiceService] Starting emission for Invoice: ${invoiceId}`);

        return prisma.$transaction(async (tx: any) => {
            // 1. Localizar e validar a Fatura (Snapshot Financeiro)
            const invoice = await tx.invoice.findUnique({
                where: { id: invoiceId },
                include: {
                    contrato: { include: { empresaCliente: true } },
                    externalInvoice: true,
                },
            });

            // --- B1: Validações de Pré-condição ---
            if (!invoice) throw new Error('Invoice not found');

            // B1: Regra de Ouro - Idempotência
            if (invoice.externalInvoice) {
                console.warn(`[IssueInvoiceService] Invoice ${invoiceId} already has an external registration. Returning existing reference.`);
                return invoice;
            }

            // B1: Validação de Estado
            if (invoice.status !== 'OPEN') {
                throw new Error(`Invoice status is ${invoice.status}. Only 'OPEN' invoices can be issued to gateway.`);
            }

            // B1: Validação de Valor
            if (Number(invoice.totalAmount) <= 0) {
                throw new Error('Cannot issue an invoice with zero or negative value.');
            }

            const cliente = invoice.contrato.empresaCliente;
            if (!cliente.name) throw new Error('Client name is missing for billing.');

            // 2. Garantir Cliente no Gateway (ASAAS)
            let externalCustomerId = cliente.externalCustomerId;
            if (!externalCustomerId) {
                console.log(`[IssueInvoiceService] Creating external customer for client: ${cliente.name}`);
                const gatewayCustomer = await BillingGatewayService.createCustomer({
                    name: cliente.name,
                    cpfCnpj: '00000000000', // Em prod: cliente.cnpj
                    email: 'financeiro@empresa.com' // Em prod: cliente.emailFinanceiro
                });
                externalCustomerId = gatewayCustomer.externalId;

                await tx.empresaCliente.update({
                    where: { id: cliente.id },
                    data: { externalCustomerId },
                });
            }

            // 3. Criar Fatura no Gateway via Orquestrador (Snapshot Imutável)
            const externalResult = await BillingGatewayService.issueCharge({
                externalCustomerId: externalCustomerId!,
                amount: Number(invoice.totalAmount),
                dueDate: invoice.dueDate,
                description: `Fatura ${invoice.competenceMonth}/${invoice.competenceYear} - Orkesst All in One`,
                externalReference: invoice.id,
            });

            // 4. Mapear para Entidade do Domínio (Snapshot Imutável)
            const externalProps = ExternalInvoice.fromProviderResponse(
                invoice.id,
                'ASAAS',
                externalResult
            );

            // 5. Registrar ExternalInvoice
            await tx.externalInvoice.create({
                data: externalProps,
            });

            // 6. Atualizar Status Interno
            const updatedInvoice = await tx.invoice.update({
                where: { id: invoice.id },
                data: { status: 'EXTERNAL_PENDING' },
            });

            // 7. Auditoria (B4)
            await AuditService.logFinancial({
                authorId: 'system_billing_engine',
                entityId: invoice.id,
                entityType: 'Invoice',
                action: 'ISSUE_TO_GATEWAY',
                reason: `Fatura emitida com sucesso. Gateway: ASAAS, ID Externo: ${externalResult.externalId}, Vencimento: ${invoice.dueDate.toLocaleDateString()}`,
            });

            console.log(`[IssueInvoiceService] Emission completed for Invoice: ${invoiceId}`);
            return updatedInvoice;
        });
    }
}
