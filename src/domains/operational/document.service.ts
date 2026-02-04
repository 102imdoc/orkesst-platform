import prisma from '@/lib/prisma'
import { AIDocumentAssistant } from './document-assistant.service'

/**
 * DocumentService (OP-DOCUMENT-ENGINE)
 * Governa o ciclo de vida, versionamento e imutabilidade dos ativos legais (PGR, PCMSO).
 */
export const DocumentService = {
    /**
     * Cria uma nova versão (Snapshot) de um documento.
     */
    async createVersion(params: {
        documentId: string,
        content: any,
        authorId: string,
        changeReason?: string
    }) {
        // 1. Criar a versão no estado DRAFT
        const version = await (prisma as any).documentVersion.create({
            data: {
                documentId: params.documentId,
                versionNumber: await this.getNextVersionNumber(params.documentId),
                contentSnapshot: params.content,
                authorId: params.authorId,
                status: 'DRAFT',
                metadata: {
                    changeReason: params.changeReason || 'Nova revisão técnica',
                    timestamp: new Date().toISOString()
                }
            }
        })

        // 2. Disparar Assistente de IA para análise preliminar
        await AIDocumentAssistant.validateDocumentCompleteness(version.id)

        return version
    },

    /**
     * Ativa uma versão do documento, tornando-a a "Verdade Técnica" atual.
     */
    async activateVersion(versionId: string, authorId: string) {
        // 1. Validar Integridade via IA antes da ativação
        const validation = await AIDocumentAssistant.validateDocumentCompleteness(versionId)
        
        if (!validation.isValid) {
            throw new Error(`Falha na ativação: ${validation.issues.join(', ')}`)
        }

        const version = await (prisma as any).documentVersion.findUnique({
            where: { id: versionId },
            include: { document: true }
        })

        if (!version) throw new Error('Versão não encontrada.')

        // 2. Transação: Desativar anterior e ativar nova
        return await (prisma as any).$transaction([
            // Desativa versões ativas anteriores do mesmo documento
            (prisma as any).documentVersion.updateMany({
                where: { documentId: version.documentId, status: 'ACTIVE' },
                data: { status: 'ARCHIVED' }
            }),
            // Ativa a versão atual
            (prisma as any).documentVersion.update({
                where: { id: versionId },
                data: { 
                    status: 'ACTIVE',
                    activatedAt: new Date(),
                    activatedBy: authorId
                }
            })
        ])
    },

    /**
     * Busca o próximo número de versão sequencial.
     */
    async getNextVersionNumber(documentId: string): Promise<number> {
        const lastVersion = await (prisma as any).documentVersion.findFirst({
            where: { documentId },
            orderBy: { versionNumber: 'desc' }
        })
        return (lastVersion?.versionNumber || 0) + 1
    },

    /**
     * Associa eventos operacionais (CAT, Mudança de Risco) a uma versão de documento.
     */
    async linkSourceEvents(versionId: string, eventIds: string[]) {
        const links = eventIds.map(eventId => ({
            documentVersionId: versionId,
            sourceType: 'OPERATIONAL_EVENT',
            sourceId: eventId,
            metadata: { linkedAt: new Date().toISOString() }
        }))

        return await (prisma as any).documentSource.createMany({
            data: links
        })
    }
}
