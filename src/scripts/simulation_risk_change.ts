import { PrismaClient } from '@prisma/client'
import { MappingService } from '../domains/operational/mapping.service'

const prisma = new PrismaClient()

/**
 * SIMULAÇÃO: Mudança de Risco e Detecção de GAP de Conformidade
 */
async function runRiskChangeSimulation() {
    console.log('⚠️ Iniciando Simulação de Mudança de Risco (GAP Detection)\n')

    try {
        // 1. Setup Ambiental
        const timestamp = Date.now()
        const empresa = await (prisma as any).empresaCliente.create({
            data: { name: `Indústria Metalúrgica ${timestamp}`, status: 'ACTIVE' }
        })

        const unidade = await (prisma as any).unidade.create({
            data: { empresaClienteId: empresa.id, name: 'Planta Industrial', status: 'ACTIVE' }
        })

        const setor = await (prisma as any).setor.create({
            data: { unidadeId: unidade.id, name: 'Usinagem' }
        })

        const posto = await (prisma as any).postoTrabalho.create({
            data: { setorId: setor.id, name: 'Posto Torno 01' }
        })

        console.log('✅ Estrutura cadastrada.')

        // 2. Criar um Documento "PCMSO" Ativo para o Posto
        // O sistema deve vigiar este documento
        const doc = await (prisma as any).document.create({
            data: {
                empresaClienteId: empresa.id,
                type: 'PCMSO',
                scope: 'WORKSTATION',
                targetId: posto.id,
                status: 'ACTIVE'
            }
        })
        console.log(`📄 Documento PCMSO (Ativo) criado para o posto: ${posto.name}`)

        // 3. Simular Mudança Técnica: Adição de Risco de Ruído Elevado
        console.log('🔊 Adicionando novo risco de Ruído (Mudança de processo)...')
        
        const rNoise = await (prisma as any).riskInventory.create({
            data: { agent: 'Ruído Contínuo', type: 'FISICO', unidadeId: unidade.id }
        })

        // Esta ação deve disparar o Sentinela via MappingService
        await MappingService.associateRisk({
            riskId: rNoise.id,
            targetType: 'POSTO',
            targetId: posto.id,
            severity: 4, // Alta
            probability: 3,
            intensity: '92 dB(A)',
            authorId: 'ENGENHEIRO_SEG_01'
        })

        console.log('✅ Risco de Ruído associado.')

        // 4. Aguardar um instante e buscar os alertas gerados para a empresa
        console.log('📡 Consultando o Sentinela de Alertas...')
        
        // Pequeno delay para garantir processamento (embora seja sincrono no service, melhor prevenir)
        await new Promise(r => setTimeout(r, 500))

        const alertas = await (prisma as any).alert.findMany({
            where: { empresaClienteId: empresa.id },
            orderBy: { createdAt: 'desc' }
        })

        console.log('\n--- RELATÓRIO DO SENTINELA (AUDITORIA) ---')
        if (alertas.length > 0) {
            alertas.forEach((a: any) => {
                console.log(`🚨 [ALERTA] ${a.title}`)
                console.log(`💬 Mensagem: ${a.message}`)
                console.log(`📊 Severidade: ${a.severity}`)
                console.log(`🔗 Metadata: ${JSON.stringify(a.metadata)}\n`)
            })
            console.log('🏁 SUCESSO: O sistema detectou o GAP de conformidade e gerou o alerta de revisão.')
        } else {
            console.log('❌ FALHA: O sentinela não gerou alertas. Verifique se o Documento está ACTIVE e o TargetId coincide.')
        }

    } catch (error) {
        console.error('❌ Erro na simulação:', error)
    } finally {
        await prisma.$disconnect()
    }
}

runRiskChangeSimulation()
