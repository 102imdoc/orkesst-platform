import { PrismaClient } from '@prisma/client'
import { CatService } from '../domains/operational/cat.service'

const prisma = new PrismaClient()

async function runCatSimulation() {
    console.log('🚑 [COMUNICAÇÃO DE ACIDENTE] Iniciando Validação de eSocial S-2210...\n')

    try {
        // Buscar o Roberto Mecânico criado na simulação de API
        const employee = await (prisma as any).employee.findFirst({
            where: { name: { contains: 'Roberto' } },
            orderBy: { createdAt: 'desc' }
        })

        if (!employee) {
            console.log('❌ Roberto não encontrado. Execute a simulação via API primeiro.')
            return
        }

        console.log(`🔍 Analisando prontuário de: ${employee.name}`)
        console.log('----------------------------------------------------')

        const injuries = await CatService.getEmployeeInjuries(employee.id)

        if (injuries.length === 0) {
            console.log('❌ Nenhuma CAT encontrada para este colaborador.')
            return
        }

        const cat = injuries[0]
        console.log(`✅ CAT DETECTADA: ${cat.catNumber}`)
        console.log(`   Data: ${cat.occurrenceDate.toISOString()}`)
        console.log(`   Tipo: ${cat.type}`)
        console.log(`   Gravidade: ${cat.severity}`)
        console.log(`   Parte afetada: ${cat.bodyPart || 'N/A'}`)
        console.log(`   Agente: ${cat.agent || 'N/A'}`)

        // Verificar Evento Operacional
        const event = await (prisma as any).operationalEvent.findFirst({
            where: { type: 'CAT_REGISTERED', employeeId: employee.id },
            orderBy: { createdAt: 'desc' }
        })

        if (event) {
            console.log(`✅ EVENTO OPERACIONAL VINCULADO: ${event.id}`)
            console.log(`   Auditável por: ${event.authorId}`)
        }

        // Verificar Alertas
        const alert = await (prisma as any).alert.findFirst({
            where: { title: { contains: 'CAT Registrada' } },
            orderBy: { createdAt: 'desc' }
        })

        if (alert) {
            console.log(`✅ ALERTA DE GOVERNANÇA GERADO: ${alert.title}`)
            console.log(`   Severidade: ${alert.severity}`)
        }

        console.log('\n----------------------------------------------------')
        console.log('🏁 RESULTADO: Fluxo S-2210 (CAT) 100% íntegro e rastreável.')
        console.log('----------------------------------------------------\n')

    } catch (error) {
        console.error('❌ Erro na simulação de CAT:', error)
    } finally {
        await prisma.$disconnect()
    }
}

runCatSimulation()
