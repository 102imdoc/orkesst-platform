import { NextResponse } from 'next/server';
import { EcosystemService } from '@/domains/operational/ecosystem.service';

export async function GET() {
    try {
        const pulse = await EcosystemService.getGlobalPulse();
        return NextResponse.json(pulse);
    } catch (error: any) {
        console.error('[EcosystemPulseAPI] Error:', error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
