
import prisma from '@/lib/prisma';
import { CopilotAction } from '../types';
import { registerAction } from './action.registry';

/**
 * [Phase 49] Ação: Solicitar Renovação de ASO
 * Cria um evento operacional 'REQUEST_ASO' e registra auditoria.
 */
export async function requestAsoRenewal(action: CopilotAction, context: { userId: string, empresaClienteId: string }) {
    const { employeeId } = action.payload;
    if (!employeeId) throw new Error("Missing employeeId in payload");

    // 1. Create Operational Event
    const event = await prisma.operationalEvent.create({
        data: {
            employeeId,
            type: 'REQUEST_ASO',
            status: 'PENDING',
            metadata: {
                origin: 'AI_COPILOT',
                requestedBy: context.userId
            },
            eventDate: new Date()
        }
    });

    // 2. [Optional] Create Audit Log
    await prisma.auditLog.create({
        data: {
            entityId: event.id,
            entityType: 'OperationalEvent',
            action: 'REQUEST_ASO_ai_assisted',
            authorId: context.userId,
            empresaClienteId: context.empresaClienteId,
            metadata: { actionLabel: action.label }
        }
    });

    return { success: true, message: "Solicitação de ASO enviada para a clínica.", eventId: event.id };
}

// Register
registerAction('REQUEST_ASO_RENEWAL', requestAsoRenewal);
