import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'
import { CausalAnalysisService } from '@/domains/operational/causal-analysis.service'
import { MappingService } from '@/domains/operational/mapping.service'
import { ExecutionService } from '@/domains/operational/execution.service'

/**
 * GET /api/simulations/trace-causality
 * Simula um cenário de falha de proteção para testar a inteligência proativa.
 */
export async function GET() {
    console.log('🚀 Iniciando Simulação de Cadeia Causal (Falha de Proteção)...')

    try {
        // 1. Encontrar Maria Silva
        const employee = await (prisma as any).employee.findFirst({
            where: { name: 'Maria Silva' }
        })

        if (!employee) throw new Error('Maria Silva não encontrada. Execute a simulação de PPP primeiro.')

        // 2. Cenário: Adicionar Risco de Ruído sem EPI correspondente
        const unidade = await (prisma as any).unidade.findFirst()
        const setupPosto = await (prisma as any).postoTrabalho.findFirst()

        const noiseRisk = await (prisma as any).riskInventory.create({
            data: { 
                agent: 'RUÍDO ACIMA DO LIMITE', 
                type: 'FISICO', 
                unidadeId: unidade.id 
            }
        })

        await MappingService.associateRisk({
            riskId: noiseRisk.id,
            targetType: 'POSTO',
            targetId: setupPosto.id,
            severity: 4, // Crítico
            probability: 4,
            authorId: 'CAUSAL_SIMULATOR'
        })

        // 3. Analisar Lacunas
        const analysisBefore = await CausalAnalysisService.analyzeComplianceGaps(employee.id, 'CAUSAL_SIMULATOR')

        return NextResponse.json({
            success: true,
            scenario: 'Risco de Ruído adicionado sem Protetor Auricular no histórico.',
            analysis: analysisBefore,
            recommendation: analysisBefore.score < 50 ? 'BLOQUEIO DE OPERAÇÃO RECOMENDADO' : 'OK'
        })

    } catch (error: any) {
        console.error('❌ Falha na simulação causal:', error)
        return NextResponse.json({ success: false, error: error.message }, { status: 500 })
    }
}
