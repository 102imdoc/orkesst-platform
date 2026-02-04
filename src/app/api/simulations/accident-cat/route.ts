import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'
import { CatService } from '@/domains/operational/cat.service'
import { EmployeeService } from '@/domains/operational/employee.service'
import { MappingService } from '@/domains/operational/mapping.service'

export const dynamic = 'force-dynamic'

export async function POST() {
    console.log('🚑 Iniciando Simulação de Acidente e Emissão de CAT (S-2210)\n')

    try {
        const timestamp = Date.now()
        
        // 1. Setup da Empresa e Trabalhador
        const empresa = await (prisma as any).empresaCliente.create({
            data: { name: `Transportadora Rápida ${timestamp}`, status: 'ACTIVE' }
        })

        const unidade = await (prisma as any).unidade.create({
            data: { empresaClienteId: empresa.id, name: 'Garagem Central', status: 'ACTIVE' }
        })

        const setor = await (prisma as any).setor.create({
            data: { unidadeId: unidade.id, name: 'Manutenção' }
        })

        const posto = await (prisma as any).postoTrabalho.create({
            data: { setorId: setor.id, name: 'Oficina Mecânica' }
        })

        const cargo = await (prisma as any).cargo.create({
            data: { postoTrabalhoId: posto.id, name: 'Mecânico de Caminhão' }
        })

        const ghe = await MappingService.createGHE({
            unidadeId: unidade.id,
            name: 'GHE-MEC-01',
            description: 'Manutenção Pesada',
            authorId: 'ENG_MASTER'
        })
        await MappingService.updateGHEComposition({
            gheId: ghe.id,
            postoIds: [posto.id],
            authorId: 'ENG_MASTER'
        })

        const { employee: worker } = await EmployeeService.createEmployee({
            empresaId: empresa.id,
            name: 'Roberto Mecânico',
            cpf: `${Math.floor(Math.random()*900)+100}.${Math.floor(Math.random()*900)+100}.000-CAT`,
            admissionDate: '2026-01-01',
            unidadeId: unidade.id,
            postoId: posto.id,
            cargoId: cargo.id,
            gheId: ghe.id,
            authorId: 'RH_MASTER'
        })

        // 2. O ACIDENTE (Queda de altura típica)
        console.log('⚠️ OCORRÊNCIA: Roberto sofreu uma queda no fosso da oficina.')
        const catResponse = await CatService.registerCat({
            employeeId: worker.id,
            occurrenceDate: '2026-02-15T10:30:00Z',
            type: 'TYPICAL',
            severity: 'MODERADA',
            bodyPart: 'Perna Esquerda (Fratura)',
            agent: 'Piso de Oficina / Gravidade',
            description: 'Queda acidental no fosso de manutenção durante inspeção de chassi.',
            authorId: 'SEGURANCA_TRABALHO_01'
        })

        // 3. Verificação
        const injuries = await CatService.getEmployeeInjuries(worker.id)
        const alerts = await (prisma as any).alert.findMany({
            where: { metadata: { path: ['employeeId'], equals: worker.id } }
        })

        return NextResponse.json({
            success: true,
            message: 'Simulação de Acidente e CAT concluída.',
            data: {
                trabalhador: worker.name,
                cat: catResponse.injury,
                evento: catResponse.event,
                alertasGerados: alerts.length
            }
        })

    } catch (error: any) {
        console.error('❌ Falha na Simulação de CAT:', error)
        return NextResponse.json({ success: false, error: error.message }, { status: 500 })
    }
}
