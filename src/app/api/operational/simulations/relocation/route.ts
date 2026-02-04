
import { NextResponse } from 'next/server'
import { SimulationService } from '@/domains/operational/simulation.service'

export async function POST(request: Request) {
    try {
        const { employeeId, authorId } = await request.json()
        
        if (!employeeId) {
            return NextResponse.json({ error: 'Employee ID is required.' }, { status: 400 })
        }

        const movie = await SimulationService.runRelocationMovie(employeeId, authorId || 'sys-simulation')
        
        return NextResponse.json(movie)
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 })
    }
}
