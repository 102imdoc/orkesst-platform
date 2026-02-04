import { NextResponse } from 'next/server'
export const dynamic = 'force-dynamic';

import { AuditService } from '@/domains/audit/audit.service'

const auditService = AuditService

export async function GET(
    req: Request,
    { params }: { params: Promise<{ eventId: string }> }
) {
    const auditService = AuditService;

    try {
        const { eventId } = await params

        if (!eventId) {
            return NextResponse.json({ error: 'ID do evento obrigatório' }, { status: 400 })
        }

        // Busca o dossiê forense completo do evento
        const dossier = await auditService.buildEventDossier(eventId)

        return NextResponse.json(dossier)
    } catch (error: any) {
        console.error('[API_AUDIT_DOSSIER]', error)
        return NextResponse.json(
            { error: 'Erro interno ao recuperar dossiê de auditoria' },
            { status: 500 }
        )
    }
}
