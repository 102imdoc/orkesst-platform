import prisma from '@/lib/prisma'
import { AuditService } from '@/domains/audit/audit.service'
import { CatService } from '@/domains/operational/cat.service'
import { PcmsoService } from '@/domains/operational/pcmso.service'
import { ExecutionService } from '@/domains/operational/execution.service'
import { AccessService } from '@/domains/authorization/access.service'
import { CausalAnalysisService } from '@/domains/operational/causal-analysis.service'

/**
 * Server-side service to aggregate all 10 layers of data for the Employee Dashboard.
 */
export async function getEmployeeDashboard(employeeId: string, context: { tenantId: string, userId: string }) {
    try {
        // 0. Identity & Scope Check (OP-ACCESS-V2)
        const access = await AccessService.validateAccess({
            userId: context.userId,
            tenantId: context.tenantId,
            action: 'VIEW_EMPLOYEE_COCKPIT',
            resource: 'EMPLOYEE',
            context: {
                employeeId: employeeId
            }
        })

        if (!access.allowed) {
            throw new Error(access.reason || 'Acesso negado ao Cockpit Operacional.')
        }

        // 1. Dossiê de Conformidade Base (Cadeia causal completa)
        const dossier = await AuditService.buildSSTComplianceDossier(employeeId, context.userId)

        // 2. Dados Extras: CATs e Histórico de Eventos Detalhado
        const injuriesArr = await CatService.getEmployeeInjuries(employeeId)
        const injuries = [...(injuriesArr || [])].sort((a: any, b: any) => new Date(b.occurrenceDate).getTime() - new Date(a.occurrenceDate).getTime())
        
        const eventsArr = await ExecutionService.getEmployeeHistory(employeeId)
        const events = [...eventsArr].sort((a: any, b: any) => new Date(b.eventDate).getTime() - new Date(a.eventDate).getTime())
        
        const examsArr = await (prisma as any).examExecution.findMany({
            where: { employeeId }
        })
        const examExecutions = [...(examsArr || [])].sort((a: any, b: any) => 
            new Date(b.requestedAt || 0).getTime() - new Date(a.requestedAt || 0).getTime()
        )

        // 3. Heurísticas de Regularidade
        const lastAso = events.find((e: any) => e.type === 'ASO')
        let asoStatus: 'VALID' | 'EXPIRED' | 'PENDING' | 'INAPTO' = !lastAso ? 'PENDING' :
                          new Date(lastAso.eventDate).getTime() + (365 * 24 * 60 * 60 * 1000) < Date.now() ? 'EXPIRED' : 'VALID'

        // [Phase 52] Enrich EPI Evidence with Pending/Confirmed OperationalEvents
        const epiEvents = events.filter((e: any) => e.type === 'EPI_DELIVERY')
        const enrichedEpis = [
            ...dossier.evidence.epis,
            ...epiEvents.map((e: any) => {
                const metadata = e.metadata || {}
                return {
                    id: e.id,
                    epi: metadata.epiName || metadata.epiId || 'Equipamento',
                    ca: metadata.ca || '0000',
                    deliveryDate: e.eventDate,
                    expiryDate: metadata.validUntil || new Date(new Date(e.eventDate).getTime() + (365 * 24 * 60 * 60 * 1000)).toISOString(),
                    status: e.status, // PENDING, COMPLETED
                    isOperationalEvent: true,
                    gheName: metadata.gheName,
                    riskName: metadata.riskName
                }
            })
        ]

        // [Phase 53] Enrich Exams with Real Executions
        const enrichedExams = examExecutions.map((ex: any) => ({
            id: ex.id,
            name: ex.examName,
            code: ex.examCode,
            status: ex.status, // PENDING, CONDUCTED, COMPLETED
            result: ex.result,
            requestedAt: ex.requestedAt,
            conductedAt: ex.conductedAt,
            validUntil: ex.validUntil,
            origin: ex.origin,
            isTechnicalExecution: true
        }))

        // [Phase 55] Detect Inaptitude in complementary exams
        // A newer APTO ASO overrides an older INAPTO exam (e.g., after relocation)
        const lastAsoDate = lastAso ? new Date(lastAso.eventDate).getTime() : 0;
        const hasRecentInaptoExam = enrichedExams.some((e: any) => 
            e.status === 'COMPLETED' && 
            (e.result?.toUpperCase().includes('INAPTO') || e.result?.toUpperCase().includes('ALTERADO')) &&
            new Date(e.conductedAt || e.requestedAt).getTime() >= lastAsoDate
        );

        // [Phase 57] Automatic Punitive Turn: Force INAPTO if critical risk mitigation is missing
        const exams = dossier.employee.activeGheId ? await PcmsoService.getRequiredExamsByGhe(dossier.employee.activeGheId, employeeId) : [];
        const hasUnmitigatedCriticalRisk = (exams || []).some((e: any) => !e.mitigated && e.riskSeverity >= 4);
 
        if (hasRecentInaptoExam || hasUnmitigatedCriticalRisk) {
            asoStatus = 'INAPTO';
        }

        // 3.5. Análise Causal & RAG
        console.log('[getEmployeeDashboard] 3.5. Causal Intelligence...');
        const analysis = await CausalAnalysisService.analyzeComplianceGaps(employeeId, context.userId)

        // 4. Formatação para as 10 camadas
        // const exams = dossier.employee.activeGheId ? await PcmsoService.getRequiredExamsByGhe(dossier.employee.activeGheId, employeeId) : [];

        return {
            employee: dossier.employee,
            id: employeeId,
            events: events,
            health: {
                asoStatus: asoStatus,
                lastAsoDate: lastAso?.eventDate || null,
                exams: enrichedExams,
                mitigatedAgents: (exams || []).filter((e: any) => e.mitigated).map((e: any) => e.name) // [Phase 56]
            },
            status: {
                aso: asoStatus,
                exams: enrichedExams.some((e: any) => e.status === 'PENDING') ? 'PENDING' : (asoStatus === 'INAPTO' ? 'CRITICAL' : 'OK'),
                epis: enrichedEpis.some((e: any) => e.status === 'PENDING') ? 'PENDING' : 'OK',
                docs: dossier.legalAssets.length > 0 ? 'OK' : 'EMPTY',
                trainings: 'OK',
                mitigation: hasUnmitigatedCriticalRisk ? 'PUNITIVE' : (exams.some((e: any) => e.mitigated) ? 'PROTECTED' : 'NONE')
            },
            alerts: [
                ...(asoStatus === 'INAPTO' ? [{ severity: 'CRITICAL', label: 'INAPTIDÃO MÉDICA DETECTADA', origin: 'PCMSO' }] : []),
                ...(asoStatus === 'EXPIRED' ? [{ severity: 'CRITICAL', label: 'ASO Vencido', origin: 'PCMSO' }] : []),
                ...(asoStatus === 'PENDING' && !lastAso ? [{ severity: 'CRITICAL', label: 'ASO Inexistente', origin: 'PCMSO' }] : []),
                ...(enrichedEpis.some((e: any) => e.status === 'PENDING') ? [{ severity: 'HIGH', label: 'EPI Pendente de Confirmação', origin: 'NR-06' }] : []),
                ...(enrichedExams.some((e: any) => e.status === 'PENDING') ? [{ severity: 'HIGH', label: 'Exame Complementar Pendente', origin: 'PCMSO' }] : []),
                ...(exams.some((e: any) => e.mitigated) ? [{ severity: 'INFO', label: 'RISCO MITIGADO POR EPI', origin: 'NR-06' }] : []),
                ...(exams.filter((e: any) => e.mitigationGap === 'MISSING_DELIVERY').map((e: any) => ({ severity: 'CRITICAL', label: `ENTREGA DE EPI AUSENTE: ${e.name}`, origin: 'NR-06' }))),
                ...(exams.filter((e: any) => e.mitigationGap === 'EXPIRED_EPI').map((e: any) => ({ severity: 'CRITICAL', label: `EPI COM CA VENCIDO: ${e.name}`, origin: 'NR-06' }))),
                ...(exams.filter((e: any) => e.mitigationGap === 'MISSING_SIGNATURE').map((e: any) => ({ severity: 'HIGH', label: `EPI SEM ACEITE FORMAL: ${e.name}`, origin: 'NR-06' }))),
                ...(hasUnmitigatedCriticalRisk ? [{ severity: 'CRITICAL', label: 'INAPTIDÃO POR FALHA DE PROTEÇÃO', origin: 'SST' }] : [])
            ],
            structure: dossier.timeline[0] || null,
            risks: dossier.timeline[0]?.risks || [],
            evidence: {
                ...dossier.evidence,
                epis: enrichedEpis,
                exams: enrichedExams
            },
            documents: dossier.legalAssets,
            esocial: {
                s2240: 'SYNCED',
                s2220: lastAso ? 'SYNCED' : 'PENDING'
            },
            safety: {
                epiCompliance: enrichedEpis.some((e: any) => e.status === 'PENDING') ? 'PENDING' : (enrichedEpis.length > 0 ? 'OK' : 'GAP'),
                mitigationActive: (exams || []).some((e: any) => e.mitigated)
            },
            timeline: events.map((e: any) => ({
                id: e.id,
                type: e.type,
                date: e.eventDate,
                status: e.status,
                description: e.metadata?.description || e.type
            })),
            aiInsights: 'aiInsights' in analysis ? analysis.aiInsights : [],
            insights: await (prisma as any).iAInsight.findMany({
                where: { 
                    OR: [
                        { entityType: 'EMPLOYEE', entityId: employeeId },
                        { entityType: 'DOCUMENT', entityId: { in: dossier.legalAssets.map((d: any) => d.id) } }
                    ]
                },
                orderBy: { createdAt: 'desc' },
                take: 5
            }),
            dossier // raw data if needed
        }
    } catch (error) {
        console.error('[service_getEmployeeDashboard] FATAL ERROR:', error)
        if (error instanceof Error) {
            console.error('[service_getEmployeeDashboard] STACK:', error.stack);
        }
        throw new Error(`Falha ao consolidar dados técnicos do colaborador: ${(error as Error).message}`)
    }
}
