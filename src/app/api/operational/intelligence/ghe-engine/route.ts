import { NextResponse } from 'next/server'
import { IntelligenceService } from '@/domains/operational/intelligence.service'

/**
 * API Route para o GHE-ENGINE (OP-6).
 */
export async function GET(req: Request) {
    const { searchParams } = new URL(req.url)
    const unidadeId = searchParams.get('unidadeId')

    if (!unidadeId) {
        return NextResponse.json({ error: 'unidadeId é obrigatório' }, { status: 400 })
    }

    try {
        const suggestions = await IntelligenceService.suggestGHEs(unidadeId)
        return NextResponse.json(suggestions)
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 })
    }
}

export const dynamic = 'force-dynamic'
