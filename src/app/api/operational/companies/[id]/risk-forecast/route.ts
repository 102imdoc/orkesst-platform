import { NextResponse } from 'next/server';
import { RiskForecastService } from '@/domains/operational/riskForecast.service';

export async function GET(
    request: Request,
    { params }: { params: any }
) {
    try {
        const { id: companyId } = await params;
        const result = await RiskForecastService.run(companyId);

        return NextResponse.json(result);
    } catch (error: any) {
        console.error('[RiskForecastAPI] Error:', error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
