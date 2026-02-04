import { AuditService } from '@/domains/audit/audit.service'
import { DecisionTraceService } from '@/domains/audit/decision-trace.service'
import { RAGService } from '@/domains/ai/services/rag.service'

/**
 * CausalAnalysisService (OP-INTELLIGENCE-V1)
 * Analisa a integridade técnica da cadeia causal de SST para defesa jurídica e 
 * conformidade proativa.
 */
export const CausalAnalysisService = {
    /**
     * Identifica lacunas (Gaps) entre riscos ativos e proteções (EPI/Médico).
     */
    async analyzeComplianceGaps(employeeId: string, authorId: string) {
        // 1. Obter o Dossiê Forense (A base de dados unificada)
        const dossier = await AuditService.buildSSTComplianceDossier(employeeId, authorId)
        const currentGhe = dossier.timeline[0] // Assume-se que o primeiro é o atual

        if (!currentGhe) return { score: 100, gaps: [], status: 'NO_ACTIVE_GHE' }

        const gaps: any[] = []
        let totalRisks = currentGhe.risks.length
        let coveredRisks = 0

        // 2. Análise de Cobertura de EPIs vs Riscos
        currentGhe.risks.forEach((risk: any) => {
            let isProtected = false
            
            // Verifica se há EPI entregue para este tipo de risco
            // Lógica simplificada: mapeia tipo de risco para palavras-chave de EPI
            const epiKeywords = this.getEpiKeywordsForRisk(risk.type, risk.agent)
            const delivery = dossier.evidence.epis.find((e: any) => 
                epiKeywords.some(kw => e.epi.toUpperCase().includes(kw)) &&
                new Date(e.expiryDate) > new Date()
            )

            if (delivery) {
                isProtected = true
                coveredRisks++
            } else if (risk.severity >= 3) {
                gaps.push({
                    type: 'SAFETY',
                    severity: 'HIGH',
                    risk: risk.agent,
                    message: `Risco crítico sem EPI eficaz detectado no histórico.`
                })
            }
        })

        // 3. Análise de Cobertura Médica (PCMSO)
        const lastAso = dossier.evidence.asos[0]
        if (!lastAso) {
            gaps.push({
                type: 'MEDICAL',
                severity: 'CRITICAL',
                message: 'Nenhum ASO (Atestado de Saúde Ocupacional) encontrado para o contrato atual.'
            })
        } else {
            const asoExpiry = new Date(lastAso.date).getTime() + (365 * 24 * 60 * 60 * 1000)
            if (asoExpiry < Date.now()) {
                gaps.push({
                    type: 'MEDICAL',
                    severity: 'HIGH',
                    message: `ASO vencido em ${new Date(asoExpiry).toLocaleDateString()}.`
                })
            }
        }

        // 4. Cálculo do Score de Conformidade (Heurística Orkesst)
        const score = totalRisks > 0 ? Math.round((coveredRisks / totalRisks) * 100) : 100
        const finalScore = gaps.some(g => g.severity === 'CRITICAL') ? 0 : score
        const recommendations = this.recommendMitigation(gaps)

        const analysisResult = {
            score: finalScore,
            gaps,
            status: finalScore > 80 ? 'PROTECTED' : finalScore > 50 ? 'WARNING' : 'HAZARDOUS',
            recommendations,
            lastAudit: dossier.metadata.generatedAt,
            aiInsights: [] as any[]
        }

        // 6. Enriquecimento via RAG (AI Analysis)
        // Se houver gaps críticos, busca embasamento na norma
        if (gaps.length > 0) {
            try {
                const mainGap = gaps[0]
                const query = `Quais as exigências da norma regulamentadora para o risco ${mainGap.risk}?`
                const ragResult = await RAGService.ask(query)
                
                analysisResult.aiInsights.push({
                    context: mainGap.risk,
                    content: ragResult.answer,
                    citations: ragResult.sources
                })
            } catch (err) {
                console.warn('[CausalAnalysis] RAG failed:', err)
            }
        }

        // 5. Capturar Trilha de Decisão Forense (Imutável)
        await DecisionTraceService.captureTrace(employeeId, authorId, {
            ...analysisResult,
            context: {
                ghe: currentGhe.ghe || 'Unknown GHE',
                risks: currentGhe.risks || [],
                evidenceCount: (dossier.evidence.epis?.length || 0) + (dossier.evidence.asos?.length || 0)
            }
        })

        return analysisResult
    },

    /**
     * Gera recomendações de mitigação baseadas nos gaps detectados.
     */
    recommendMitigation(gaps: any[]): string[] {
        const actions = new Set<string>()

        gaps.forEach(gap => {
            if (gap.type === 'SAFETY') {
                actions.add(`Registrar entrega de EPI: ${gap.risk}`)
                actions.add(`Validar Certificado de Aprovação (CA) para ${gap.risk}`)
            }
            if (gap.type === 'MEDICAL') {
                actions.add('Agendar Exame Clínico (ASO)')
                actions.add('Verificar protocolos de exames complementares do PCMSO')
            }
        })

        if (actions.size === 0) return ['Manter monitoramento contínuo']
        return Array.from(actions)
    },

    /**
     * Mapeia tipos de risco para palavras-chave de EPIs (Simulado).
     */
    getEpiKeywordsForRisk(riskType: string, agent: string): string[] {
        const ag = agent.toUpperCase()
        if (ag.includes('RUÍDO')) return ['PROTETOR', 'AURICULAR', 'ABAFADOR']
        if (riskType === 'QUIMICO') return ['MÁSCARA', 'RESPIRADOR', 'LUVAS']
        if (riskType === 'BIOLOGICO') return ['LUVAS', 'AVENTAL', 'MÁSCARA']
        if (ag.includes('QUEDA') || ag.includes('ALTURA')) return ['CINTO', 'TALABARTE', 'CAPACETE']
        return []
    }
}
