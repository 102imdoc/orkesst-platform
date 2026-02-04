import { NextResponse } from 'next/server'
import { StructureService } from '@/domains/operational/structure.service'

export const dynamic = 'force-dynamic'

/**
 * GET /api/operational/structure?companyId=...
 * Retorna a arvore completa da empresa.
 */
export async function GET(req: Request) {
    try {
        const { searchParams } = new URL(req.url)
        const companyId = searchParams.get('companyId')

        if (!companyId) return NextResponse.json({ error: 'companyId obrigatorio' }, { status: 400 })

        const structure = await StructureService.getFullStructure(companyId)
        return NextResponse.json(structure)
    } catch (error: any) {
        console.error('[API_GET_STRUCTURE]', error)
        return NextResponse.json({ error: 'Falha ao buscar estrutura' }, { status: 500 })
    }
}

/**
 * POST /api/operational/structure
 * Gerencia a criacao de nos (Unidade, Setor, Cargo).
 */
export async function POST(req: Request) {
    try {
        const body = await req.json()
        const { type, ...payload } = body

        let result
        switch (type) {
            case 'UNIT':
                result = await StructureService.createUnidade(payload)
                break
            case 'SECTOR':
                result = await StructureService.createSetor(payload)
                break
            case 'WORKSTATION':
                result = await StructureService.createPostoTrabalho(payload)
                break
            case 'ROLE':
                result = await StructureService.createCargo(payload)
                break
            case 'SNAPSHOT':
                result = await StructureService.createSnapshot(
                    payload.empresaClienteId,
                    payload.versionLabel,
                    payload.reason,
                    payload.authorId
                )
                break
            default:
                return NextResponse.json({ error: 'Tipo de operacao invalido' }, { status: 400 })
        }

        return NextResponse.json(result)
    } catch (error: any) {
        console.error('[API_POST_STRUCTURE]', error)
        return NextResponse.json({ error: 'Falha na operacao de estrutura' }, { status: 500 })
    }
}
