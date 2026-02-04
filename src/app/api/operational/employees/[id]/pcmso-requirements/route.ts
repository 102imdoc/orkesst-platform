import { NextResponse } from 'next/server'
import { PcmsoService } from '@/domains/operational/pcmso.service'
import prisma from '@/lib/prisma'

export async function GET(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id: employeeId } = await params
        
        // Buscar o GHE ativo do colaborador
        const employee = await (prisma as any).employee.findUnique({
            where: { id: employeeId },
            include: { 
                history: { 
                    where: { endDate: null },
                    take: 1
                }
            }
        })

        if (!employee || !employee.history[0]?.gheId) {
            return NextResponse.json({ exams: [] })
        }

        const exams = await PcmsoService.getRequiredExamsByGhe(employee.history[0].gheId)
        
        return NextResponse.json({ exams })
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 })
    }
}
