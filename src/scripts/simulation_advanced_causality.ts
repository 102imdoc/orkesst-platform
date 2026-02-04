import { PrismaClient } from '@prisma/client'
import { MappingService } from '../domains/operational/mapping.service'
import { EmployeeService } from '../domains/operational/employee.service'
import { EpiService } from '../domains/operational/epi.service'
import { ExecutionService } from '../domains/operational/execution.service'

const prisma = new PrismaClient()

/**
 * SIMULAÇÃO AVANÇADA: Mudança de Risco -> Novo GHE -> Entrega de EPI
 */
async function runAdvancedSimulation() {
    console.log('🔄 Iniciando Simulação Avançada: Cadeia de Causalidade Completa\n')

    try {
        // 1. SETUP BASELINE (Maria Silva na Recepção 01 - GHE-REC-01)
        const timestamp = Date.now()
        const empresa = await (prisma as any).empresaCliente.create({
            data: { name: `Orkesst Tech Solutions ${timestamp}`, status: 'ACTIVE' }
        })

        const unidade = await (prisma as any).unidade.create({
            data: { empresaClienteId: empresa.id, name: 'Sede Principal', status: 'ACTIVE' }
        })

        const setor = await (prisma as any).setor.create({
            data: { unidadeId: unidade.id, name: 'Atendimento' }
        })

        const posto = await (prisma as any).postoTrabalho.create({
            data: { setorId: setor.id, name: 'Recepção VIP' }
        })

        const cargo = await (prisma as any).cargo.create({
            data: { postoTrabalhoId: posto.id, name: 'Analista de Atendimento' }
        })

        // GHE Inicial (GHE-REC-01)
        const ghe01 = await MappingService.createGHE({
            unidadeId: unidade.id,
            name: 'GHE-REC-01',
            description: 'Baseline de Atendimento',
            authorId: 'ENGENHEIRO_BASE'
        })
        await MappingService.updateGHEComposition({
            gheId: ghe01.id,
            postoIds: [posto.id],
            authorId: 'ENGENHEIRO_BASE'
        })

        // Admissão da Maria Silva
        const { employee: maria } = await EmployeeService.createEmployee({
            empresaId: empresa.id,
            name: 'Maria Silva',
            cpf: `123.${Math.floor(Math.random()*900)+100}.000-01`,
            admissionDate: '2026-01-01',
            unidadeId: unidade.id,
            postoId: posto.id,
            cargoId: cargo.id,
            gheId: ghe01.id,
            authorId: 'RH_MASTER'
        })

        console.log('✅ Baseline 2026.1 Estabelecido (Maria no GHE-REC-01)')

        // 2. EVENTO DE MUDANÇA (Passagem de Tempo / Mudança de Processo)
        console.log('\n⚠️ EVENTO: Mudança de Processo Detectada em 15/02/2026')
        
        // Simular mudança de riscos (NR-12 e Psicossocial Elevado)
        const riskPsych = await (prisma as any).riskInventory.create({
            data: { agent: 'Pressão Psicológica (Metas Agressivas)', type: 'ERGONOMICO', unidadeId: unidade.id }
        })
        const riskElec = await (prisma as any).riskInventory.create({
            data: { agent: 'Equipamento Eletrônico (NR-12)', type: 'FISICO', unidadeId: unidade.id }
        })

        // Isso dispara o Sentinela automaticamente
        await MappingService.associateRisk({
            riskId: riskPsych.id,
            targetType: 'POSTO',
            targetId: posto.id,
            severity: 4,
            probability: 4,
            authorId: 'AUDITOR_SST'
        })
        await MappingService.associateRisk({
            riskId: riskElec.id,
            targetType: 'POSTO',
            targetId: posto.id,
            severity: 3,
            probability: 2,
            authorId: 'AUDITOR_SST'
        })

        // 3. RECONFIGURAÇÃO DO GHE (Transição para GHE-REC-02)
        console.log('🧠 Motor GHE: Criando nova versão GHE-REC-02 para preservar histórico...')
        const ghe02 = await MappingService.createGHE({
            unidadeId: unidade.id,
            name: 'GHE-REC-02',
            description: 'Pós-Mudança Processo 2026.2 (Com Risco NR-12)',
            authorId: 'AUDITOR_SST'
        })

        // Mover a trabalhadora para o novo GHE na linha do tempo
        await EmployeeService.moveEmployee({
            employeeId: maria.id,
            unidadeId: unidade.id,
            postoId: posto.id,
            cargoId: cargo.id,
            gheId: ghe02.id,
            startDate: '2026-02-15',
            changeReason: 'MUDANÇA DE RISCO NO POSTO',
            authorId: 'RH_OP'
        })

        console.log('✅ Maria Silva transicionada para o GHE-REC-02 (Cronos Imutável)')

        // 4. INTEGRAÇÃO EPI (Mitigação do novo Risco)
        console.log('🧤 Integrando EPI de proteção ao novo GHE...')
        
        const epiLuva = await EpiService.createEpi({
            name: 'Luva Isolante Classe 00',
            ca: 'CA-9988-X',
            manufacturer: 'Orkesst Safe',
            protectionType: 'ELETRICO',
            lifeDays: 180
        })

        // Vincular ao GHE-REC-02
        await EpiService.requireEpiForGHE(ghe02.id, epiLuva.id, true)

        // 5. REGISTRO DE ENTREGA (Prova Real)
        console.log('✍️ Registrando entrega técnica do EPI para Maria Silva...')
        await EpiService.registerDelivery({
            employeeId: maria.id,
            epiId: epiLuva.id,
            deliveryDate: '2026-02-16',
            authorId: 'ALMOXARIFADO_SST'
        })

        // 6. RELATÓRIO FINAL DE CAUSALIDADE
        const timeline = await EmployeeService.getTimeline(maria.id)
        const epiStatus = await EpiService.getEmployeeEpiStatus(maria.id)
        const alerts = await (prisma as any).alert.findMany({
            where: { empresaClienteId: empresa.id }
        })

        console.log('\n--- RELATÓRIO FINAL DE CAUSALIDADE (AUDITORIA) ---')
        console.log(`👤 Trabalhadora: ${maria.name}`)
        console.log(`📅 Linha do Tempo (Períodos): ${timeline.length}`)
        timeline.forEach((h: any, i: number) => {
            console.log(`   [V${timeline.length - i}] Início: ${h.startDate.toISOString().split('T')[0]} | GHE: ${h.gheId || 'N/A'} | Motivo: ${h.changeReason}`)
        })
        
        console.log(`🧤 Status de EPI: ${epiStatus?.compliance[0]?.status} (${epiStatus?.compliance[0]?.epiName})`)
        console.log(`🚨 Alertas de Impacto Gerados: ${alerts.length}`)
        
        console.log('\n🏁 Simulação Completa. O Orkesst provou resiliência em mudanças complexas.')

    } catch (error) {
        console.error('❌ Erro na simulação avançada:', error)
    } finally {
        await prisma.$disconnect()
    }
}

runAdvancedSimulation()
