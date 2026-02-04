import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'
import { EpiService } from '@/domains/operational/epi.service'
import { ExecutionService } from '@/domains/operational/execution.service'

/**
 * POST /api/operational/employees/[id]/epis/delivery
 * Registra a entrega formalizada de um EPI.
 */
export async function POST(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id: employeeId } = await params
        const body = await req.json()
        
        const { epiId, deliveryDate, signatureData } = body
        const authorId = 'USER_DASHBOARD_SESSION' // Em prod viria do Next-Auth

        // 1. Registrar a entrega no domínio de EPI (NR-06)
        const delivery = await EpiService.registerDelivery({
            employeeId,
            epiId,
            deliveryDate,
            signatureData,
            authorId
        })

        // 2. Notificar o Motor de Execução para gerar rastreabilidade de evento
        await (ExecutionService as any).registerTechnicalEvent({
            entityType: 'EPI_DELIVERY',
            entityId: delivery.id,
            description: `Entrega formalizada de EPI para o colaborador. CA vinculado: ${epiId}`,
            authorId,
            impactDetail: { employeeId, epiId, deliveryId: delivery.id }
        })

        // 3. Registrar consumo para Billing (SST as a Service) 
        // Aqui buscaríamos o serviço vinculado à entrega de EPI no catálogo
        const epiCatalog = await (prisma as any).epiCatalog.findUnique({ where: { id: epiId } })
        
        return NextResponse.json({
            success: true,
            delivery,
            summary: `Equipamento ${epiCatalog?.name || 'EPI'} entregue e registrado no dossiê.`
        })
    } catch (e: any) {
        console.error('[API_EPI_DELIVERY]', e)
        return NextResponse.json(
            { error: e.message || 'Erro ao registrar entrega de EPI.' },
            { status: 400 }
        )
    }
}
