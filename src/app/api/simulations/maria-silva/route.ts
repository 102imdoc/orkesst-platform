import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'
import { MappingService } from '@/domains/operational/mapping.service'
import { ExecutionService } from '@/domains/operational/execution.service'
import { IntelligenceService } from '@/domains/operational/intelligence.service'

export const dynamic = 'force-dynamic'

export async function POST() {
    console.log('🚀 Iniciando Simulação Real Completa: Caso Maria Silva via API\n')

    try {
        // 0. Setup: Criar Empresa e Unidade (ID único para evitar conflitos se rodar multiplas vezes)
        const timestamp = Date.now()
        const empresa = await (prisma as any).empresaCliente.create({
            data: {
                name: `Clínica Exemplo Ltda ${timestamp}`,
                cnpj: `12.345.678/0001-${Math.floor(Math.random() * 90) + 10}`,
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

        // 1. Catálogo de Serviços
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
                authorId: 'API_SIMULATOR'
            })
        }

        // 4. GHE Automático (Sugestão do Advisor)
        // Simulamos a decisão humana após sugestão
        const ghe = await MappingService.createGHE({
            unidadeId: unidade.id,
            name: 'GHE-REC-01',
            description: 'GHE da Recepção Salvador',
            authorId: 'API_SIMULATOR'
        })

        await MappingService.updateGHEComposition({
            gheId: ghe.id,
            postoIds: [posto.id],
            authorId: 'API_SIMULATOR'
        })

        // 5. Trabalhador (OP-4)
        const maria = await (prisma as any).employee.create({
            data: {
                empresaClienteId: empresa.id,
                name: 'Maria Silva',
                cpf: `123.${Math.floor(Math.random() * 900) + 100}.${Math.floor(Math.random() * 900) + 100}-00`,
                admissionDate: new Date('2026-01-02'),
                status: 'ACTIVE'
            }
        })

        await (prisma as any).employmentHistory.create({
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

        // 6. Execução do ASO (OP-5)
        const asoEvent = await ExecutionService.executeASO({
            employeeId: maria.id,
            asoType: 'ADMISSIONAL',
            eventDate: '2026-01-03',
            authorId: 'API_SIMULATOR'
        })

        // 7. Resultado
        const consumption = await (prisma as any).eventConsumption.findFirst({
            where: { operationalEventId: asoEvent.id },
            include: { servicoCatalogo: true }
        })

        return NextResponse.json({
            success: true,
            message: 'Simulação concluída com sucesso.',
            data: {
                empresa: empresa.name,
                trabalhador: maria.name,
                ghe: ghe.name,
                evento: {
                    id: asoEvent.id,
                    tipo: 'ASO_ADMISSIONAL',
                    examesDerivados: asoEvent.metadata.derivedExams
                },
                consumo: {
                    servico: consumption?.servicoCatalogo.name,
                    valor: consumption?.totalPrice,
                    status: 'AUTHORIZED'
                }
            }
        })

    } catch (error: any) {
        console.error('❌ Falha na Simulação API:', error)
        return NextResponse.json({ success: false, error: error.message }, { status: 500 })
    }
}
