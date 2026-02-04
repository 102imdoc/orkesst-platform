import { NextResponse } from 'next/server'
import { MappingService } from '@/domains/operational/mapping.service'
import prisma from '@/lib/prisma'

export const dynamic = 'force-dynamic'

/**
 * GET /api/operational/mapping?unidadeId=...
 * Retorna todos os GHEs e mapeamentos da unidade.
 */
export async function GET(req: Request) {
    try {
        const { searchParams } = new URL(req.url)
        const unidadeId = searchParams.get('unidadeId')

        // Se unidadeId omitido, pode retornar lista geral ou erro dependendo da necessidade
        if (!unidadeId) return NextResponse.json({ error: 'unidadeId obrigatorio' }, { status: 400 })

        // Busca simplificada (em um cenário real, incluiríamos relações)
        const result = {
            ghes: await (prisma as any).gHE.findMany({
                where: { unidadeId, status: 'ACTIVE' },
                include: { 
                    compositions: {
                        include: { sector: true, posto: true, cargo: true }
                    }
                }
            }),
            appliedServices: await prisma.servicoAplicado.findMany({
                where: { status: 'ACTIVE' }
                // Nota: Filtragem por unidadeId em ServicoAplicado exigiria joins ou campos extras no model
            })
        }

        return NextResponse.json(result)
    } catch (error: any) {
        console.error('[API_GET_MAPPING]', error)
        return NextResponse.json({ error: 'Falha ao buscar mapeamentos' }, { status: 500 })
    }
}

/**
 * POST /api/operational/mapping
 * Gerencia a criacao de GHEs e Aplicacao de Servicos.
 */
export async function POST(req: Request) {
    try {
        const body = await req.json()
        const { type, ...payload } = body

        let result
        switch (type) {
            case 'GHE':
                result = await MappingService.createGHE(payload)
                break
            case 'UPDATE_GHE':
                result = await MappingService.updateGHEComposition(payload)
                break
            case 'APPLY_SERVICE':
                result = await MappingService.applyService(payload)
                break
            case 'CLONE_GHE':
                result = await MappingService.cloneGHE(payload.sourceGheId, payload.targetUnidadeId, payload.authorId)
                break
            case 'ASSOCIATE_RISK':
                result = await MappingService.associateRisk(payload)
                break
            default:
                return NextResponse.json({ error: 'Tipo de operacao invalido' }, { status: 400 })
        }

        return NextResponse.json(result)
    } catch (error: any) {
        console.error('[API_POST_MAPPING]', error)
        return NextResponse.json({ error: 'Falha na operacao de mapeamento' }, { status: 500 })
    }
}
