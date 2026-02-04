import { NextResponse } from 'next/server'
import { ActionCenterService } from '@/domains/operational/action-center.service'

/**
 * GET /api/audit/actions/pending
 * Retorna a lista global de lacunas técnicas e ações recomendadas.
 */
export async function GET() {
    try {
        const actions = await ActionCenterService.getGlobalPendingActions()
        return NextResponse.json(actions)
    } catch (error: any) {
        console.error('[API_PENDING_ACTIONS]', error)
        return NextResponse.json(
            { error: 'Falha ao buscar ações de conformidade.' },
            { status: 500 }
        )
    }
}

/**
 * POST /api/audit/actions/resolve
 * Resolve ações em massa.
 */
export async function POST(req: Request) {
    try {
        const { actionIds } = await req.json()
        const authorId = 'SYSTEM_DASHBOARD_ENGINE'

        const result = await ActionCenterService.resolveActionsBulk(actionIds, authorId)

        return NextResponse.json(result)
    } catch (error: any) {
        console.error('[API_RESOLVE_ACTIONS]', error)
        return NextResponse.json(
            { error: 'Falha ao resolver ações.' },
            { status: 500 }
        )
    }
}
