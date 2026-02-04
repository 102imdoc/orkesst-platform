import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'
import { AuditService } from '@/domains/audit/audit.service'
import { MappingService } from '@/domains/operational/mapping.service'
import { EmployeeService } from '@/domains/operational/employee.service'
import { EpiService } from '@/domains/operational/epi.service'
import { ExecutionService } from '@/domains/operational/execution.service'

export const dynamic = 'force-dynamic'

export async function POST() {
    console.log('🔍 Iniciando Simulação de Fiscalização MTE\n')

    try {
        const timestamp = Date.now()
        
        // 1. Setup da "Vítima" da Auditoria (Cadeia Completa)
        const empresa = await (prisma as any).empresaCliente.create({
            data: { name: `Auditada S.A. ${timestamp}`, status: 'ACTIVE' }
        })

        const unidade = await (prisma as any).unidade.create({
            data: { empresaClienteId: empresa.id, name: 'Fábrica Salvador', status: 'ACTIVE' }
        })

        const setor = await (prisma as any).setor.create({
            data: { unidadeId: unidade.id, name: 'Linha de Produção' }
        })

        const posto = await (prisma as any).postoTrabalho.create({
            data: { setorId: setor.id, name: 'Prensa Hidráulica' }
        })

        const cargo = await (prisma as any).cargo.create({
            data: { postoTrabalhoId: posto.id, name: 'Operador de Prensa' }
        })

        // GHE 1: Baseline
        const ghe01 = await MappingService.createGHE({
            unidadeId: unidade.id,
            name: 'GHE-PRENSA-01',
            description: 'Operação Padrão',
            authorId: 'ENG_AUDITOR'
        })
        await MappingService.updateGHEComposition({
            gheId: ghe01.id,
            postoIds: [posto.id],
            authorId: 'ENG_AUDITOR'
        })

        // Trabalhador
        const { employee: maria } = await EmployeeService.createEmployee({
            empresaId: empresa.id,
            name: 'Maria Auditoria',
            cpf: `000.000.${Math.floor(Math.random()*900)+100}-99`,
            admissionDate: '2026-01-01',
            unidadeId: unidade.id,
            postoId: posto.id,
            cargoId: cargo.id,
            gheId: ghe01.id,
            authorId: 'RH_AUDITOR'
        })

        // Evento 1: ASO Admissional
        await ExecutionService.executeASO({
            employeeId: maria.id,
            asoType: 'ADMISSIONAL',
            eventDate: '2026-01-02',
            authorId: 'MEDICO_AUDITOR'
        })

        // Evento 2: Mudança de Risco + Transição (Ruído detectado em auditoria interna)
        const rNoise = await (prisma as any).riskInventory.create({
            data: { agent: 'Ruído de Impacto', type: 'FISICO', unidadeId: unidade.id }
        })
        await MappingService.associateRisk({
            riskId: rNoise.id,
            targetType: 'POSTO',
            targetId: posto.id,
            severity: 5,
            probability: 3,
            authorId: 'ENG_AUDITOR'
        })

        const ghe02 = await MappingService.createGHE({
            unidadeId: unidade.id,
            name: 'GHE-PRENSA-02',
            description: 'Prensa c/ Ruído Elevado',
            authorId: 'ENG_AUDITOR'
        })

        await EmployeeService.moveEmployee({
            employeeId: maria.id,
            unidadeId: unidade.id,
            postoId: posto.id,
            cargoId: cargo.id,
            gheId: ghe02.id,
            startDate: '2026-02-01',
            changeReason: 'AGRAVAMENTO DE RISCO',
            authorId: 'RH_AUDITOR'
        })

        // Evento 3: Mitigação (EPI)
        const epiAbafador = await EpiService.createEpi({
            name: 'Abafador de Ruído 3M',
            ca: 'CA-11223',
            lifeDays: 365
        })
        await EpiService.requireEpiForGHE(ghe02.id, epiAbafador.id)
        await EpiService.registerDelivery({
            employeeId: maria.id,
            epiId: epiAbafador.id,
            deliveryDate: '2026-02-02',
            authorId: 'ALMOXARIFADO_AUDITOR'
        })

        // 2. O MOMENTO DA FISCALIZAÇÃO: Gerar o Dossiê
        console.log('🚀 Fiscal chegou! Gerando dossiê de defesa técnica...')
        const dossier = await AuditService.buildSSTComplianceDossier(maria.id, 'FISCAL_MTE_01')

        return NextResponse.json({
            success: true,
            inspectionTitle: 'Relatório de Fiscalização do Trabalho (Simulado)',
            dossier
        })

    } catch (error: any) {
        console.error('❌ Falha na Simulação de Fiscalização:', error)
        return NextResponse.json({ success: false, error: error.message }, { status: 500 })
    }
}
