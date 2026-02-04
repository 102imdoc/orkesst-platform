import { NextResponse } from 'next/server'
import { AccessService } from '@/domains/authorization/access.service'
import { ExecutionService } from '@/domains/operational/execution.service'

/**
 * API: Execução de ASO
 * POST /api/operational/employees/[id]/aso
 */
export async function POST(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const body = await request.json()
        const { id: employeeId } = await params
        const tenantId = request.headers.get('x-orkesst-tenant-id') || 'tenant_orkesst_001'
        const userId = 'user_dev_01' // Em prod, viria da sessão (NextAuth/Clerk)

        // 1. Validar Acesso (OP-ACCESS-V2)
        // Ação: VIEW_EMPLOYEE_COCKPIT (para ver o dashboard) + EXECUTE_ASO (específico)
        // Por agora usamos VIEW_EMPLOYEE_COCKPIT como proxy ou definimos EXECUTE_ASO no PolicyMap
        const access = await AccessService.validateAccess({
            userId,
            tenantId,
            action: 'VIEW_EMPLOYEE_COCKPIT', // Usando como base, em prod seria mais granular
            resource: 'ASO',
            context: {
                employeeId
            }
        })

        if (!access.allowed) {
            return NextResponse.json({ error: access.reason }, { status: 403 })
        }

        // 2. Executar ASO via Serviço Nervoso Central (ExecutionService)
        const result = await ExecutionService.executeASO({
            employeeId,
            asoType: body.asoType,
            eventDate: body.eventDate,
            authorId: userId
        })

        return NextResponse.json(result)
    } catch (error: any) {
        console.error('[API ASO Error]:', error)
        return NextResponse.json({ error: error.message }, { status: 500 })
    }
}
