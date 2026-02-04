
import { PrismaClient } from '../src/generated/prisma'

const prisma = new PrismaClient()

async function main() {
    console.log('🚀 Starting CAT Simulation Seed...')

    // 1. Find a target employee (e.g., Maria Silva)
    const employee = await prisma.employee.findFirst({
        where: { name: { contains: 'Maria Silva' } }
    })

    if (!employee) {
        console.error('❌ Employee "Maria Silva" not found. Please run main seed first.')
        return
    }

    console.log(`👤 Found employee: ${employee.name} (ID: ${employee.id})`)

    // 2. Create an Occupation Injury (Accident)
    // We'll create one from 2 days ago to test the causal scan
    const twoDaysAgo = new Date()
    twoDaysAgo.setDate(twoDaysAgo.getDate() - 2)

    const injury = await prisma.occupationInjury.create({
        data: {
            employeeId: employee.id,
            occurrenceDate: twoDaysAgo,
            type: 'TYPICAL',
            severity: 'MODERADA',
            agent: 'Prensa Hidráulica',
            bodyPart: 'Mão Direita',
            description: 'Trabalhadora sofreu esmagamento leve durante operação de rotina.',
            authorId: 'SYSTEM_SIMULATOR',
            catNumber: `2026${Math.random().toString().substring(2, 10)}`
        }
    })

    console.log(`✅ Accident registered: ${injury.id}`)
    console.log('✨ CAT Simulation Seed completed.')
}

main()
    .catch((e) => {
        console.error(e)
        process.exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })
