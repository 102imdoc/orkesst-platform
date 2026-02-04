import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'
import { DecisionTraceService } from '@/domains/audit/decision-trace.service'

/**
 * GET /api/operational/employees/[id]/traces
 * Retorna o histórico de trilhas decisórias forenses do colaborador.
 */
export async function GET(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id: employeeId } = await params
        const traces = await (prisma as any).auditLog.findMany({
            where: {
                entityId: employeeId,
                action: { in: ['SST_COMPLIANCE_TRACE', 'AI_COPILOT_INTERACTION', 'ESOCIAL_TRANSMISSION'] }
            },
            orderBy: { createdAt: 'desc' }
        })

        // Mapear os logs para o formato que o ForensicTraceViewer espera
        const formattedTraces = traces.map((log: any) => ({
            id: log.id,
            timestamp: log.createdAt || log.metadata?.timestamp,
            action: log.action,
            score: log.metadata?.score,
            status: log.metadata?.status,
            findings: log.metadata?.findings,
            context: log.metadata?.context,
            metadata: log.metadata || {}
        }))

        return NextResponse.json(formattedTraces)
    } catch (error: any) {
        console.error('[API_TRACES]', error)
        return NextResponse.json(
            { error: 'Falha ao recuperar trilhas forenses.' },
            { status: 500 }
        )
    }
}
