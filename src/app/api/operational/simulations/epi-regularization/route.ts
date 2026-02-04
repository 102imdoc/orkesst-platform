import { NextResponse } from 'next/server';
import { SimulationService } from '@/domains/operational/simulation.service';

export async function POST(request: Request) {
    try {
        const { employeeId, authorId = 'sys-sim' } = await request.json();
        const result = await SimulationService.runEpiRegularizationMovie(employeeId, authorId);
        return NextResponse.json(result);
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
