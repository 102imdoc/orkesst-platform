
const { PrismaClient } = require('../generated/prisma')

const prisma = new PrismaClient()

async function main() {
    console.log('🚀 Starting CAT Simulation Seed (CJS)...')

    const employee = await prisma.employee.findFirst({
        where: { name: { contains: 'Maria Silva' } }
    })

    if (!employee) {
        console.error('❌ Employee "Maria Silva" not found.')
        return
    }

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
}

main()
    .catch(console.error)
    .finally(() => prisma.$disconnect())
