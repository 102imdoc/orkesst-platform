import { NextResponse } from 'next/server'
import { CausalAnalysisService } from '@/domains/operational/causal-analysis.service'

/**
 * GET /api/operational/employees/[id]/compliance
 * Retorna a análise de conformidade proativa e lacunas forenses.
 */
export async function GET(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id: employeeId } = await params
        const authorId = 'SYSTEM_COMPLIANCE_MONITOR'

        const analysis = await CausalAnalysisService.analyzeComplianceGaps(employeeId, authorId)

        return NextResponse.json(analysis)
    } catch (error: any) {
        console.error('[API_COMPLIANCE_ANALYSIS]', error)
        return NextResponse.json(
            { error: 'Falha ao analisar conformidade técnica.' },
            { status: 500 }
        )
    }
}
