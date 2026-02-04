import prisma from '@/lib/prisma';
import { AuditService } from '../audit/audit.service';
import { CreditNote } from './entities/credit-note.entity';

const auditService = AuditService;

export interface IssueCreditNoteDTO {
    invoiceId: string;
    amount: number;
    reasonCode: 'OPERATIONAL_ERROR' | 'COURTESY' | 'RENEGOTIATION' | 'OTHER';
    description?: string;
    issuedById: string;
}

/**
 * [F2] IssueCreditNoteService
 * Orquestra a emissão formal de notas de crédito.
 * Princípio: Manual, auditado e imutável.
 */
export class IssueCreditNoteService {
    async execute(dto: IssueCreditNoteDTO) {
        console.log(`[IssueCreditNoteService] Issuing Credit Note for Invoice: ${dto.invoiceId}`);

        return prisma.$transaction(async (tx: any) => {
            // 1. Validar existência da fatura de origem
            const invoice = await tx.invoice.findUnique({
                where: { id: dto.invoiceId }
            });

            if (!invoice) throw new Error('Source invoice not found');

            // 2. [F2] Regra: A nota de crédito não pode exceder o valor original da fatura
            // (Embora possa ser acumulativa, aqui simplificamos para 1-para-1 ou limite de valor)
            if (dto.amount > Number(invoice.totalAmount)) {
                throw new Error('Credit note amount cannot exceed original invoice total.');
            }

            // 3. Criar a nota de crédito (Fato Imutável)
            const creditNote = await tx.creditNote.create({
                data: {
                    invoiceId: dto.invoiceId,
                    amount: dto.amount,
                    reasonCode: dto.reasonCode,
                    description: dto.description,
                    issuedById: dto.issuedById,
                    status: 'ACTIVE',
                    rawContext: {
                        invoiceSnapshot: {
                            id: invoice.id,
                            totalAmount: invoice.totalAmount,
                            status: invoice.status
                        }
                    }
                }
            });

            // 4. [F5] Auditoria
            await auditService.logFinancial({
                authorId: dto.issuedById,
                entityId: creditNote.id,
                entityType: 'CreditNote',
                action: 'CREDIT_ISSUANCE',
                reason: `Nota de crédito emitida para a fatura ${dto.invoiceId}. Motivo: ${dto.reasonCode}. Descrição: ${dto.description || 'N/A'}`,
                nextState: {
                    id: creditNote.id,
                    amount: dto.amount,
                    status: 'ACTIVE'
                }
            });

            return creditNote;
        });
    }
}
