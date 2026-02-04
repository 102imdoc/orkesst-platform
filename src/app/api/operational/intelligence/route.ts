import { NextResponse } from 'next/server'
import { IntelligenceService } from '@/domains/operational/intelligence.service'

export const dynamic = 'force-dynamic'

/**
 * GET /api/operational/intelligence?unidadeId=...
 * Retorna sugestões de GHE para a unidade.
 */
export async function GET(req: Request) {
    try {
        const { searchParams } = new URL(req.url)
        const unidadeId = searchParams.get('unidadeId')

        if (!unidadeId) return NextResponse.json({ error: 'unidadeId obrigatorio' }, { status: 400 })

        const suggestions = await IntelligenceService.suggestGHEs(unidadeId)

        return NextResponse.json({ suggestions })
    } catch (error: any) {
        console.error('[API_GET_INTELLIGENCE]', error)
        return NextResponse.json({ error: 'Falha ao buscar insights de inteligencia' }, { status: 500 })
    }
}

/**
 * POST /api/operational/intelligence
 * Dispara verificacao de impacto manual (opcional).
 */
export async function POST(req: Request) {
    try {
        const body = await req.json()
        const { action, ...payload } = body

        if (action === 'CHECK_IMPACT') {
            const impactedCount = await IntelligenceService.checkDocumentImpact(payload)
            return NextResponse.json({ impactedCount })
        }

        return NextResponse.json({ error: 'Acao invalida' }, { status: 400 })
    } catch (error: any) {
        console.error('[API_POST_INTELLIGENCE]', error)
        return NextResponse.json({ error: 'Erro ao processar inteligencia' }, { status: 500 })
    }
}
