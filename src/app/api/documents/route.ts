import { NextResponse } from 'next/server'
import { DocumentService } from '@/domains/operational/document.service'
import { AIDocumentAssistant } from '@/domains/operational/document-assistant.service'

/**
 * API Route para Motor de Documentos (OP-6).
 */
export async function GET(req: Request) {
    const { searchParams } = new URL(req.url)
    const documentId = searchParams.get('documentId')
    
    try {
        if (documentId) {
            const history = await DocumentService.getDocumentHistory(documentId)
            return NextResponse.json(history)
        }
        
        // Em prod, listaria documentos filtrados
        return NextResponse.json({ message: 'Document list placeholder' })
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 })
    }
}

export async function POST(req: Request) {
    const body = await req.json()
    const { type, ...data } = body

    try {
        switch (type) {
            case 'PGR':
                const pgr = await DocumentService.generatePGR(data)
                return NextResponse.json(pgr)

            case 'PPP':
                const ppp = await DocumentService.generatePPP(data)
                return NextResponse.json(ppp)

            case 'COMPARE':
                const comparison = await DocumentService.compareVersions(data.versionId1, data.versionId2)
                return NextResponse.json(comparison)

            case 'AI_VALIDATE':
                const validation = await AIDocumentAssistant.validateDocumentCompleteness(data.versionId)
                return NextResponse.json(validation)

            case 'AI_EXPLAIN':
                const explanation = await AIDocumentAssistant.explainRiskInclusion(data.versionId, data.agent)
                return NextResponse.json(explanation)

            case 'AI_SUGGEST_MEASURES':
                const suggestions = await AIDocumentAssistant.suggestControlMeasures(data.riskType, data.agent)
                return NextResponse.json(suggestions)

            default:
                return NextResponse.json({ error: 'Operação não suportada' }, { status: 400 })
        }
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 })
    }
}

export const dynamic = 'force-dynamic'
