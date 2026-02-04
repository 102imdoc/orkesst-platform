import { NextResponse } from 'next/server'
import { AccessService } from '@/domains/authorization/access.service'
import { CatService } from '@/domains/operational/cat.service'

/**
 * API: Registro de CAT (S-2210)
 * POST /api/operational/employees/[id]/cat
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
        const access = await AccessService.validateAccess({
            userId,
            tenantId,
            action: 'REGISTER_CAT',
            resource: 'CAT',
            context: {
                employeeId
            }
        })

        if (!access.allowed) {
            return NextResponse.json({ error: access.reason }, { status: 403 })
        }

        // 2. Executar Registro via Serviço de Domínio
        const result = await CatService.registerCat({
            employeeId,
            occurrenceDate: body.occurrenceDate,
            type: body.type,
            severity: body.severity,
            description: body.description,
            bodyPart: body.bodyPart,
            agent: body.agent,
            authorId: userId
        })

        return NextResponse.json(result)
    } catch (error: any) {
        console.error('[API CAT Error]:', error)
        return NextResponse.json({ error: error.message }, { status: 500 })
    }
}
