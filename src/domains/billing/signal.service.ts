import prisma from '@/lib/prisma';

export interface EmitSignalDTO {
    type: 'INVOICE_CREATED' | 'INVOICE_EMITTED' | 'INVOICE_OVERDUE' | 'PAYMENT_RECEIVED' | 'SUSPENSION_APPLIED' | 'SUSPENSION_REVERSED' | 'QUOTA_THRESHOLD';
    severity: 'INFO' | 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
    empresaClienteId: string;
    entityId?: string;
    entityType?: string;
    context?: any;
}

/**
 * [G2] SignalService
 * Responsável por emitir "sinais" de domínio financeiro.
 */
export const SignalService = {
    emit: async (dto: EmitSignalDTO) => {
        console.log(`[SignalService] Emitting Signal: ${dto.type} (${dto.severity}) for Client ${dto.empresaClienteId}`);

        return (prisma as any).domainSignal.create({
            data: {
                type: dto.type,
                severity: dto.severity,
                empresaClienteId: dto.empresaClienteId,
                entityId: dto.entityId,
                entityType: dto.entityType,
                context: dto.context,
                occurredAt: new Date()
            }
        });
    },

    /**
     * Busca sinais recentes para uma clínica.
     */
    getRecentSignals: async (empresaClienteId: string, limit = 20) => {
        return (prisma as any).domainSignal.findMany({
            where: { empresaClienteId },
            orderBy: { occurredAt: 'desc' },
            take: limit
        });
    }
}
