module.exports = [
"[project]/src/domains/audit/audit.service.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AuditService",
    ()=>AuditService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/prisma.ts [app-route] (ecmascript)");
;
const AuditService = {
    /**
     * Registra uma ação na trilha de auditoria imutável.
     */ logAction: async (input)=>{
        return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].auditLog.create({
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
            }
        });
    },
    logFinancial: async (input)=>{
        return AuditService.logAction({
            ...input,
            category: 'FINANCIAL'
        });
    },
    logOperational: async (input)=>{
        return AuditService.logAction({
            ...input,
            category: 'OPERATIONAL'
        });
    },
    logTechnical: async (input)=>{
        return AuditService.logAction({
            ...input,
            category: 'TECHNICAL'
        });
    },
    /**
     * Recupera os últimos logs do sistema para a Timeline Global.
     */ getGlobalLogs: async (limit = 50)=>{
        return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].auditLog.findMany({
            take: limit,
            orderBy: {
                createdAt: 'desc'
            }
        });
    },
    /**
     * Constrói o Dossiê de um Evento para defesa jurídica.
     */ buildEventDossier: async (eventId)=>{
        const event = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].consumptionEvent.findUnique({
            where: {
                id: eventId
            },
            include: {
                contratoVersion: {
                    include: {
                        contrato: true
                    }
                },
                invoiceItem: {
                    include: {
                        invoice: true
                    }
                }
            }
        });
        if (!event) throw new Error('Evento não encontrado.');
        // Busca logs relacionados
        const logs = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].auditLog.findMany({
            where: {
                entityId: eventId
            },
            orderBy: {
                createdAt: 'asc'
            }
        });
        return {
            event,
            logs,
            reconstructionBasis: {
                contractVersionId: event.contratoVersionId,
                timestamp: event.operationalOccurredAt,
                statusAtBirth: event.status
            }
        };
    },
    /**
     * Constrói o "Dossiê de Conformidade SST" para fiscalização (MTE/eSocial).
     * Reconstitui a cadeia causal para um trabalhador em um dado período.
     */ buildSSTComplianceDossier: async (employeeId, authorId)=>{
        // 1. Dados Base do Trabalhador
        const employee = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].employee.findUnique({
            where: {
                id: employeeId
            },
            include: {
                empresaCliente: true
            }
        });
        if (!employee) throw new Error('Trabalhador não encontrado.');
        // 2. Histórico Ocupacional (Linha do Tempo)
        const history = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].employmentHistory.findMany({
            where: {
                employeeId
            },
            include: {
                ghe: {
                    include: {
                        compositions: {
                            include: {
                                posto: {
                                    include: {
                                        riscos: {
                                            include: {
                                                risk: true
                                            }
                                        }
                                    }
                                },
                                cargo: {
                                    include: {
                                        riscos: {
                                            include: {
                                                risk: true
                                            }
                                        }
                                    }
                                }
                            }
                        },
                        epiRequirements: {
                            include: {
                                epiCatalog: true
                            }
                        }
                    }
                }
            },
            orderBy: {
                startDate: 'asc'
            }
        });
        // 3. Eventos Operacionais (ASO, Treinamentos)
        const events = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].operationalEvent.findMany({
            where: {
                employeeId
            },
            orderBy: {
                eventDate: 'desc'
            }
        });
        // 4. Entregas de EPI
        const epiDeliveries = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].epiDelivery.findMany({
            where: {
                employeeId
            },
            include: {
                epiCatalog: true
            },
            orderBy: {
                deliveryDate: 'desc'
            }
        });
        // 5. Acidentes de Trabalho (CAT)
        const injuries = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].occupationInjury.findMany({
            where: {
                employeeId
            },
            orderBy: {
                occurrenceDate: 'desc'
            }
        });
        // 6. Documentos Relacionados (PGR/PCMSO da Unidade)
        const unitIds = [
            ...new Set(history.map((h)=>h.unidadeId))
        ];
        const documents = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].document.findMany({
            where: {
                OR: [
                    {
                        targetId: {
                            in: unitIds
                        }
                    },
                    {
                        targetId: employeeId
                    } // Documentos do Trabalhador (PPP/Ficha EPI)
                ],
                status: 'ACTIVE'
            },
            include: {
                currentVersion: true
            }
        });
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
                activeGheId: history.find((h)=>h.endDate === null)?.gheId || null
            },
            timeline: history.map((h)=>({
                    period: `${h.startDate.toISOString().split('T')[0]} - ${h.endDate?.toISOString().split('T')[0] || 'ATUAL'}`,
                    ghe: h.ghe?.name,
                    risks: h.ghe?.compositions.flatMap((c)=>[
                            ...c.posto?.riscos || [],
                            ...c.cargo?.riscos || []
                        ]).map((r)=>({
                            agent: r.risk.agent,
                            type: r.risk.type,
                            severity: r.severity,
                            probability: r.probability
                        })),
                    epiRequirements: h.ghe?.epiRequirements.map((e)=>e.epiCatalog.name)
                })),
            evidence: {
                asos: events.filter((e)=>e.type === 'ASO').map((e)=>({
                        id: e.id,
                        type: e.metadata?.asoType,
                        date: e.eventDate,
                        result: e.metadata?.result
                    })),
                exams: events.filter((e)=>e.type === 'EXAM').map((e)=>({
                        id: e.id,
                        code: e.metadata?.examCode,
                        date: e.eventDate,
                        result: e.metadata?.result
                    })),
                epis: epiDeliveries.map((d)=>({
                        id: d.id,
                        epi: d.epiCatalog.name,
                        ca: d.epiCatalog.ca,
                        deliveryDate: d.deliveryDate,
                        expiryDate: d.expiryDate
                    })),
                accidents: injuries.map((i)=>({
                        id: i.id,
                        date: i.occurrenceDate,
                        type: i.type,
                        agent: i.agent,
                        bodyPart: i.bodyPart,
                        catNumber: i.catNumber
                    }))
            },
            legalAssets: [
                ...documents.map((d)=>({
                        docType: d.type,
                        version: d.currentVersion?.version,
                        status: d.status
                    })),
                ...events.filter((e)=>e.type === 'EXAM_PROTOCOL').map((e)=>({
                        docType: 'EXAM_PROTOCOL',
                        version: 1,
                        status: 'ACTIVE',
                        id: e.id // Link para download/visualização
                    }))
            ]
        };
        // Registrar o acesso ao dossiê na trilha de auditoria
        await AuditService.logAction({
            authorId,
            category: 'AUDIT',
            action: 'GENERATE_COMPLIANCE_DOSSIER',
            entityType: 'Employee',
            entityId: employeeId,
            metadata: {
                dossierSummary: dossier.metadata
            }
        });
        return dossier;
    }
};
}),
"[project]/src/domains/operational/pcmso.service.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "PcmsoService",
    ()=>PcmsoService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/prisma.ts [app-route] (ecmascript)");
;
const PcmsoService = {
    /**
     * Identifica os exames obrigatórios para um colaborador.
     */ async getRequiredExamsByGhe (gheId) {
        // No mundo real, isso buscaria na matriz PCMSO vinculada ao GHE.
        // Aqui, extrapolamos as exigências com base nos riscos mapeados no GHE.
        const ghe = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].gHE.findUnique({
            where: {
                id: gheId
            },
            include: {
                compositions: {
                    include: {
                        posto: {
                            include: {
                                riscos: {
                                    include: {
                                        risk: true
                                    }
                                }
                            }
                        },
                        cargo: {
                            include: {
                                riscos: {
                                    include: {
                                        risk: true
                                    }
                                }
                            }
                        }
                    }
                }
            }
        });
        if (!ghe) throw new Error('GHE não encontrado.');
        const exams = [
            {
                name: 'Avaliação Clínica (Anamnese)',
                type: 'CLINICAL',
                code: 'EXAM-CLIN-01',
                base: 'NR-07'
            }
        ];
        // Regras de negócio para inclusão de exames complementares baseadas nos riscos do GHE
        const compositions = ghe.compositions || [];
        const allRisks = compositions.flatMap((c)=>[
                ...c.posto?.riscos || [],
                ...c.cargo?.riscos || []
            ]);
        allRisks.forEach((mapping)=>{
            const agent = mapping.risk.agent.toUpperCase();
            if (agent.includes('RUÍDO')) {
                exams.push({
                    name: 'Audiometria Tonal Ocupacional',
                    type: 'COMPLEMENTARY',
                    code: 'EXAM-AUDI-01',
                    base: 'QUADRO II - NR-07'
                });
            }
            if (mapping.risk.type === 'QUIMICO') {
                exams.push({
                    name: 'Espirometria',
                    type: 'COMPLEMENTARY',
                    code: 'EXAM-ESPI-01',
                    base: 'PROTOCOLOS DE EXPOSIÇÃO QUÍMICA'
                });
            }
            if (mapping.risk.type === 'BIOLOGICO') {
                exams.push({
                    name: 'Hemograma Completo',
                    type: 'COMPLEMENTARY',
                    code: 'EXAM-HEMO-01',
                    base: 'NR-32'
                });
            }
        });
        return exams;
    },
    /**
     * Calcula a periodicidade de um exame para um colaborador específico.
     */ async calculatePeriodicity (employeeId, examCode) {
        const employee = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].employee.findUnique({
            where: {
                id: employeeId
            },
            include: {
                history: {
                    include: {
                        ghe: {
                            include: {
                                compositions: {
                                    include: {
                                        posto: {
                                            include: {
                                                riscos: true
                                            }
                                        },
                                        cargo: {
                                            include: {
                                                riscos: true
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        });
        if (!employee) throw new Error('Colaborador não encontrado.');
        // 1. Se houver exposição a riscos físicos, químicos ou biológicos com severidade alta, o PCMSO geralmente exige periodicidade anual.
        const currentGhe = employee.history[0]?.ghe;
        const hasHighRisk = currentGhe?.compositions.some((c)=>[
                ...c.posto?.riscos || [],
                ...c.cargo?.riscos || []
            ].some((r)=>r.severity >= 4));
        if (hasHighRisk) return 12 // meses
        ;
        // 2. Regras de idade (NR-07)
        const age = this.calculateAge(employee.birthDate || new Date('1990-01-01'));
        if (age < 18 || age > 45) return 12 // meses
        ;
        return 24 // meses
        ;
    },
    /**
     * Helper para cálculo de idade
     */ calculateAge (birthday) {
        const ageDifMs = Date.now() - birthday.getTime();
        const ageDate = new Date(ageDifMs);
        return Math.abs(ageDate.getUTCFullYear() - 1970);
    }
};
}),
"[project]/src/domains/operational/exam-execution.service.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ExamExecutionService",
    ()=>ExamExecutionService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/prisma.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$audit$2f$audit$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/domains/audit/audit.service.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$operational$2f$pcmso$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/domains/operational/pcmso.service.ts [app-route] (ecmascript)");
;
;
;
const ExamExecutionService = {
    /**
     * Formal request for a complementary exam.
     * Validates structural context and PCMSO legitimacy.
     */ async requestExam (input) {
        // 1. Structural Validation
        const employee = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].employee.findUnique({
            where: {
                id: input.employeeId
            },
            include: {
                history: {
                    where: {
                        endDate: null
                    },
                    take: 1
                }
            }
        });
        if (!employee) throw new Error('Trabalhador não encontrado.');
        // Robust fetch for mock environment (where include might fail)
        let currentHistory = employee.history?.[0];
        if (!currentHistory) {
            const history = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].employmentHistory.findMany({
                where: {
                    employeeId: input.employeeId,
                    endDate: null
                },
                take: 1
            });
            currentHistory = history[0];
        }
        const currentGheId = currentHistory?.gheId;
        if (!currentGheId) throw new Error('Trabalhador sem alocação ativa (GHE).');
        // 2. Legitimacy Validation (PCMSO)
        const requiredExams = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$operational$2f$pcmso$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["PcmsoService"].getRequiredExamsByGhe(currentGheId);
        const examTemplate = requiredExams.find((e)=>e.code === input.examCode);
        if (!examTemplate && input.origin !== 'AD_HOC') {
            throw new Error(`Exame ${input.examCode} não previsto no PCMSO para este GHE.`);
        }
        // 3. Duplicity Check (Safety Gate)
        const existing = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].examExecution.findUnique({
            where: {
                employeeId: input.employeeId,
                examCode: input.examCode,
                status: {
                    in: [
                        'PENDING',
                        'CONDUCTED',
                        'COMPLETED'
                    ]
                }
            }
        });
        if (existing) {
            // If already completed recently, check validity (simplified for mock)
            if (existing.status === 'COMPLETED' && existing.validUntil && new Date(existing.validUntil) > new Date()) {
                throw new Error(`Exame ${input.examCode} já realizado e ainda vigente.`);
            }
            if (existing.status !== 'COMPLETED') {
                throw new Error(`Já existe uma solicitação ativa para o exame ${input.examCode}.`);
            }
        }
        // 4. Persistence
        const exam = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].examExecution.create({
            data: {
                employeeId: input.employeeId,
                asoId: input.asoId,
                examCode: input.examCode,
                examName: examTemplate?.name || 'Exame Complementar',
                origin: input.origin || 'PCMSO',
                status: 'PENDING',
                authorId: input.authorId,
                requestedAt: new Date()
            }
        });
        // 5. Audit
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$audit$2f$audit$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["AuditService"].logAction({
            authorId: input.authorId,
            category: 'OPERATIONAL',
            action: 'EXAM_REQUESTED',
            entityType: 'ExamExecution',
            entityId: exam.id,
            nextState: exam
        });
        return exam;
    },
    /**
     * Finalizes an exam with clinical results.
     * Triggers side effects: eSocial S-2220, Billing, Audit.
     */ async completeExam (input) {
        const exam = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].examExecution.findUnique({
            where: {
                id: input.examExecutionId
            }
        });
        if (!exam) throw new Error('Solicitação de exame não encontrada.');
        if (exam.status === 'COMPLETED') throw new Error('Exame já está finalizado.');
        // 1. Calculate Validity based on PCMSO rules
        const validityMonths = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$operational$2f$pcmso$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["PcmsoService"].calculatePeriodicity(exam.employeeId, exam.examCode);
        const validUntil = new Date(input.conductedAt);
        validUntil.setMonth(validUntil.getMonth() + validityMonths);
        // 2. Update Status
        const updatedExam = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].examExecution.update({
            where: {
                id: input.examExecutionId
            },
            data: {
                status: 'COMPLETED',
                result: input.result,
                conductedAt: new Date(input.conductedAt),
                completedAt: new Date(),
                attachments: input.attachments || [],
                validUntil
            }
        });
        // 3. Trigger Consumption (Billing)
        // Find suitable service in catalog
        const service = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].servicoCatalogo.findFirst({
            where: {
                internalCode: exam.examCode
            }
        });
        if (service) {
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].eventConsumption.create({
                data: {
                    operationalEventId: exam.id,
                    servicoCatalogoId: service.id,
                    quantity: 1,
                    unitPrice: service.basePrice,
                    totalPrice: service.basePrice
                }
            });
        }
        // 4. Audit
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$audit$2f$audit$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["AuditService"].logAction({
            authorId: input.authorId,
            category: 'OPERATIONAL',
            action: 'EXAM_COMPLETED',
            entityType: 'ExamExecution',
            entityId: exam.id,
            nextState: updatedExam,
            metadata: {
                result: input.result,
                validUntil
            }
        });
        return updatedExam;
    }
};
}),
];

//# sourceMappingURL=src_domains_5d0f68c4._.js.map