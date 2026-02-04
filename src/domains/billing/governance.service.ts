import prisma from '@/lib/prisma';
import { SignalService } from './signal.service';
import { AlertService } from './alert.service';
/**
 */
export const FinancialGovernanceService = {
    updateContractExposure: async (contratoId: string) => {
        console.log(`[FinancialGovernanceService] Updating Exposure for Contract: ${contratoId}`);
        const overdueInvoices = await (prisma as any).invoice.findMany({
            where: {
                contratoId,
                status: 'OVERDUE'
            }
        });
        const totalOverdue = overdueInvoices.reduce((acc: number, inv: any) => acc + Number(inv.totalAmount), 0);
        if (totalOverdue > 5000 || overdueInvoices.length >= 2) {
            await FinancialGovernanceService.applySuspension(contratoId, 'VENCIMENTO_EXCEDIDO');
        }
    },
    applySuspension: async (contratoId: string, reason: string) => {
        await (prisma as any).contrato.update({
            where: { id: contratoId },
            data: { status: 'SUSPENDED' }
        });
        const contrato = await (prisma as any).contrato.findUnique({ where: { id: contratoId } });
        await SignalService.emit({
            type: 'SUSPENSION_APPLIED',
            severity: 'CRITICAL',
            empresaClienteId: contrato?.empresaClienteId || 'unknown',
            entityId: contratoId,
            entityType: 'Contract',
            context: { reason }
        });
        await AlertService.create({
            empresaClienteId: contrato?.empresaClienteId || 'unknown',
            title: 'Contrato Suspenso',
            message: `O contrato foi suspenso por: ${reason}`,
            severity: 'CRITICAL',
            suggestedAction: 'Verificar faturas em aberto e contatar o cliente.'
        });
    }
}
