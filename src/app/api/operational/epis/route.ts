import { NextResponse } from 'next/server'
import { EpiService } from '@/domains/operational/epi.service'

/**
 * API Route para Gestão de EPIs (OP-8).
 */
export async function GET(req: Request) {
    const { searchParams } = new URL(req.url)
    const employeeId = searchParams.get('employeeId')

    try {
        if (employeeId) {
            const status = await EpiService.getEmployeeEpiStatus(employeeId)
            return NextResponse.json(status)
        }

        // Em prod, listaria o catálogo filtrado
        return NextResponse.json({ message: 'EpiCatalog list placeholder' })
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 })
    }
}

export async function POST(req: Request) {
    const body = await req.json()
    const { type, ...data } = body

    try {
        switch (type) {
            case 'CREATE_EPI':
                const newEpi = await EpiService.createEpi(data)
                return NextResponse.json(newEpi)

            case 'REGISTER_DELIVERY':
                const delivery = await EpiService.registerDelivery(data)
                return NextResponse.json(delivery)

            case 'REQUIRE_EPI':
                const requirement = await EpiService.requireEpiForGHE(data.gheId, data.epiId, data.mandatory)
                return NextResponse.json(requirement)

            default:
                return NextResponse.json({ error: 'Operação não suportada' }, { status: 400 })
        }
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 })
    }
}

export const dynamic = 'force-dynamic'
