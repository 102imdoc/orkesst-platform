import { NextResponse } from 'next/server'
import { EmployeeService } from '@/domains/operational/employee.service'

export const dynamic = 'force-dynamic'

/**
 * GET /api/operational/employees?empresaId=...&unidadeId=...
 * Lista os colaboradores com base nos filtros operacionais.
 */
export async function GET(req: Request) {
    try {
        const { searchParams } = new URL(req.url)
        const empresaId = searchParams.get('empresaId')
        const unidadeId = searchParams.get('unidadeId') || undefined
        const timelineId = searchParams.get('timelineId')
        
        // MOCK_TENANT: Resolve from session/subdomain in real scenario
        const tenantId = 'tenant-1'

        if (timelineId) {
            const timeline = await EmployeeService.getTimeline(timelineId)
            return NextResponse.json(timeline)
        }

        if (!empresaId) return NextResponse.json({ error: 'empresaId obrigatorio' }, { status: 400 })

        const employees = await EmployeeService.listEmployees({ tenantId, empresaId, unidadeId })
        return NextResponse.json(employees)
    } catch (error: any) {
        console.error('[API_GET_EMPLOYEES]', error)
        return NextResponse.json({ error: 'Falha ao buscar colaboradores' }, { status: 500 })
    }
}

/**
 * POST /api/operational/employees
 * Gerencia o ciclo de vida: Criação e Movimentação.
 */
export async function POST(req: Request) {
    try {
        const body = await req.json()
        const { type, ...payload } = body

        if (type === 'CREATE') {
            const result = await EmployeeService.createEmployee({
                ...payload,
                authorId: payload.authorId || 'user_dev_01'
            })
            return NextResponse.json(result)
        }

        if (type === 'MOVE') {
            const result = await EmployeeService.moveEmployee({
                ...payload,
                authorId: payload.authorId || 'user_dev_01'
            })
            return NextResponse.json(result)
        }

        return NextResponse.json({ error: 'Acao invalida' }, { status: 400 })
    } catch (error: any) {
        console.error('[API_POST_EMPLOYEES]', error)
        return NextResponse.json({ error: 'Erro ao processar operacao de colaborador' }, { status: 500 })
    }
}
