
import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export const dynamic = 'force-dynamic';

/**
 * GET /api/financial/consumption/events
 * Retorna eventos de consumo (IA, eSocial, etc) para o Dashboard FinOps.
 */
export async function GET() {
    try {
        // Buscar logs que tenham custo associado ou sejam de relevância financeira
        // No mundo real, filtraríamos por data, tenant, etc.
        const logs = await (prisma as any).auditLog.findMany({
            where: {
                OR: [
                    { action: 'AI_COPILOT_INTERACTION' },
                    { action: 'ESOCIAL_TRANSMISSION' },
                    { action: 'CERTIFY_LEGAL_DOSSIER' }
                ]
            },
            orderBy: { createdAt: 'desc' },
            take: 50
        });

        const events = logs.map((log: any) => {
            const meta = log.metadata || {};
            const cost = meta.cost?.value || 0;
            const currency = meta.cost?.currency || 'BRL';

            let status = 'PENDING_BILLING';
            if (log.action === 'ESOCIAL_TRANSMISSION') status = 'AUTHORIZED';
            if (log.action === 'CERTIFY_LEGAL_DOSSIER') status = 'AUTHORIZED'; // Cobrança direta
            if (cost > 0) status = 'PENDING_BILLING'; // IA por padrão é cobrável

            return {
                id: log.id,
                type: mapActionToLabel(log.action),
                date: new Date(log.createdAt).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }),
                origin: log.userId,
                status: status,
                impact: `R$ ${cost.toFixed(2)}`,
                rawCost: cost
            };
        });

        // Calcular totais
        const totalEstimated = events.reduce((acc: number, curr: any) => acc + curr.rawCost, 0);

        return NextResponse.json({
            events,
            summary: {
                totalEstimated,
                count: events.length,
                quota: 45 // Mock quota percentage
            }
        });

    } catch (error: any) {
        console.error('Error fetching consumption events:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}

function mapActionToLabel(action: string) {
    if (action === 'AI_COPILOT_INTERACTION') return 'Processamento IA (Copilot)';
    if (action === 'ESOCIAL_TRANSMISSION') return 'Transmissão Governamental';
    if (action === 'CERTIFY_LEGAL_DOSSIER') return 'Dossiê Forense Certificado (SST+CAT)';
    return action;
}
