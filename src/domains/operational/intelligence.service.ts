import prisma from '@/lib/prisma'
import { AlertService } from '@/domains/billing/alert.service'

/**
 * Serviço de Inteligência para SST (OP-3.1).
 * O GHE Advisor do Orkesst. Realiza o mapeamento causal NR-01/NR-07.
 */
export const IntelligenceService = {
    /**
     * Calcula o Nível de Risco baseado na Matriz NR-01.
     */
    calculateRiskLevel(severity: number, probability: number) {
        const score = severity * probability
        let label = 'BAIXO'
        let color = '#10b981' // Green
        let action = 'Monitoramento Periódico'

        if (score >= 15) {
            label = 'INTOLERÁVEL'
            color = '#ef4444' // Red
            action = 'Interrupção Imediata / Controle Crítico'
        } else if (score >= 10) {
            label = 'SUBSTANCIAL'
            color = '#f97316' // Orange
            action = 'Medidas de Controle Prioritárias'
        } else if (score >= 6) {
            label = 'MODERADO'
            color = '#eab308' // Yellow
            action = 'Planejar Melhorias'
        }

        return { score, label, color, action }
    },

    /**
     * Sugere agrupamentos de GHE com Heurísticas Avançadas.
     * Considera: Setor, Fingerprint, Matriz de Risco e CBO.
     */
    async suggestGHEs(unidadeId: string) {
        const postos = await (prisma as any).postoTrabalho.findMany({
            where: { setor: { unidadeId }, status: 'ACTIVE' },
            include: {
                cargos: true,
                setor: true,
                riscos: {
                    include: { risk: true }
                }
            }
        })

        if (postos.length < 2) return []

        const suggestions: any[] = []

        for (let i = 0; i < postos.length; i++) {
            for (let j = i + 1; j < postos.length; j++) {
                const p1 = postos[i]
                const p2 = postos[j]

                let similarityScore = 0
                const reasons: string[] = []

                // 1. Fingerprint Exact Match (Agente + Intensidade + Meio)
                const f1 = this.generatePostoFingerprint(p1)
                const f2 = this.generatePostoFingerprint(p2)
                if (f1 === f2) {
                    similarityScore += 70
                    reasons.push('Ambiente e Agentes Identicos (Fingerprint)')
                }

                // 2. Similaridade de Perfil de Criticidade (NR-01)
                const riskProfile1 = this.getRiskProfileHash(p1)
                const riskProfile2 = this.getRiskProfileHash(p2)
                if (riskProfile1 === riskProfile2 && riskProfile1 !== 'NONE') {
                    similarityScore += 20
                    reasons.push('Mesmo Perfil de Criticidade (Matriz NR-01)')
                }

                // 3. Mesmo Setor
                if (p1.setorId === p2.setorId) {
                    similarityScore += 10
                    reasons.push('Proximidade Física (Mesmo Setor)')
                }

                if (similarityScore >= 60) {
                    suggestions.push({
                        score: Math.min(similarityScore, 100),
                        reasons,
                        members: [
                            { id: p1.id, name: p1.name, type: 'POSTO' },
                            { id: p2.id, name: p2.name, type: 'POSTO' }
                        ],
                        suggestedName: `GHE Sugerido: ${p1.name} + ${p2.name}`
                    })
                }
            }
        }

        return suggestions
    },

    /**
     * Gera um hash representativo da criticidade dos riscos do posto.
     */
    getRiskProfileHash(posto: any) {
        if (!posto.riscos || posto.riscos.length === 0) return 'NONE'
        return posto.riscos
            .map((re: any) => {
                const matrix = this.calculateRiskLevel(re.severity || 1, re.probability || 1)
                return `${re.riskId}:${matrix.label}`
            })
            .sort()
            .join('|')
    },

    /**
     * Gera a "Impressão Digital" de exposição de um posto.
     */
    generatePostoFingerprint(posto: any) {
        const risks = (posto.riscos || [])
            .map((re: any) => `${re.risk.type}:${re.risk.agent}:${re.intensity || ''}`)
            .sort()
            .join('|')
        const meta = `${posto.floorType || ''}-${posto.lighting || ''}`
        return `${risks}#${meta}`
    },

    /**
     * Verifica impacto documental com foco em conformidade dinâmica.
     */
    async checkDocumentImpact(data: {
        entityType: string;
        entityId: string;
        action: string;
        details: any;
    }) {
        // Busca documentos ativos que referenciam esta entidade
        const docs = await (prisma as any).documentVersion.findMany({
            where: {
                status: 'ACTIVE',
                // Logica simplificada: se a entidade mudou, revisamos docs que a contem
                sourceData: {
                    path: '$.nodes[*].id',
                    equals: data.entityId
                }
            },
            include: { document: true }
        })

        for (const ver of docs) {
            await (AlertService as any).create({
                empresaClienteId: 'SYSTEM',
                severity: data.action === 'CREATE_RISK' ? 'HIGH' : 'MEDIUM',
                title: `Alerta GHE Advisor: ${ver.document.type}`,
                message: `Uma mudança em ${data.entityType} pode exigir atualização no document ${ver.document.type} (v${ver.versionTag}).`,
                metadata: {
                    documentId: ver.documentId,
                    versionId: ver.id,
                    entityId: data.entityId,
                    change: data.details
                }
            })
        }

        return docs.length
    }
}
