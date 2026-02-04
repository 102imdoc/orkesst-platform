
import { NextRequest, NextResponse } from 'next/server';
import { getEmployeeDashboard } from '@/app/operational/employees/[id]/services/getEmployeeDashboard';

export async function GET(req: NextRequest) {
    const { searchParams } = new URL(req.url);
    const employeeId = searchParams.get('employeeId') || 'maria-silva';
    
    try {
        const data = await getEmployeeDashboard(employeeId, {
            tenantId: 'tenant-1',
            userId: 'worker-1'
        });
        
        return NextResponse.json(data);
    } catch (error: any) {
        console.error('[API_COLABORADOR_DASHBOARD] Error:', error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
