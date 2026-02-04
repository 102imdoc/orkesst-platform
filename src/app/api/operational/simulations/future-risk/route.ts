import { NextResponse } from 'next/server';
import { SimulationService } from '@/domains/operational/simulation.service';

export async function POST(request: Request) {
    try {
        const { empresaClienteId = 'company-1', authorId = 'sys-sim' } = await request.json();
        const result = await SimulationService.runFutureRiskMovie(empresaClienteId, authorId);
        return NextResponse.json(result);
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
