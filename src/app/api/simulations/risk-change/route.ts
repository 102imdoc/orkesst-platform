import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'
import { MappingService } from '@/domains/operational/mapping.service'

export const dynamic = 'force-dynamic'

export async function POST() {
    console.log('⚠️ Iniciando Simulação de Mudança de Risco via API\n')

    try {
        const timestamp = Date.now()
        
        // 1. Setup Ambiental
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

        // 2. Criar um Documento "PCMSO" Ativo para o Posto
        await (prisma as any).document.create({
            data: {
                empresaClienteId: empresa.id,
                type: 'PCMSO',
                scope: 'WORKSTATION',
                targetId: posto.id,
                status: 'ACTIVE'
            }
        })

        // 3. Simular Mudança Técnica: Adição de Risco de Ruído Elevado
        const rNoise = await (prisma as any).riskInventory.create({
            data: { agent: 'Ruído Contínuo', type: 'FISICO', unidadeId: unidade.id }
        })

        // Esta ação dispara o Sentinela
        await MappingService.associateRisk({
            riskId: rNoise.id,
            targetType: 'POSTO',
            targetId: posto.id,
            severity: 4,
            probability: 3,
            intensity: '92 dB(A)',
            authorId: 'ENGENHEIRO_SEG_01'
        })

        // 4. Consultar Alertas Gerados
        const alertas = await (prisma as any).alert.findMany({
            where: { empresaClienteId: empresa.id },
            orderBy: { createdAt: 'desc' }
        })

        return NextResponse.json({
            success: true,
            message: 'Simulação de GAP concluída.',
            alertas: alertas.map((a: any) => ({
                titulo: a.title,
                mensagem: a.message,
                severidade: a.severity
            }))
        })

    } catch (error: any) {
        console.error('❌ Falha na Simulação de GAP:', error)
        return NextResponse.json({ success: false, error: error.message }, { status: 500 })
    }
}
