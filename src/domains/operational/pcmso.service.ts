import prisma from '@/lib/prisma'

/**
 * PcmsoService (OP-MEDICAL-INTELLIGENCE)
 * Gerencia o mapeamento de exames obrigatórios com base nos riscos e GHE.
 */
export const PcmsoService = {
    /**
     * Identifica os exames obrigatórios para um colaborador.
     */
    async getRequiredExamsByGhe(gheId: string, employeeId?: string) {
        const ghe = await (prisma as any).ghe.findUnique({
            where: { id: gheId }
        })

        if (!ghe) throw new Error(`GHE '${gheId}' não encontrado.`)

        // Deep fetch for mock environment (Ignore initial nested pointers for reliability)
        if (ghe) {
            const comps = await (prisma as any).gHEComposition.findMany({
                where: { gheId: gheId }
            })
            for (const c of comps) {
                c.posto = await (prisma as any).postoTrabalho.findUnique({ where: { id: c.postoId } })
                if (c.posto) {
                    c.posto.riscos = await (prisma as any).riskExposure.findMany({
                        where: { postoTrabalhoId: c.postoId }
                    }) || []
                    for (const r of c.posto.riscos) {
                         r.risk = await (prisma as any).riskInventory.findUnique({ where: { id: r.riskId } })
                         if (!r.risk) r.risk = { agent: 'DESCONHECIDO', type: 'OUTRO' }
                    }
                }
                c.cargo = await (prisma as any).cargo.findUnique({ where: { id: c.cargoId } })
                if (c.cargo && !c.cargo.riscos) c.cargo.riscos = []
            }
            ghe.compositions = comps
        }

        if (!ghe) throw new Error('GHE não encontrado.')

        const exams: any[] = [
            { name: 'Avaliação Clínica (Anamnese)', type: 'CLINICAL', code: 'EXAM-CLIN-01', base: 'NR-07' }
        ]

        // Regras de negócio para inclusão de exames complementares baseadas nos riscos do GHE
        const compositions = ghe.compositions || []
        const allRisks = (compositions || []).flatMap((c: any) => [
            ...(c.posto?.riscos || []),
            ...(c.cargo?.riscos || [])
        ])

        // Contexto de EPIs para mitigação (se employeeId for fornecido)
        let activeEpis: any[] = []
        if (employeeId) {
            activeEpis = await (prisma as any).epiDelivery.findMany({
                where: { 
                    employeeId,
                    expiryDate: { gt: new Date() }
                },
                include: { epiCatalog: true }
            })

            // Fetch catalogs explicitly for mock store results
            for (const d of activeEpis) {
                if (!d.epiCatalog && d.epiId) {
                    d.epiCatalog = await (prisma as any).epiCatalog.findUnique({ where: { id: d.epiId } })
                }
            }
        }

        allRisks.forEach((mapping: any) => {
            const risk = mapping.risk
            if (!risk || !risk.agent) return // Inconsistência de dados
            const agent = risk.agent.toUpperCase()
            
            // Lógica de Mitigação por EPI (Phase 56/57: Efficacy Verification)
            let isMitigatedByEpi = false
            let mitigationGap: string | null = null

            const matchingDeliveries = activeEpis.filter((delivery: any) => {
                const epiCatalog = delivery.epiCatalog || delivery.metadata?.epiCatalog || { name: delivery.metadata?.epiName || 'DESCONHECIDO' }
                const epiName = (epiCatalog.name || '').toUpperCase()
                
                return (agent.includes('RUÍDO') && 
                    (epiName.includes('PROTETOR') || epiName.includes('CONCHA') || epiName.includes('AURICULAR') || epiName.includes('PLUG')))
            })

            if (matchingDeliveries.length > 0) {
                // Se houver múltiplas entregas, verificamos se ALGUMA é eficaz
                for (const d of matchingDeliveries) {
                    const epiCatalog = d.epiCatalog || d.metadata?.epiCatalog || { name: d.metadata?.epiName || 'DESCONHECIDO' }
                    const hasSignature = !!d.signatureHash || !!d.metadata?.signatureHash
                    const isExpired = d.expiryDate && new Date(d.expiryDate) < new Date()
                    const isCaValid = (epiCatalog.status || d.metadata?.caStatus || 'VALID').toUpperCase() === 'VALID'

                    if (hasSignature && !isExpired && isCaValid) {
                        isMitigatedByEpi = true
                        mitigationGap = null
                        break
                    } else {
                        // Se nenhuma for eficaz, registramos o último motivo encontrado (ou priorizamos o mais grave)
                        if (!hasSignature) mitigationGap = 'MISSING_SIGNATURE'
                        else if (isExpired) mitigationGap = 'EXPIRED_EPI'
                        else if (!isCaValid) mitigationGap = 'INVALID_CA'
                    }
                }
            } else if (agent.includes('RUÍDO')) {
                mitigationGap = 'MISSING_DELIVERY'
            }

            if (agent.includes('RUÍDO')) {
                exams.push({ 
                    name: 'Audiometria Tonal Ocupacional', 
                    type: 'COMPLEMENTARY', 
                    code: 'EXAM-AUDI-01', 
                    base: 'QUADRO II - NR-07',
                    mitigated: isMitigatedByEpi,
                    mitigationSource: isMitigatedByEpi ? 'EPI_EFFECTIVE' : null,
                    mitigationGap: isMitigatedByEpi ? null : mitigationGap,
                    riskSeverity: mapping.severity || 4
                })
            }
            if (mapping.risk.type === 'QUIMICO') {
                exams.push({ name: 'Espirometria', type: 'COMPLEMENTARY', code: 'EXAM-ESPI-01', base: 'PROTOCOLOS DE EXPOSIÇÃO QUÍMICA' })
            }
            if (mapping.risk.type === 'BIOLOGICO') {
                exams.push({ name: 'Hemograma Completo', type: 'COMPLEMENTARY', code: 'EXAM-HEMO-01', base: 'NR-32' })
            }
        })

        return exams
    },

    /**
     * Calcula a periodicidade de um exame para um colaborador específico.
     */
    async calculatePeriodicity(employeeId: string, examCode: string) {
        const employee = await (prisma as any).employee.findUnique({
            where: { id: employeeId }
        })

        if (!employee) throw new Error('Colaborador não encontrado.')

        // Robust fetch for mock
        let currentHistory = (employee as any).history?.[0];
        if (!currentHistory) {
            const history = await (prisma as any).employmentHistory.findMany({
                where: { employeeId, endDate: null },
                take: 1
            });
            currentHistory = history[0];
        }

        let currentGhe = currentHistory?.ghe;
        if (currentHistory && !currentGhe) {
            currentGhe = await (prisma as any).ghe.findUnique({
                where: { id: currentHistory.gheId },
                include: { compositions: true }
            });
        }

        // [Phase 56] Mitigation Impact on Periodicity
        const requiredExams = await this.getRequiredExamsByGhe(currentHistory.gheId, employeeId)
        const examRequirement = requiredExams.find(e => e.code === examCode)

        // If mitigated by EPI, periodicity of routine exams (like Audiometry) can often be extended
        if (examRequirement?.mitigated && examCode === 'EXAM-AUDI-01') {
            return 24 // 2 years instead of 1 year
        }

        // 1. Se houver exposição a riscos físicos, químicos ou biológicos com severidade alta, o PCMSO geralmente exige periodicidade anual.
        const hasHighRisk = currentGhe?.compositions?.some((c: any) => 
            [...(c.posto?.riscos || []), ...(c.cargo?.riscos || [])].some((r: any) => r.severity >= 4)
        )

        if (hasHighRisk) return 12 // meses

        // 2. Regras de idade (NR-07)
        const age = this.calculateAge(employee.birthDate || new Date('1990-01-01'))
        if (age < 18 || age > 45) return 12 // meses
        return 24 // meses
    },

    /**
     * Helper para cálculo de idade
     */
    calculateAge(birthday: Date) {
        const ageDifMs = Date.now() - birthday.getTime();
        const ageDate = new Date(ageDifMs);
        return Math.abs(ageDate.getUTCFullYear() - 1970);
    }
}
