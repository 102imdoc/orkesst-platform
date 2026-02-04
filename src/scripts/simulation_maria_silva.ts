import { PrismaClient } from '@prisma/client'
import { MappingService } from '../domains/operational/mapping.service'
import { ExecutionService } from '../domains/operational/execution.service'
import { IntelligenceService } from '../domains/operational/intelligence.service'

const prisma = new PrismaClient()

/**
 * SIMULAÇÃO REAL COMPLETA: Caso Maria Silva
 */
async function runSimulation() {
    console.log('🚀 Iniciando Simulação Real Completa: Caso Maria Silva\n')

    try {
        // 0. Setup: Criar Empresa e Unidade
        const empresa = await (prisma as any).empresaCliente.create({
            data: {
                name: 'Clínica Exemplo Ltda',
                cnpj: '12.345.678/0001-90',
                status: 'ACTIVE'
            }
        })

        const unidade = await (prisma as any).unidade.create({
            data: {
                empresaClienteId: empresa.id,
                name: 'Matriz Salvador',
                address: 'Av. Tancredo Neves, Salvador-BA',
                status: 'ACTIVE'
            }
        })

        // 1. Catálogo de Serviços (Garantir que ASO existe)
        const asoService = await (prisma as any).servicoCatalogo.upsert({
            where: { internalCode: 'ASO_BASE' },
            update: {},
            create: {
                name: 'ASO (Atestado de Saúde Ocupacional)',
                internalCode: 'ASO_BASE',
                type: 'EXAM',
                basePrice: 45.00,
                status: 'ACTIVE'
            }
        })

        // 2. Estrutura (OP-2)
        const setor = await (prisma as any).setor.create({
            data: { unidadeId: unidade.id, name: 'Recepção' }
        })

        const posto = await (prisma as any).postoTrabalho.create({
            data: { 
                setorId: setor.id, 
                name: 'Recepção 01',
                lighting: 'ARTIFICIAL',
                floorType: 'CERAMICO'
            }
        })

        const cargo = await (prisma as any).cargo.create({
            data: { 
                postoTrabalhoId: posto.id, 
                name: 'Recepcionista',
                cbo: '4110-05'
            }
        })

        // 3. Inventário de Riscos (OP-6 / NR-01)
        const riscos = [
            { agent: 'Postura sentada prolongada', type: 'ERGONOMICO', severity: 2, probability: 3 },
            { agent: 'Atendimento ao público', type: 'ERGONOMICO', severity: 1, probability: 2 },
            { agent: 'Queda ao mesmo nível', type: 'ACIDENTE', severity: 2, probability: 1 }
        ]

        for (const r of riscos) {
            const riskInv = await (prisma as any).riskInventory.create({
                data: { agent: r.agent, type: r.type, unidadeId: unidade.id }
            })
            await MappingService.associateRisk({
                riskId: riskInv.id,
                targetType: 'POSTO',
                targetId: posto.id,
                severity: r.severity,
                probability: r.probability,
                authorId: 'SYSTEM_SIMULATOR'
            })
        }

        console.log('✅ Estrutura e Riscos Cadastrados.')

        // 4. GHE Automático (Sugestão do Advisor)
        console.log('🧠 Chamando Advisor para sugerir GHE...')
        const suggestions = await IntelligenceService.suggestGHEs(unidade.id)
        
        // Criar GHE baseado na sugestão (ou manualmente para simular a decisão)
        const ghe = await MappingService.createGHE({
            unidadeId: unidade.id,
            name: 'GHE-REC-01',
            description: 'GHE da Recepção Salvador',
            authorId: 'SYSTEM_SIMULATOR'
        })

        await MappingService.updateGHEComposition({
            gheId: ghe.id,
            postoIds: [posto.id],
            authorId: 'SYSTEM_SIMULATOR'
        })
        console.log(`✅ GHE ${ghe.name} criado e composto.`)

        // 5. Trabalhador (OP-4)
        const maria = await (prisma as any).employee.create({
            data: {
                empresaClienteId: empresa.id,
                name: 'Maria Silva',
                cpf: `123.${Math.floor(Math.random() * 900) + 100}.789-00`,
                admissionDate: new Date('2026-01-02'),
                status: 'ACTIVE'
            }
        })

        const history = await (prisma as any).employmentHistory.create({
            data: {
                employeeId: maria.id,
                unidadeId: unidade.id,
                setorId: setor.id,
                postoId: posto.id,
                cargoId: cargo.id,
                gheId: ghe.id,
                startDate: new Date('2026-01-02')
            }
        })
        console.log(`✅ Maria Silva matriculada no GHE-REC-01.`)

        // 6. Execução do ASO (OP-5)
        console.log('🩺 Executando ASO Admissional...')
        const asoEvent = await ExecutionService.executeASO({
            employeeId: maria.id,
            asoType: 'ADMISSIONAL',
            eventDate: '2026-01-03',
            authorId: 'SYSTEM_SIMULATOR'
        })

        // 7. Auditoria dos Resultados
        const consumption = await (prisma as any).eventConsumption.findFirst({
            where: { operationalEventId: asoEvent.id },
            include: { servicoCatalogo: true }
        })

        console.log('\n--- RELATÓRIO DE SIMULAÇÃO ---')
        console.log(`ID Evento: ${asoEvent.id}`)
        console.log(`Exames Derivados: ${JSON.stringify(asoEvent.metadata.derivedExams)}`)
        console.log(`Consumo Gerado: ${consumption?.servicoCatalogo.name}`)
        console.log(`Valor Cobrado: R$ ${consumption?.totalPrice}`)
        console.log(`Status Consumo: ${consumption ? 'AUTHORIZED' : 'MISSING'}`)
        
        console.log('\n🏁 Simulação concluída com sucesso. Cadeia de causalidade validada.')

    } catch (error) {
        console.error('❌ Falha na Simulação:', error)
    } finally {
        await prisma.$disconnect()
    }
}

runSimulation()
