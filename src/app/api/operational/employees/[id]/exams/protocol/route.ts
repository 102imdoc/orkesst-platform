import { NextResponse } from 'next/server'
import { ExamService } from '@/domains/operational/exam.service'

/**
 * Endpoint para gerar protocolo de exames (OP-7.2).
 */
export async function POST(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id: employeeId } = await params
        
        // Em um cenário real, o authorId viria da sessão (next-auth)
        const authorId = 'USER_DASHBOARD_SESSION'

        const protocol = await ExamService.generateProtocol(employeeId, authorId)
        
        return NextResponse.json({
            success: true,
            protocolId: protocol.id,
            metadata: protocol.metadata
        })
    } catch (e: any) {
        console.error('Erro ao gerar protocolo de exames:', e)
        return NextResponse.json(
            { error: e.message || 'Erro interno ao gerar protocolo.' },
            { status: 400 }
        )
    }
}
