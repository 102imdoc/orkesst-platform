import { NextRequest, NextResponse } from 'next/server';
import { BillingAdvisoryService } from '@/domains/operational/billingAdvisory.service';

export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params;
    
    try {
        const result = await BillingAdvisoryService.run(id);
        return NextResponse.json(result);
    } catch (error: any) {
        console.error(`[BillingAdvisoryAPI] Error for company ${id}:`, error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
