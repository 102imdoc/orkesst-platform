import { NextResponse } from 'next/server'
import { ExecutionService } from '@/domains/operational/execution.service'

/**
 * API Route para Execução Operacional (OP-5).
 */
export async function GET(req: Request) {
    const { searchParams } = new URL(req.url)
    const employeeId = searchParams.get('employeeId')
    
    try {
        if (employeeId) {
            const timeline = await ExecutionService.getEmployeeHistory(employeeId)
            return NextResponse.json(timeline)
        }
        
        // Em prod, listaria eventos filtrados
        return NextResponse.json({ message: 'Event list placeholder' })
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 })
    }
}

export async function POST(req: Request) {
    const body = await req.json()
    const { type, ...data } = body

    try {
        switch (type) {
            case 'ASO':
                const asoEvent = await ExecutionService.executeASO(data)
                return NextResponse.json(asoEvent)

            case 'EPI_DELIVERY':
                const epiEvent = await ExecutionService.deliverEPI(data)
                return NextResponse.json(epiEvent)

            case 'TRAINING':
                const trainingEvent = await ExecutionService.registerTraining(data)
                return NextResponse.json(trainingEvent)

            default:
                return NextResponse.json({ error: 'Tipo de evento não suportado' }, { status: 400 })
        }
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 })
    }
}

export const dynamic = 'force-dynamic'
