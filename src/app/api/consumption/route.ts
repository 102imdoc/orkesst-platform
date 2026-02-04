import { NextResponse } from 'next/server'
export const dynamic = 'force-dynamic';

import { billingSchemas } from '@/api/schemas'
import { BillingService } from '@/domains/billing/billing.service'


export async function POST(req: Request) {
    try {
        const body = await req.json()

        // 1. Validação de Schema (Zod)
        const billingService = BillingService;

        const validation = billingSchemas.registerConsumption.safeParse(body)

        if (!validation.success) {
            return NextResponse.json(
                { error: 'Dados inválidos', details: validation.error.flatten() },
                { status: 400 }
            )
        }

        // 2. Orquestração: Registro de consumo
        // Note que o BillingService já invoca internamente o AuthorizationService
        const event = await billingService.registerConsumption(validation.data)

        if (event.status === 'REJECTED') {
            return NextResponse.json(
                {
                    error: 'Operação não autorizada',
                    reason: event.auditReason,
                    event_id: event.id
                },
                { status: 403 }
            )
        }

        return NextResponse.json(event, { status: 201 })
    } catch (error: any) {
        console.error('[API_CONSUMPTION_REGISTER]', error)
        return NextResponse.json(
            { error: 'Erro interno ao registrar consumo' },
            { status: 500 }
        )
    }
}
