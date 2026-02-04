import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'
import { ExecutionService } from '@/domains/operational/execution.service'
import { AuditService } from '@/domains/audit/audit.service'
import { MappingService } from '@/domains/operational/mapping.service'
import { EmployeeService } from '@/domains/operational/employee.service'
import { EpiService } from '@/domains/operational/epi.service'

export const dynamic = 'force-dynamic'

export async function POST() {
    console.log('🚑 Iniciando Simulação de Afastamento e Defesa Jurídica\n')

    try {
        const timestamp = Date.now()
        
        // 1. Setup da Empresa e Trabalhador
        const empresa = await (prisma as any).empresaCliente.create({
            data: { name: `Logística Segura Ltda ${timestamp}`, status: 'ACTIVE' }
        })

        const unidade = await (prisma as any).unidade.create({
            data: { empresaClienteId: empresa.id, name: 'Centro de Distribuição', status: 'ACTIVE' }
        })

        const setor = await (prisma as any).setor.create({
            data: { unidadeId: unidade.id, name: 'Armazém' }
        })

        const posto = await (prisma as any).postoTrabalho.create({
            data: { setorId: setor.id, name: 'Carga e Descarga' }
        })

        const cargo = await (prisma as any).cargo.create({
            data: { postoTrabalhoId: posto.id, name: 'Auxiliar Logístico' }
        })

        // Risco Ergonômico (Levantamento de Peso)
        const riskErgo = await (prisma as any).riskInventory.create({
            data: { agent: 'Levantamento de Cargas', type: 'ERGONOMICO', unidadeId: unidade.id }
        })
        await MappingService.associateRisk({
            riskId: riskErgo.id,
            targetType: 'POSTO',
            targetId: posto.id,
            severity: 4,
            probability: 4,
            authorId: 'ENG_MASTER'
        })

        const ghe = await MappingService.createGHE({
            unidadeId: unidade.id,
            name: 'GHE-LOG-01',
            description: 'Operação de Carga',
            authorId: 'ENG_MASTER'
        })
        await MappingService.updateGHEComposition({
            gheId: ghe.id,
            postoIds: [posto.id],
            authorId: 'ENG_MASTER'
        })

        const { employee: worker } = await EmployeeService.createEmployee({
            empresaId: empresa.id,
            name: 'João da Silva',
            cpf: `${Math.floor(Math.random()*900)+100}.000.000-XX`,
            admissionDate: '2026-01-01',
            unidadeId: unidade.id,
            postoId: posto.id,
            cargoId: cargo.id,
            gheId: ghe.id,
            authorId: 'RH_MASTER'
        })

        // 2. Medida de Controle (Cinto Ergonômico + Treinamento)
        const epiCinto = await EpiService.createEpi({
            name: 'Cinto Abdominal Ergonômico',
            ca: 'CA-ERGO-123',
            lifeDays: 365
        })
        await EpiService.requireEpiForGHE(ghe.id, epiCinto.id)
        await EpiService.registerDelivery({
            employeeId: worker.id,
            epiId: epiCinto.id,
            deliveryDate: '2026-01-02',
            authorId: 'ALMOX_01'
        })

        await ExecutionService.registerTraining({
            employeeId: worker.id,
            trainingType: 'TREINAMENTO DE POSTURA E LEVANTAMENTO',
            eventDate: '2026-01-03',
            authorId: 'ENG_MASTER'
        })

        // 3. O EVENTO: Afastamento Médico (Hérnia de Disco - Alegação Ocupacional)
        console.log('🚨 EVENTO: João da Silva registra afastamento por Hérnia de Disco (CID M51)')
        const absence = await ExecutionService.registerMedicalAbsence({
            employeeId: worker.id,
            startDate: '2026-02-10',
            cid: 'M51',
            isOccupational: true,
            authorId: 'DR_MEDICO_SST',
            metadata: { diagnosis: 'Hérnia de disco lombar' }
        })

        // 4. A DEFESA: Gerar Dossiê para mitigar Nexo Causal
        console.log('⚖️ Gerando Dossiê de Defesa Jurídica...')
        const dossier = await AuditService.buildSSTComplianceDossier(worker.id, 'ADVOGADO_EMPRESA_01')

        return NextResponse.json({
            success: true,
            message: 'Simulação de Afastamento e Defesa concluída.',
            caseStudy: {
                trabalhador: worker.name,
                afastamento: {
                    inicio: '2026-02-10',
                    cid: 'M51',
                    ocupacional: true
                },
                evidenciasDefesa: {
                    episEntregues: dossier.evidence.epis.length,
                    treinamentosRegistrados: dossier.timeline[0].ghe === 'GHE-LOG-01',
                    validadeDocumental: dossier.legalAssets.length > 0
                }
            },
            dossier
        })

    } catch (error: any) {
        console.error('❌ Falha na Simulação de Afastamento:', error)
        return NextResponse.json({ success: false, error: error.message }, { status: 500 })
    }
}
