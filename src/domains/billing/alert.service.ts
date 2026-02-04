import prisma from '@/lib/prisma';
export interface CreateAlertInput {
    empresaClienteId: string;
    title: string;
    message: string;
    severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
    suggestedAction?: string;
    metadata?: any;
}
/**
 */
export const AlertService = {
    create: async (input: CreateAlertInput) => {
        return (prisma as any).alert.create({
            data: {
                empresaClienteId: input.empresaClienteId,
                title: input.title,
                message: input.message,
                severity: input.severity,
                suggestedAction: input.suggestedAction,
                metadata: input.metadata,
                isRead: false
            }
        });
    },
    resolve: async (alertId: string, resolutionReason: string) => {
        return (prisma as any).alert.update({
            where: { id: alertId },
            data: {
                isRead: true,
                readAt: new Date(),
                metadata: {
                    resolutionReason,
                    resolvedAt: new Date()
                }
            }
        });
    }
}
