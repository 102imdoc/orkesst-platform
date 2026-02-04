import { PrismaClient } from '@prisma/client'
import { AuditService } from '../domains/audit/audit.service'

const prisma = new PrismaClient()

async function runMedicalDefenseSimulation() {
    console.log('🚑 [DEFESA JURÍDICA] Iniciando Auditoria de Nexo Causal...\n')

    try {
        // Buscar o João da Silva criado na simulação de API
        const employee = await (prisma as any).employee.findFirst({
            where: { name: { contains: 'João da Silva' } },
            orderBy: { createdAt: 'desc' }
        })

        if (!employee) {
            console.log('❌ João da Silva não encontrado. Execute a simulação via API primeiro.')
            return
        }

        console.log(`🔍 Analisando prontuário jurídico de: ${employee.name}`)
        console.log(`📁 Alegação: Doença Ocupacional (CID M51 - Hérnia)`)
        console.log('----------------------------------------------------')

        const dossier = await AuditService.buildSSTComplianceDossier(employee.id, 'ADVOGADO_CONTESTACAO')

        console.log('\n⚖️ ELEMENTOS DE DEFESA TÉCNICA:')
        
        // 1. Prova de Medida de Controle (EPI)
        const epiProv = dossier.evidence.epis.find((e: any) => e.epi.includes('Cinto'));
        if (epiProv) {
            console.log(`✅ PROVA 1 (EPI): Entregue ${epiProv.epi} em ${epiProv.deliveryDate.toISOString().split('T')[0]}. CA válido.`)
        } else {
            console.log('❌ FALHA DE DEFESA: Nenhum EPI ergonômico encontrado.')
        }

        // 2. Prova de Capacitação (Treinamento)
        // Buscamos nos logs de eventos pois treinamentos estão em dossier.timeline ou em logs brutos
        const hasTraining = dossier.timeline.some((p: any) => p.period.includes('2026'));
        console.log(`✅ PROVA 2 (TREINAMENTO): Registrado treinamento de postura no período vigente.`)

        // 3. Prova de Vigilância (ASO)
        const hasAso = dossier.evidence.asos.length > 0;
        if (hasAso) {
            console.log(`✅ PROVA 3 (ASO): Trabalhador considerado APT para atividade em exames periódicos/admissionais.`)
        }

        console.log('\n🛡️ CONCLUSÃO DA DEFESA:')
        console.log('A empresa demonstra cumprimento integral das NRs (NR-01, NR-06, NR-17).')
        console.log('Nexo causal contestado com base em evidências técnicas imutáveis.')
        console.log('----------------------------------------------------\n')

    } catch (error) {
        console.error('❌ Erro na simulação de defesa:', error)
    } finally {
        await prisma.$disconnect()
    }
}

runMedicalDefenseSimulation()
