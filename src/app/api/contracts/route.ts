import { NextResponse } from 'next/server'
export const dynamic = 'force-dynamic';

import { contractSchemas } from '@/api/schemas'
import { ContractsService } from '@/domains/contracts/contracts.service'


export async function POST(req: Request) {
    try {
        const body = await req.json()

        // 1. Validação de Schema (Zod)
        const contractsService = ContractsService;

        const validation = contractSchemas.create.safeParse(body)

        if (!validation.success) {
            return NextResponse.json(
                { error: 'Dados inválidos', details: validation.error.flatten() },
                { status: 400 }
            )
        }

        // 2. Orquestração: Chama o serviço de domínio
        // TODO: Adicionar resolução de Tenant/Autorização de acesso à clínica
        const contract = await contractsService.createContract(validation.data)

        return NextResponse.json(contract, { status: 201 })
    } catch (error: any) {
        console.error('[API_CONTRACT_CREATE]', error)
        return NextResponse.json(
            { error: 'Erro interno ao criar contrato' },
            { status: 500 }
        )
    }
}
