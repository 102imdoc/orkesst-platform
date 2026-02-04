import prisma from '@/lib/prisma';

export class FinancialForensicService {
    /**
     * [D5] Reconstrói o dossiê financeiro de uma fatura sem depender de APIs externas.
     * Útil para disputas judiciais, auditoria compliance e transparência total.
     */
    async getInvoiceDossier(invoiceId: string) {
        console.log(`[FinancialForensicService] Generating forensic dossier for Invoice: ${invoiceId}`);

        const invoice = await prisma.invoice.findUnique({
            where: { id: invoiceId },
            include: {
                contrato: {
                    include: { empresaCliente: true }
                },
                items: true,
                payments: {
                    orderBy: { paidAt: 'asc' }
                },
                externalInvoice: true,
                creditNotes: true, // Notas de crédito originadas desta fatura
                appliedCreditNotes: true // Notas de crédito aplicadas NESTA fatura
            }
        });

        if (!invoice) throw new Error('Invoice not found');

        const inv = invoice as any;
        const totalPaid = inv.payments.reduce((acc: number, p: any) => acc + Number(p.amount), 0);

        // Calcular abatimentos de notas de crédito aplicadas
        const totalCredits = inv.appliedCreditNotes.reduce((acc: number, cn: any) => acc + Number(cn.amount), 0);
        const balance = Math.max(0, Number(inv.totalAmount) - totalPaid);

        return {
            metadata: {
                generatedAt: new Date(),
                version: '1.1',
                integrityHash: 'sha256-mock-integrity-hash'
            },
            identity: {
                invoiceId: inv.id,
                contratoId: inv.contratoId,
                cliente: inv.contrato.empresaCliente.name,
                competence: `${inv.competenceMonth}/${inv.competenceYear}`
            },
            ledger: {
                originalAmount: Number(inv.totalAmount) + totalCredits, // Reconstruir o valor pré-ajuste
                totalCredits,
                finalAmount: Number(inv.totalAmount),
                totalPaid,
                balance,
                status: inv.status
            },
            timeline: [
                ...inv.payments.map((p: any) => ({
                    event: 'PAYMENT_RECEIPT',
                    date: p.paidAt,
                    amount: Number(p.amount),
                    method: p.method,
                    providerReference: p.externalReference
                })),
                ...inv.appliedCreditNotes.map((cn: any) => ({
                    event: 'CREDIT_APPLIED',
                    date: cn.issuedAt,
                    amount: Number(cn.amount),
                    reason: cn.reasonCode,
                    ref: cn.invoiceId // Fatura de origem do crédito
                }))
            ].sort((a, b) => a.date.getTime() - b.date.getTime()),
            externalEvidence: inv.externalInvoice ? {
                provider: inv.externalInvoice.provider,
                externalId: inv.externalInvoice.externalId,
                snapshot: inv.externalInvoice.rawPayload
            } : null
        };
    }
}
