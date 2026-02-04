import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
    try {
        console.log('--- DIAGNOSTIC START ---')
        const users = await prisma.user.count()
        console.log(`Success! User count: ${users}`)
    } catch (e: any) {
        console.error('FAILED with error:')
        console.error(e.message)
        console.error(e.stack)
    } finally {
        await prisma.$disconnect()
    }
}

main()
