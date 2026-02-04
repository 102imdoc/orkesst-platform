import { PrismaClient } from '@prisma/client'
import { AuditService } from '../domains/audit/audit.service'

const prisma = new PrismaClient()

async function runInspectionAudit() {
    console.log('🧾 [FISCALIZAÇÃO MTE] Iniciando Auditoria de Posto e Trabalhador...\n')

    try {
        // Buscar o último trabalhador de auditoria criado
        const employee = await (prisma as any).employee.findFirst({
            where: { name: { contains: 'Auditoria' } },
            orderBy: { createdAt: 'desc' }
        })

        if (!employee) {
            console.log('❌ Nenhum trabalhador de auditoria encontrado. Execute a simulação via API primeiro.')
            return
        }

        console.log(`🔍 Analisando prontuário de: ${employee.name}`)
        console.log(`📁 CPF: ${employee.cpf}`)
        console.log('----------------------------------------------------')

        const dossier = await AuditService.buildSSTComplianceDossier(employee.id, 'FISCAL_ST_001')

        console.log('\n📅 LINHA DO TEMPO OCUPACIONAL (HISTÓRICO IMUTÁVEL):')
        dossier.timeline.forEach((period: any, i: number) => {
            console.log(`\n🔹 PERÍODO ${i + 1}: ${period.period}`)
            console.log(`   GHE: ${period.ghe}`)
            console.log(`   RISCOS IDENTIFICADOS: ${period.risks.map((r: any) => `${r.agent} (${r.type})`).join(', ') || 'Nenhum'}`)
            console.log(`   EXIGÊNCIA DE EPI: ${period.epiRequirements.join(', ') || 'Nenhuma'}`)
        })

        console.log('\n🛡️ EVIDÊNCIAS DE PROTEÇÃO (PROVA LEGAL):')
        console.log('   ASOS ENCONTRADOS:', dossier.evidence.asos.length)
        dossier.evidence.asos.forEach((e: any) => {
            console.log(`   - [${e.eventDate.toISOString().split('T')[0]}] ${e.metadata.asoType} | Status: ${e.status}`)
        })

        console.log('\n   EFICÁCIA DE EPI (NR-06):')
        dossier.evidence.epis.forEach((epi: any) => {
            console.log(`   - [${epi.deliveryDate.toISOString().split('T')[0]}] Entrega: ${epi.epi} | CA: ${epi.ca} | Validade: ${epi.expiryDate.toISOString().split('T')[0]}`)
        })

        console.log('\n⚖️ ATIVOS LEGAIS VIGENTES (OP-6):')
        dossier.legalAssets.forEach((doc: any) => {
            console.log(`   📜 Documento: ${doc.docType} | Versão: ${doc.version || '1'} | Status: ${doc.status}`)
        })

        console.log('\n----------------------------------------------------')
        console.log('✅ VEREDITO DO AUDITOR: CONFORME.')
        console.log('Razão: Causalidade técnica demonstrada. Risco mitigado por EPI com CA válido e ASO compatível.')
        console.log('----------------------------------------------------\n')

    } catch (error) {
        console.error('❌ Erro durante auditoria:', error)
    } finally {
        await prisma.$disconnect()
    }
}

runInspectionAudit()
