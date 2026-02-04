
import { NextResponse } from 'next/server'
import { SimulationService } from '@/domains/operational/simulation.service'

export async function POST(request: Request) {
    try {
        const body = await request.json()
        const { employeeId } = body

        if (!employeeId) {
            return NextResponse.json({ error: 'employeeId is required' }, { status: 400 })
        }

        const movie = await SimulationService.runEpiMitigationMovie(employeeId, 'sys-simulation-p56')
        
        return NextResponse.json(movie)
    } catch (error: any) {
        console.error('[EPI_SIMULATION_ERROR]', error)
        return NextResponse.json({ error: error.message }, { status: 500 })
    }
}
