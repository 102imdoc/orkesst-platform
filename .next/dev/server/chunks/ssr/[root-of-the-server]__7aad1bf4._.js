module.exports = [
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[project]/src/app/layout.tsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/src/app/layout.tsx [app-rsc] (ecmascript)"));
}),
"[project]/src/lib/prisma.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__,
    "mockStore",
    ()=>mockStore
]);
// [Forensic Patch IA-7/K] 
// O Prisma nativo está falhando devido a binários ausentes (EPERM/Darwin-arm64).
// Implementando Mock de Alta Fidelidade para o domínio SST para permitir simulações.
const globalForPrisma = /*TURBOPACK member replacement*/ __turbopack_context__.g;
const initialMockStore = {
    empresacliente: [
        {
            id: 'company-1',
            name: 'Apta Solutions',
            externalCustomerId: 'asaas-123'
        }
    ],
    employee: [
        {
            id: 'maria-silva',
            name: 'Maria Silva',
            cpf: '123.456.789-00',
            birthDate: new Date('1990-05-15'),
            empresaCliente: {
                id: 'company-1',
                name: 'Apta Solutions'
            }
        }
    ],
    unidade: [
        {
            id: 'unidade-id',
            name: 'Unidade Principal'
        }
    ],
    postotrabalho: [
        {
            id: 'posto-id',
            name: 'Posto de Teste',
            riscos: [
                {
                    id: 're-1',
                    severity: 4,
                    probability: 4,
                    risk: {
                        id: 'r1',
                        agent: 'RUÍDO ACIMA DO LIMITE',
                        type: 'FISICO'
                    }
                }
            ]
        },
        {
            id: 'posto-admin',
            name: 'Escritório Administrativo',
            riscos: []
        }
    ],
    cargo: [
        {
            id: 'c1',
            name: 'Analista',
            riscos: []
        },
        {
            id: 'cargo-admin',
            name: 'Auxiliar Administrativo',
            riscos: []
        }
    ],
    riskinventory: [
        {
            id: 'r1',
            agent: 'RUÍDO ACIMA DO LIMITE',
            type: 'FISICO'
        }
    ],
    riskexposure: [],
    ghe: [
        {
            id: 'ghe-id',
            name: 'GHE Operacional',
            compositions: [
                {
                    posto: {
                        id: 'posto-id',
                        name: 'Posto de Teste',
                        riscos: [
                            {
                                risk: {
                                    agent: 'RUÍDO ACIMA DO LIMITE',
                                    type: 'FISICO'
                                },
                                severity: 4,
                                probability: 4
                            }
                        ]
                    },
                    cargo: {
                        id: 'c1',
                        name: 'Analista',
                        riscos: []
                    }
                }
            ],
            epiRequirements: []
        },
        {
            id: 'ghe-admin',
            name: 'GHE Administrativo',
            compositions: [
                {
                    posto: {
                        id: 'posto-admin',
                        name: 'Escritório Administrativo',
                        riscos: []
                    },
                    cargo: {
                        id: 'cargo-admin',
                        name: 'Auxiliar Administrativo',
                        riscos: []
                    }
                }
            ],
            epiRequirements: []
        }
    ],
    employmenthistory: [
        {
            id: 'h1',
            employeeId: 'maria-silva',
            unidadeId: 'unidade-id',
            postoId: 'posto-id',
            cargoId: 'c1',
            gheId: 'ghe-id',
            endDate: null,
            startDate: new Date(),
            ghe: {
                id: 'ghe-id',
                name: 'GHE Operacional',
                compositions: [
                    {
                        posto: {
                            id: 'posto-id',
                            name: 'Posto de Teste',
                            riscos: [
                                {
                                    risk: {
                                        agent: 'RUÍDO ACIMA DO LIMITE',
                                        type: 'FISICO'
                                    },
                                    severity: 4,
                                    probability: 4
                                }
                            ]
                        },
                        cargo: {
                            id: 'c1',
                            name: 'Analista',
                            riscos: []
                        }
                    }
                ],
                epiRequirements: []
            }
        }
    ],
    operationalevent: [
        {
            id: 'evt-1',
            type: 'ASO',
            employeeId: 'maria-silva',
            empresaClienteId: 'company-1',
            eventDate: new Date(),
            status: 'COMPLETED',
            metadata: {
                result: 'APTO',
                asoType: 'PERIODICO'
            }
        },
        {
            id: 'evt-epi-pending',
            type: 'EPI_DELIVERY',
            employeeId: 'maria-silva',
            empresaClienteId: 'company-1',
            eventDate: new Date(),
            status: 'PENDING',
            metadata: {
                epiName: 'Protetor Auricular tipo Plug',
                ca: '12345',
                quantity: 1,
                reason: 'Renovação Mensal',
                gheName: 'Produção – Ruído',
                riskName: 'Ruído contínuo (85 dB)',
                validUntil: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString()
            }
        }
    ],
    occupationinjury: [
        {
            id: 'injury-1',
            employeeId: 'maria-silva',
            occurrenceDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
            type: 'TYPICAL',
            severity: 'MODERADA',
            agent: 'Prensa Hidráulica',
            bodyPart: 'Mão Direita',
            description: 'Trabalhadora sofreu esmagamento leve durante operação de rotina.',
            authorId: 'SYSTEM_SIMULATOR',
            catNumber: '202688442211',
            employee: {
                id: 'maria-silva',
                name: 'Maria Silva'
            }
        }
    ],
    iainsight: [],
    epidelivery: [
        {
            id: 'epi-del-1',
            employeeId: 'maria-silva',
            epiCatalog: {
                name: 'Protetor Auricular',
                ca: '12345'
            },
            deliveryDate: new Date(),
            expiryDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000)
        }
    ],
    document: [
        {
            id: 'doc-1',
            type: 'PGR',
            status: 'ACTIVE',
            targetId: 'unidade-id',
            currentVersion: {
                version: 1
            }
        }
    ],
    auditlog: [],
    contrato: [
        {
            id: 'ctr_mock_1',
            empresaClienteId: 'company-1',
            status: 'ACTIVE',
            name: 'Contrato Principal - Apta Intelligence',
            currentVersionId: 'v1'
        }
    ],
    user: [
        {
            id: 'mock-user-id',
            email: 'maria.silva@client.com',
            employeeId: 'maria-silva'
        },
        {
            id: 'worker-1',
            email: 'worker@apta.com',
            employeeId: 'maria-silva'
        }
    ],
    tenant: [
        {
            id: 'tenant-1',
            name: 'Apta Solutions',
            logoUrl: null,
            primaryColor: '#6366f1',
            secondaryColor: '#10b981'
        },
        {
            id: 'tenant-2',
            name: 'SST Master Pro',
            logoUrl: 'https://api.dicebear.com/7.x/identicon/svg?seed=sstmaster',
            primaryColor: '#e11d48',
            secondaryColor: '#fbbf24'
        }
    ],
    tenantmembership: [
        {
            id: 'tm-1',
            userId: 'mock-user-id',
            tenantId: 'tenant-1',
            role: 'CLIENT_RH',
            scopes: [
                {
                    level: 'COMPANY',
                    empresaClienteId: 'company-1'
                }
            ]
        },
        {
            id: 'tm-2',
            userId: 'mock-user-id',
            tenantId: 'tenant-2',
            role: 'TENANT_OWNER',
            scopes: [
                {
                    level: 'TENANT',
                    tenantId: 'tenant-2'
                }
            ]
        },
        {
            id: 'tm-worker',
            userId: 'worker-1',
            tenantId: 'tenant-1',
            role: 'EMPLOYEE_SELF',
            scopes: [
                {
                    level: 'COMPANY',
                    empresaClienteId: 'company-1'
                }
            ]
        }
    ],
    examexecution: []
};
// Singleton pattern for the mock store in development
if (!globalForPrisma.mockStore) {
    console.log('[PRISMA_MOCK] Initializing global mockStore...');
    globalForPrisma.mockStore = initialMockStore;
}
const mockStore = globalForPrisma.mockStore;
const createMockMethod = (modelName)=>{
    const model = modelName.toLowerCase();
    // Helper to always get the freshest store from global
    const getStore = ()=>globalForPrisma.mockStore[model] || [];
    return {
        findFirst: async (args)=>{
            const store = getStore();
            if (!args?.where) return store[0];
            const match = (item, condition)=>{
                return Object.entries(condition).every(([key, value])=>{
                    if (key === 'OR' && Array.isArray(value)) return value.some((sub)=>match(item, sub));
                    if (key === 'AND' && Array.isArray(value)) return value.every((sub)=>match(item, sub));
                    if (typeof value === 'object' && value !== null) {
                        if ('in' in value) return value.in.includes(item[key]);
                        return true;
                    }
                    return item[key] === value;
                });
            };
            return store.find((item)=>match(item, args.where)) || null;
        },
        findUnique: async (args)=>{
            const store = getStore();
            let item = null;
            if (args?.where?.id) {
                item = store.find((x)=>x.id === args.where.id);
            } else if (args?.where?.userId_tenantId) {
                const { userId, tenantId } = args.where.userId_tenantId;
                item = store.find((x)=>x.userId === userId && x.tenantId === tenantId);
            } else if (args?.where?.userId) {
                item = store.find((x)=>x.id === args.where.userId || x.userId === args.where.userId);
            } else if (args?.where?.employeeId && args?.where?.examCode) {
                // Support for exam duplicity check
                item = store.find((x)=>x.employeeId === args.where.employeeId && x.examCode === args.where.examCode && [
                        'PENDING',
                        'CONDUCTED',
                        'COMPLETED'
                    ].includes(x.status));
            }
            if (!item) {
                console.error(`[PRISMA_MOCK] findUnique(${model}) NOT FOUND for query:`, JSON.stringify(args.where));
                return null;
            }
            return item;
        },
        findMany: async (args)=>{
            let results = [
                ...getStore()
            ];
            if (args?.where) {
                const match = (item, condition)=>{
                    return Object.entries(condition).every(([key, value])=>{
                        if (key === 'OR' && Array.isArray(value)) {
                            return value.some((subCond)=>match(item, subCond));
                        }
                        if (key === 'AND' && Array.isArray(value)) {
                            return value.every((subCond)=>match(item, subCond));
                        }
                        if (typeof value === 'object' && value !== null) {
                            if ('in' in value) return value.in.includes(item[key]);
                            if ('contains' in value) {
                                const search = value.contains.toLowerCase();
                                return String(item[key] || '').toLowerCase().includes(search);
                            }
                            return true;
                        }
                        return item[key] === value;
                    });
                };
                results = results.filter((item)=>match(item, args.where));
            }
            if (args?.orderBy) {
                if (args.orderBy.createdAt === 'desc') {
                    results.sort((a, b)=>new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime());
                }
            }
            return results;
        },
        create: async (args)=>{
            const now = new Date();
            const newItem = {
                id: `mock-${Date.now()}-${Math.floor(Math.random() * 10000)}`,
                createdAt: now,
                updatedAt: now,
                ...args.data
            };
            if (!globalForPrisma.mockStore[model]) globalForPrisma.mockStore[model] = [];
            globalForPrisma.mockStore[model].push(newItem);
            return newItem;
        },
        update: async (args)=>{
            const store = getStore();
            const index = store.findIndex((x)=>x.id === args.where.id);
            if (index === -1) return null;
            const updatedItem = {
                ...store[index],
                ...args.data,
                updatedAt: new Date()
            };
            globalForPrisma.mockStore[model][index] = updatedItem;
            return updatedItem;
        },
        updateMany: async (args)=>{
            const store = getStore();
            if (!args?.where) {
                const updated = store.map((item)=>({
                        ...item,
                        ...args.data,
                        updatedAt: new Date()
                    }));
                globalForPrisma.mockStore[model] = updated;
                return {
                    count: updated.length
                };
            }
            const match = (item, condition)=>{
                return Object.entries(condition).every(([key, value])=>{
                    if (key === 'OR' && Array.isArray(value)) return value.some((sub)=>match(item, sub));
                    if (key === 'AND' && Array.isArray(value)) return value.every((sub)=>match(item, sub));
                    return item[key] === value;
                });
            };
            let count = 0;
            const updatedStore = store.map((item)=>{
                if (match(item, args.where)) {
                    count++;
                    return {
                        ...item,
                        ...args.data,
                        updatedAt: new Date()
                    };
                }
                return item;
            });
            globalForPrisma.mockStore[model] = updatedStore;
            return {
                count
            };
        },
        delete: async ()=>({
                success: true
            }),
        deleteMany: async (args)=>{
            const store = getStore();
            if (!args?.where) {
                globalForPrisma.mockStore[model] = [];
                return {
                    count: store.length
                };
            }
            const match = (item, condition)=>{
                return Object.entries(condition).every(([key, value])=>{
                    if (key === 'OR' && Array.isArray(value)) return value.some((sub)=>match(item, sub));
                    if (key === 'AND' && Array.isArray(value)) return value.every((sub)=>match(item, sub));
                    return item[key] === value;
                });
            };
            const beforeCount = store.length;
            globalForPrisma.mockStore[model] = store.filter((item)=>!match(item, args.where));
            return {
                count: beforeCount - globalForPrisma.mockStore[model].length
            };
        },
        upsert: async (args)=>{
            const existing = await createMockMethod(modelName).findUnique({
                where: args.where
            });
            if (existing) {
                return {
                    ...existing,
                    ...args.update,
                    updatedAt: new Date()
                };
            }
            return createMockMethod(modelName).create({
                data: args.create
            });
        },
        count: async ()=>getStore().length,
        _getStore: ()=>getStore()
    };
};
const prismaProxy = new Proxy({}, {
    get: (target, prop)=>{
        if (prop === '$connect' || prop === '$disconnect') return async ()=>{};
        return createMockMethod(prop);
    }
});
const __TURBOPACK__default__export__ = prismaProxy;
}),
"[project]/src/domains/audit/audit.service.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AuditService",
    ()=>AuditService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/prisma.ts [app-rsc] (ecmascript)");
;
const AuditService = {
    /**
     * Registra uma ação na trilha de auditoria imutável.
     */ logAction: async (input)=>{
        return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].auditLog.create({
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
        return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].auditLog.findMany({
            take: limit,
            orderBy: {
                createdAt: 'desc'
            }
        });
    },
    /**
     * Constrói o Dossiê de um Evento para defesa jurídica.
     */ buildEventDossier: async (eventId)=>{
        const event = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].consumptionEvent.findUnique({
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
        const logs = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].auditLog.findMany({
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
        const employee = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].employee.findUnique({
            where: {
                id: employeeId
            },
            include: {
                empresaCliente: true
            }
        });
        if (!employee) throw new Error('Trabalhador não encontrado.');
        // 2. Histórico Ocupacional (Linha do Tempo)
        const history = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].employmentHistory.findMany({
            where: {
                employeeId
            },
            orderBy: {
                startDate: 'asc'
            }
        });
        // Robust fetch for GHE relations (Mock workaround)
        for (const h of history){
            if (h.gheId && !h.ghe) {
                h.ghe = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].ghe.findUnique({
                    where: {
                        id: h.gheId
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
                        },
                        epiRequirements: {
                            include: {
                                epiCatalog: true
                            }
                        }
                    }
                });
            }
        }
        // 3. Eventos Operacionais (ASO, Treinamentos)
        const events = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].operationalEvent.findMany({
            where: {
                employeeId
            },
            orderBy: {
                eventDate: 'desc'
            }
        });
        // 4. Entregas de EPI
        const epiDeliveries = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].epiDelivery.findMany({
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
        const injuries = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].occupationInjury.findMany({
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
        const documents = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].document.findMany({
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
"[project]/src/app/admin/compliance/ComplianceHubClient.tsx [app-rsc] (client reference proxy) <module evaluation>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ComplianceHubClient",
    ()=>ComplianceHubClient
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const ComplianceHubClient = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call ComplianceHubClient() from the server but ComplianceHubClient is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/app/admin/compliance/ComplianceHubClient.tsx <module evaluation>", "ComplianceHubClient");
}),
"[project]/src/app/admin/compliance/ComplianceHubClient.tsx [app-rsc] (client reference proxy)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ComplianceHubClient",
    ()=>ComplianceHubClient
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const ComplianceHubClient = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call ComplianceHubClient() from the server but ComplianceHubClient is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/app/admin/compliance/ComplianceHubClient.tsx", "ComplianceHubClient");
}),
"[project]/src/app/admin/compliance/ComplianceHubClient.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$admin$2f$compliance$2f$ComplianceHubClient$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__$3c$module__evaluation$3e$__ = __turbopack_context__.i("[project]/src/app/admin/compliance/ComplianceHubClient.tsx [app-rsc] (client reference proxy) <module evaluation>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$admin$2f$compliance$2f$ComplianceHubClient$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/src/app/admin/compliance/ComplianceHubClient.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$admin$2f$compliance$2f$ComplianceHubClient$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),
"[project]/src/app/admin/compliance/page.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ComplianceHubPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$audit$2f$audit$2e$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/domains/audit/audit.service.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$admin$2f$compliance$2f$ComplianceHubClient$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/admin/compliance/ComplianceHubClient.tsx [app-rsc] (ecmascript)");
;
;
;
async function ComplianceHubPage({ searchParams }) {
    const { employeeId } = await searchParams;
    // 1. Fetch Global Logs (Always visible) - Server side
    const logs = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$audit$2f$audit$2e$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["AuditService"].getGlobalLogs(20);
    // 2. Fetch Dossier if employeeId is provided
    let dossier = null;
    let error = null;
    if (employeeId) {
        try {
            // Mock Author for now - Server side
            dossier = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$audit$2f$audit$2e$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["AuditService"].buildSSTComplianceDossier(employeeId, 'admin-user');
        } catch (e) {
            error = e.message || 'Erro ao gerar dossiê';
        }
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$admin$2f$compliance$2f$ComplianceHubClient$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ComplianceHubClient"], {
        employeeId: employeeId,
        logs: logs,
        dossier: dossier,
        error: error
    }, void 0, false, {
        fileName: "[project]/src/app/admin/compliance/page.tsx",
        lineNumber: 26,
        columnNumber: 9
    }, this);
}
}),
"[project]/src/app/admin/compliance/page.tsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/src/app/admin/compliance/page.tsx [app-rsc] (ecmascript)"));
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__7aad1bf4._.js.map