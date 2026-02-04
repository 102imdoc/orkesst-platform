import { NextResponse } from 'next/server';
import { ScenarioService, ScenarioAct } from '@/domains/operational/scenario.service';

export async function POST(request: Request) {
    try {
        const { act, companyId = 'company-preview' } = await request.json();
        
        if (!act) {
            return NextResponse.json({ error: 'Missing act parameter' }, { status: 400 });
        }

        const result = await ScenarioService.loadAct(act as ScenarioAct, companyId);
        return NextResponse.json(result);
    } catch (error: any) {
        console.error('[ScenarioAPI] Error:', error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
