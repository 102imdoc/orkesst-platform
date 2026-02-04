import prisma from '@/lib/prisma'

/**
 * Assistente de IA para o Motor de Documentos (OP-6.5).
 * Focado em auditabilidade, explicação e sugestão (não decisivo).
 */
export const AIDocumentAssistant = {
    /**
     * Analisa a completude e integridade de um documento antes da ativação.
     */
    async validateDocumentCompleteness(documentVersionId: string) {
        const version = await (prisma as any).documentVersion.findUnique({
            where: { id: documentVersionId },
            include: { document: true }
        })

        if (!version) throw new Error('Versão do documento não encontrada.')

        const content = version.contentSnapshot as any
        const issues: string[] = []

        // 1. Checagem de PGR (Cadeia de Risco -> Proteção)
        if (version.document.type === 'PGR') {
            const ghes = content.ghes || []
            
            for (const ghe of ghes) {
                // Verificar se todos os riscos do GHE têm medidas de controle ou EPIs associados no sistema
                const mappings = await (prisma as any).gHERiskMapping.findMany({
                    where: { gheId: ghe.id },
                    include: { risk: true }
                })

                for (const mapping of mappings) {
                    const epis = await (prisma as any).gHEEpiRequirement.findMany({
                        where: { gheId: ghe.id }
                    })

                    if (mapping.risk.type === 'FISICO' && epis.length === 0) {
                        issues.push(`GHE "${ghe.name}": Risco Físico "${mapping.risk.agent}" detectado sem EPI correspondente vinculado.`)
                    }
                }
            }
        }

        // 2. Persistir insights se houver falhas críticas
        if (issues.length > 0) {
            await (prisma as any).iAInsight.create({
                data: {
                    entityType: 'DOCUMENT',
                    entityId: version.documentId,
                    suggestion: 'Ajuste de Proteção Técnica',
                    analysis: `Inconsistência entre Riscos e Medidas de Proteção.`,
                    explanation: issues.join(' | '),
                    confidence: 0.98,
                    status: 'PENDING',
                    appliedVersionId: version.id
                }
            })
        }

        return {
            isValid: issues.length === 0,
            issues
        }
    },

    /**
     * Explica por que um determinado risco foi incluído no documento (Rastreabilidade Semântica).
     */
    async explainRiskInclusion(documentVersionId: string, riskAgent: string) {
        const sources = await (prisma as any).documentSource.findMany({
            where: { documentVersionId }
        })

        // No futuro, isso usaria um LLM para correlacionar fontes e fundamentação legal (NRs)
        return {
            agent: riskAgent,
            explanation: `Este agente foi incluído pois foi identificado no inventário de riscos do posto de trabalho vinculado ao GHE ativo durante o período de vigência.`,
            legalBase: 'NR-01, NR-09',
            sources: sources.map((s: any) => s.sourceType)
        }
    },

    /**
     * Sugere Medidas de Controle Baseadas em Riscos (IA Cognitiva).
     */
    async suggestControlMeasures(riskType: string, riskAgent: string) {
        // Mock de base de conhecimento técnica
        const knowledgeBase: Record<string, string[]> = {
            'RUÍDO': ['Uso de Protetor Auricular (EPI)', 'Adequação de layout', 'Enclausuramento de máquina'],
            'POEIRA': ['Uso de máscara PFF2', 'Exaustão localizada', 'Umidificação do processo'],
            'POSTURA': ['Ajuste ergonômico de bancada', 'Pausa programada', 'Treinamento de biomecânica']
        }

        const normalizedAgent = riskAgent.toUpperCase()
        const suggestions = knowledgeBase[normalizedAgent] || ['Medida de controle administrativa', 'Treinamento de conscientização']

        return {
            suggestions,
            disclaimer: 'Sugestões geradas por IA. A validação final e assinatura devem ser feitas pelo Engenheiro/Técnico responsável.'
        }
    }
}
