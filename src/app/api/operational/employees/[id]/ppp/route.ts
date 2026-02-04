import { NextResponse } from 'next/server'
import { PppService } from '@/domains/operational/ppp.service'

/**
 * GET /api/operational/employees/[id]/ppp
 * Gera o snapshot estruturado do PPP (Perfil Profissiográfico Previdenciário).
 */
export async function GET(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id: employeeId } = await params
        const authorId = 'USER_DASHBOARD_SESSION' // Em prod, viria da sessão (NextAuth)

        const pppData = await PppService.generatePppData(employeeId, authorId)

        return NextResponse.json(pppData)
    } catch (error: any) {
        console.error('[API_PPP_GENERATION]', error)
        return NextResponse.json(
            { error: 'Falha ao reconstituir dados do PPP.' },
            { status: 500 }
        )
    }
}
