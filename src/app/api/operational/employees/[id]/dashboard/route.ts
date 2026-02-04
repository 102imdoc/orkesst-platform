import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'
import { getEmployeeDashboard } from '@/app/operational/employees/[id]/services/getEmployeeDashboard'

/**
 * GET /api/operational/employees/[id]/dashboard
 * Agregador de dados para o Dashboard 360º.
 */
export async function GET(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id: employeeId } = await params
        
        // Use the centralized service (Phase 55 compliance)
        const dashboardData = await getEmployeeDashboard(employeeId, {
            tenantId: 'tenant-1',
            userId: 'mock-user-id'
        })

        return NextResponse.json(dashboardData)
    } catch (error: any) {
        console.error('[API_EMPLOYEE_DASHBOARD]', error)
        return NextResponse.json({ error: error.message || 'Falha ao consolidar dados do dashboard' }, { status: 500 })
    }
}
