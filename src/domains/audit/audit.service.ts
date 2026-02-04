import prisma from '@/lib/prisma';

export interface CreateAuditLogInput {
    category?: string;
    type?: string;
    authorId: string;
    entityId: string;
    entityType: string;
    action: string;
    previousState?: any;
    nextState?: any;
    reason?: string;
    metadata?: any;
}

export const AuditService = {
    /**
     * Registra uma ação na trilha de auditoria imutável.
     */
    logAction: async (input: CreateAuditLogInput) => {
        return (prisma as any).auditLog.create({
            data: {
                category: input.category || input.type || 'TECHNICAL',
                authorId: input.authorId,
                entityId: input.entityId,
                entityType: input.entityType,
                action: input.action,
                previousState: input.previousState,
                nextState: input.nextState,
                reason: input.reason,
                metadata: input.metadata
            },
        })
    },

    logFinancial: async (input: Omit<CreateAuditLogInput, 'category' | 'type'>) => {
        return AuditService.logAction({ ...input, category: 'FINANCIAL' })
    },

    logOperational: async (input: Omit<CreateAuditLogInput, 'category' | 'type'>) => {
        return AuditService.logAction({ ...input, category: 'OPERATIONAL' })
    },

    logTechnical: async (input: Omit<CreateAuditLogInput, 'category' | 'type'>) => {
        return AuditService.logAction({ ...input, category: 'TECHNICAL' })
    },

    /**
     * Recupera os últimos logs do sistema para a Timeline Global.
     */
    getGlobalLogs: async (limit = 50) => {
        return (prisma as any).auditLog.findMany({
            take: limit,
            orderBy: { createdAt: 'desc' }
        })
    },

    /**
     * Constrói o Dossiê de um Evento para defesa jurídica.
     */
    buildEventDossier: async (eventId: string) => {
        const event = await prisma.consumptionEvent.findUnique({
            where: { id: eventId },
            include: {
                contratoVersion: {
                    include: { contrato: true }
                },
                invoiceItem: {
                    include: { invoice: true }
                }
            }
        })

        if (!event) throw new Error('Evento não encontrado.')

        // Busca logs relacionados
        const logs = await prisma.auditLog.findMany({
            where: { entityId: eventId },
            orderBy: { createdAt: 'asc' }
        })

        return {
            event,
            logs,
            reconstructionBasis: {
                contractVersionId: event.contratoVersionId,
                timestamp: event.operationalOccurredAt,
                statusAtBirth: event.status
            }
        }
    },
    
    /**
     * Constrói o "Dossiê de Conformidade SST" para fiscalização (MTE/eSocial).
     * Reconstitui a cadeia causal para um trabalhador em um dado período.
     */
    buildSSTComplianceDossier: async (employeeId: string, authorId: string) => {
        // 1. Dados Base do Trabalhador
        const employee = await (prisma as any).employee.findUnique({
            where: { id: employeeId },
            include: { empresaCliente: true }
        })

        if (!employee) throw new Error('Trabalhador não encontrado.')

        // 2. Histórico Ocupacional (Linha do Tempo)
        const historyArr = await (prisma as any).employmentHistory.findMany({
            where: { employeeId }
        })
        const history = [...historyArr].sort((a: any, b: any) => 
            new Date(a.startDate).getTime() - new Date(b.startDate).getTime()
        )

        // Robust fetch for GHE relations (Mock workaround)
        for (const h of history) {
            if (h.gheId && !h.ghe) {
                const ghe = await (prisma as any).ghe.findUnique({
                    where: { id: h.gheId }
                })
                if (ghe) {
                    // Deep fetch compositions
                    const comps = await (prisma as any).gHEComposition.findMany({
                        where: { gheId: h.gheId }
                    })
                    for (const c of comps) {
                        c.posto = await (prisma as any).postoTrabalho.findUnique({ where: { id: c.postoId } })
                        if (c.posto) {
                            c.posto.riscos = await (prisma as any).riskExposure.findMany({
                                where: { postoTrabalhoId: c.postoId }
                            })
                            for (const r of c.posto.riscos) {
                                r.risk = await (prisma as any).riskInventory.findUnique({ where: { id: r.riskId } })
                                // Safety: Ensure risk object exists even if ID lookup fails
                                if (!r.risk) r.risk = { agent: 'DESCONHECIDO', type: 'OUTRO' }
                            }
                        }
                        c.cargo = await (prisma as any).cargo.findUnique({ where: { id: c.cargoId } })
                    }
                    ghe.compositions = comps
                    h.ghe = ghe
                }
            }
        }

        // 3. Eventos Operacionais (ASO, Treinamentos)
        const eventsArr = await (prisma as any).operationalEvent.findMany({
            where: { employeeId }
        })
        const events = [...eventsArr].sort((a: any, b: any) => 
            new Date(b.eventDate).getTime() - new Date(a.eventDate).getTime()
        )

        // 4. Entregas de EPI
        const epiDeliveriesArr = await (prisma as any).epiDelivery.findMany({
            where: { employeeId },
            include: { epiCatalog: true }
        })
        const epiDeliveries = [...epiDeliveriesArr].sort((a: any, b: any) => 
            new Date(b.deliveryDate).getTime() - new Date(a.deliveryDate).getTime()
        )

        // 5. Acidentes de Trabalho (CAT)
        const injuries = await (prisma as any).occupationInjury.findMany({
            where: { employeeId },
            orderBy: { occurrenceDate: 'desc' }
        })

        // 6. Documentos Relacionados (PGR/PCMSO da Unidade)
        const unitIds = [...new Set(history.map((h: any) => h.unidadeId))]
        const documents = await (prisma as any).document.findMany({
            where: { 
                OR: [
                    { targetId: { in: unitIds } }, // Documentos da Unidade
                    { targetId: employeeId }      // Documentos do Trabalhador (PPP/Ficha EPI)
                ],
                status: 'ACTIVE'
            },
            include: { currentVersion: true }
        })

        const dossier = {
            metadata: {
                title: `DOSSIÊ DE CONFORMIDADE SST: ${employee.name}`,
                generatedAt: new Date(),
                authorId,
                status: 'AUDIT_READY'
            },
            employee: {
                id: employee.id,
                name: employee.name,
                cpf: employee.cpf,
                company: employee.empresaCliente.name,
                activeGheId: history.find((h: any) => h.endDate === null)?.gheId || null
            },
            timeline: history.map((h: any) => ({
                period: `${h.startDate.toISOString().split('T')[0]} - ${h.endDate?.toISOString().split('T')[0] || 'ATUAL'}`,
                ghe: h.ghe?.name,
                risks: (h.ghe?.compositions || []).flatMap((c: any) => [
                    ...(c.posto?.riscos || []),
                    ...(c.cargo?.riscos || [])
                ]).map((r: any) => ({
                    agent: r.risk?.agent || 'Desconhecido',
                    type: r.risk?.type || 'OUTRO',
                    severity: r.severity,
                    probability: r.probability
                })),
                epiRequirements: (h.ghe?.epiRequirements || []).map((e: any) => e.epiCatalog?.name || 'EPI')
            })),
            evidence: {
                asos: events.filter((e: any) => e.type === 'ASO').map((e: any) => ({
                    id: e.id,
                    type: e.metadata?.asoType,
                    date: e.eventDate,
                    result: e.metadata?.result
                })),
                exams: events.filter((e: any) => e.type === 'EXAM').map((e: any) => ({
                    id: e.id,
                    code: e.metadata?.examCode,
                    date: e.eventDate,
                    result: e.metadata?.result
                })),
                epis: epiDeliveries.map((d: any) => {
                    const catalog = d.epiCatalog || { name: 'EPI', ca: '0000' }
                    return {
                        id: d.id,
                        epi: catalog.name,
                        ca: catalog.ca,
                        deliveryDate: d.deliveryDate,
                        expiryDate: d.expiryDate
                    }
                }),
                accidents: injuries.map((i: any) => ({
                    id: i.id,
                    date: i.occurrenceDate,
                    type: i.type,
                    agent: i.agent,
                    bodyPart: i.bodyPart,
                    catNumber: i.catNumber
                }))
            },
            legalAssets: [
                ...documents.map((d: any) => ({
                    docType: d.type,
                    version: d.currentVersion?.version,
                    status: d.status
                })),
                ...events.filter((e: any) => e.type === 'EXAM_PROTOCOL').map((e: any) => ({
                    docType: 'EXAM_PROTOCOL',
                    version: 1,
                    status: 'ACTIVE',
                    id: e.id // Link para download/visualização
                }))
            ]
        }

        // Registrar o acesso ao dossiê na trilha de auditoria
        await AuditService.logAction({
            authorId,
            category: 'AUDIT',
            action: 'GENERATE_COMPLIANCE_DOSSIER',
            entityType: 'Employee',
            entityId: employeeId,
            metadata: { dossierSummary: dossier.metadata }
        })

        return dossier
    }
}
