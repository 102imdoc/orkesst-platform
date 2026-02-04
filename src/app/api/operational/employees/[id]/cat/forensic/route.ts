import { NextResponse } from 'next/server'
import { CatForensicService } from '@/domains/operational/cat-forensic.service'

/**
 * GET /api/operational/employees/[id]/cat/forensic
 * Retorna a análise de nexo causal para todos os acidentes do trabalhador.
 */
export async function GET(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id: employeeId } = await params
        
        // Em um cenário real, buscaríamos todas as CATs do funcionário
        // Para o demo, vamos assumir que queremos a análise da CAT mais recente se existir
        // Ou simulamos uma análise vazia.
        const analysis = await CatForensicService.analyzeCausalCorrelation('latest', employeeId) 
        // Nota: Passamos 'latest' ou um ID real. Aqui o service será ajustado ou mockado.

        return NextResponse.json([analysis])
    } catch (error: any) {
        console.error('[API_CAT_FORENSIC]', error)
        return NextResponse.json(
            { error: 'Falha ao processar análise forense de CAT.' },
            { status: 500 }
        )
    }
}
