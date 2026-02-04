import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

export async function GET() {
    try {
        console.log('🧪 [Diag] Chamando prisma.user.count()...')
        const count = await (prisma as any).user.count()
        return NextResponse.json({ success: true, count, engine: process.env.PRISMA_CLIENT_ENGINE_TYPE })
    } catch (error: any) {
        console.error('❌ [Diag] Erro no Prisma:', error.message)
        return NextResponse.json({ 
            success: false, 
            error: error.message, 
            stack: error.stack,
            engine: process.env.PRISMA_CLIENT_ENGINE_TYPE 
        }, { status: 500 })
    }
}
