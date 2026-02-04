import { NextResponse } from 'next/server';
import { EcosystemService } from '@/domains/operational/ecosystem.service';

export async function POST() {
    try {
        const result = await EcosystemService.runNocMovie();
        return NextResponse.json(result);
    } catch (error: any) {
        console.error('[NocMovieAPI] Error:', error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
