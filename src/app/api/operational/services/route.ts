import { NextResponse } from 'next/server'
import { ClinicService } from '@/domains/operational/clinic-service.service'

export const dynamic = 'force-dynamic'

/**
 * GET /api/operational/services
 * Lista os serviços do catálogo.
 */
export async function GET() {
    try {
        const services = await ClinicService.listServices()
        return NextResponse.json(services)
    } catch (error: any) {
        console.error('[API_GET_SERVICES]', error)
        return NextResponse.json({ error: 'Falha ao buscar catálogo' }, { status: 500 })
    }
}

/**
 * POST /api/operational/services
 * Cadastra um novo serviço no DNA operacional.
 */
export async function POST(req: Request) {
    try {
        const body = await req.json()
        const service = await ClinicService.createService(body)
        return NextResponse.json(service)
    } catch (error: any) {
        console.error('[API_POST_SERVICE]', error)
        return NextResponse.json({ error: 'Falha ao cadastrar serviço' }, { status: 500 })
    }
}

/**
 * PUT /api/operational/services
 * Atualiza o status de um serviço.
 */
export async function PUT(req: Request) {
    try {
        const { id, status } = await req.json()
        if (!id || !status) return NextResponse.json({ error: 'ID e Status obrigatórios' }, { status: 400 })
        const service = await ClinicService.updateStatus(id, status)
        return NextResponse.json(service)
    } catch (error: any) {
        console.error('[API_PUT_SERVICE_STATUS]', error)
        return NextResponse.json({ error: 'Falha ao atualizar status' }, { status: 500 })
    }
}
