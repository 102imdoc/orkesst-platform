
import { NextRequest, NextResponse } from 'next/server';
import { SimulationService } from '@/domains/operational/simulation.service';

/**
 * POST /api/operational/simulations/relocation-chain
 * Triggers the E2E SST Simulation "Resilience Movie".
 */
export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const { employeeId, authorId } = body;

        if (!employeeId) {
            return NextResponse.json({ error: 'Missing field: employeeId' }, { status: 400 });
        }

        console.log(`🎬 Starting Relocation Movie for Employee: ${employeeId}`);

        const movieLog = await SimulationService.runRelocationMovie(
            employeeId,
            authorId || 'sys-simulator'
        );

        return NextResponse.json(movieLog);
    } catch (e: any) {
        console.error("[API Simulation Relocation] Failed:", e);
        return NextResponse.json({ error: e.message || 'Internal Server Error' }, { status: 500 });
    }
}
