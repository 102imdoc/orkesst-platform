module.exports = [
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[project]/src/lib/prisma.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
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
        }
    ],
    cargo: [
        {
            id: 'c1',
            name: 'Analista',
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
            eventDate: new Date(),
            status: 'COMPLETED',
            metadata: {
                result: 'APTO',
                asoType: 'PERIODICO'
            }
        }
    ],
    occupationinjury: [],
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
    ]
};
// Singleton pattern for the mock store in development
if ("TURBOPACK compile-time truthy", 1) {
    console.log('[PRISMA_MOCK] Re-initializing global mockStore with initialMockStore...');
    globalForPrisma.mockStore = initialMockStore;
} else //TURBOPACK unreachable
;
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
        update: async (args)=>({
                ...getStore()[0],
                ...args.data,
                updatedAt: new Date()
            }),
        delete: async ()=>({
                success: true
            }),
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
        // 5. Documentos Relacionados (PGR/PCMSO da Unidade)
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
                        epi: d.epiCatalog.name,
                        ca: d.epiCatalog.ca,
                        deliveryDate: d.deliveryDate,
                        expiryDate: d.expiryDate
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
"[project]/src/domains/billing/alert.service.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AlertService",
    ()=>AlertService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/prisma.ts [app-route] (ecmascript)");
;
const AlertService = {
    create: async (input)=>{
        return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].alert.create({
            data: {
                empresaClienteId: input.empresaClienteId,
                title: input.title,
                message: input.message,
                severity: input.severity,
                suggestedAction: input.suggestedAction,
                metadata: input.metadata,
                isRead: false
            }
        });
    },
    resolve: async (alertId, resolutionReason)=>{
        return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].alert.update({
            where: {
                id: alertId
            },
            data: {
                isRead: true,
                readAt: new Date(),
                metadata: {
                    resolutionReason,
                    resolvedAt: new Date()
                }
            }
        });
    }
};
}),
"[project]/src/domains/operational/execution.service.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ExecutionService",
    ()=>ExecutionService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/prisma.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$audit$2f$audit$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/domains/audit/audit.service.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$billing$2f$alert$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/domains/billing/alert.service.ts [app-route] (ecmascript)");
;
;
;
const ExecutionService = {
    /**
     * Executa um ASO (Atestado de Saúde Ocupacional).
     * Pipeline: Validação -> Derivação -> Evento -> Consumo -> Sentinela.
     */ async executeASO (data) {
        // 1. Validação Estrutural
        const employee = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].employee.findUnique({
            where: {
                id: data.employeeId
            },
            include: {
                history: {
                    where: {
                        endDate: null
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
                                }
                            }
                        }
                    },
                    take: 1
                }
            }
        });
        if (!employee) throw new Error('Trabalhador não encontrado.');
        const currentHistory = employee.history[0];
        if (!currentHistory?.gheId) throw new Error('Trabalhador sem GHE ativo na estrutura.');
        // 2. Avaliação de Impacto Técnico / Derivação
        const risks = currentHistory.ghe.compositions.flatMap((c)=>[
                ...c.posto?.riscos.map((re)=>re.risk) || [],
                ...c.cargo?.riscos.map((re)=>re.risk) || []
            ]);
        const derivedExams = this.deriveExamsFromRisks(risks);
        // 3. Registro do Evento Operacional
        const event = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].operationalEvent.create({
            data: {
                type: 'ASO',
                employeeId: data.employeeId,
                unidadeId: currentHistory.unidadeId,
                gheId: currentHistory.gheId,
                eventDate: new Date(data.eventDate),
                authorId: data.authorId,
                status: 'COMPLETED',
                metadata: {
                    asoType: data.asoType,
                    derivedExams,
                    ...data.metadata
                }
            }
        });
        // 4. Autorização de Consumo
        const asoService = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].servicoCatalogo.findFirst({
            where: {
                internalCode: 'ASO_BASE'
            }
        });
        if (asoService) {
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].eventConsumption.create({
                data: {
                    operationalEventId: event.id,
                    servicoCatalogoId: asoService.id,
                    quantity: 1,
                    unitPrice: asoService.basePrice,
                    totalPrice: asoService.basePrice
                }
            });
        }
        // 5. Sentinela de Impacto
        await this.triggerSentinel({
            entityType: 'WORKER',
            entityId: data.employeeId,
            event: 'ASO_EXECUTED',
            details: {
                asoId: event.id,
                type: data.asoType
            }
        });
        // 6. Log de Auditoria
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$audit$2f$audit$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["AuditService"].logAction({
            authorId: data.authorId,
            category: 'OPERATIONAL',
            action: 'ASO_EXECUTED',
            entityType: 'Employee',
            entityId: data.employeeId,
            nextState: event
        });
        return event;
    },
    /**
     * Registra a entrega de um EPI.
     */ async deliverEPI (data) {
        const event = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].operationalEvent.create({
            data: {
                type: 'EPI_DELIVERY',
                employeeId: data.employeeId,
                eventDate: new Date(data.deliveryDate),
                authorId: data.authorId,
                status: 'COMPLETED',
                metadata: {
                    epiId: data.epiId,
                    signatureData: data.signatureData
                }
            }
        });
        await this.triggerSentinel({
            entityType: 'WORKER',
            entityId: data.employeeId,
            event: 'EPI_DELIVERED',
            details: {
                epiId: data.epiId
            }
        });
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$audit$2f$audit$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["AuditService"].logAction({
            authorId: data.authorId,
            category: 'OPERATIONAL',
            action: 'EPI_DELIVERED',
            entityType: 'Employee',
            entityId: data.employeeId,
            nextState: event
        });
        return event;
    },
    /**
     * Registra um treinamento.
     */ async registerTraining (data) {
        const event = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].operationalEvent.create({
            data: {
                type: 'TRAINING',
                employeeId: data.employeeId,
                eventDate: new Date(data.eventDate),
                authorId: data.authorId,
                status: 'COMPLETED',
                metadata: {
                    trainingType: data.trainingType,
                    ...data.metadata
                }
            }
        });
        await this.triggerSentinel({
            entityType: 'WORKER',
            entityId: data.employeeId,
            event: 'TRAINING_REGISTERED',
            details: {
                type: data.trainingType
            }
        });
        return event;
    },
    /**
     * Motor de Derivação de Exames baseados em Riscos (NR-07).
     */ deriveExamsFromRisks (risks) {
        const exams = [];
        const uniqueAgents = [
            ...new Set(risks.filter((r)=>r).map((r)=>r.agent?.toUpperCase()))
        ];
        if (uniqueAgents.some((a)=>a?.includes('RUÍDO'))) {
            exams.push({
                code: 'AUDIOMETRIA',
                name: 'Audiometria Ocupacional'
            });
        }
        if (uniqueAgents.some((a)=>a?.includes('POEIRA') || a?.includes('FUMOS'))) {
            exams.push({
                code: 'ESPIROMETRIA',
                name: 'Espirometria'
            });
        }
        return exams;
    },
    /**
     * Registra alterações técnicas que impactam conformidade.
     */ async registerTechnicalEvent (data) {
        const event = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].operationalEvent.create({
            data: {
                type: 'TECHNICAL_CHANGE',
                metadata: {
                    entityType: data.entityType,
                    description: data.description,
                    impactDetail: data.impactDetail
                },
                authorId: data.authorId,
                status: 'COMPLETED'
            }
        });
        await this.triggerSentinel({
            entityType: data.entityType,
            entityId: data.entityId,
            event: 'TECHNICAL_CHANGE',
            details: data.impactDetail
        });
        return event;
    },
    /**
     * Sentinela de Impacto.
     */ async triggerSentinel (data) {
        const docs = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].document.findMany({
            where: {
                targetId: data.entityId,
                status: 'ACTIVE'
            }
        });
        for (const doc of docs){
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$billing$2f$alert$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["AlertService"].create({
                empresaClienteId: 'SYSTEM',
                severity: 'MEDIUM',
                title: `Potencial Impacto: ${doc.type}`,
                message: `Um evento de ${data.event} pode ter alterado os dados base do documento atual.`,
                metadata: {
                    documentId: doc.id,
                    eventType: data.event,
                    entityId: data.entityId
                }
            });
        }
    },
    /**
     * Timeline do Trabalhador.
     */ async getEmployeeHistory (employeeId) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].operationalEvent.findMany({
            where: {
                employeeId
            },
            include: {
                consumptions: {
                    include: {
                        servicoCatalogo: true
                    }
                }
            },
            orderBy: {
                eventDate: 'desc'
            }
        });
    },
    /**
     * Registra um afastamento médico (Atestado / Nexo Causal).
     */ async registerMedicalAbsence (data) {
        const event = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].operationalEvent.create({
            data: {
                type: 'MEDICAL_ABSENCE',
                employeeId: data.employeeId,
                eventDate: new Date(data.startDate),
                authorId: data.authorId,
                status: 'COMPLETED',
                metadata: {
                    cid: data.cid,
                    endDate: data.endDate,
                    isOccupational: data.isOccupational,
                    ...data.metadata
                }
            }
        });
        // Se for Ocupacional, disparar alerta de ALTA CRITICIDADE
        if (data.isOccupational) {
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$billing$2f$alert$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["AlertService"].create({
                empresaClienteId: 'SYSTEM',
                severity: 'HIGH',
                title: '🆘 Afastamento Ocupacional Detectado',
                message: `O trabalhador registrou afastamento com nexo causal ocupacional. Acionando dossiê de defesa técnica.`,
                metadata: {
                    employeeId: data.employeeId,
                    eventId: event.id
                }
            });
        }
        return event;
    }
};
}),
"[project]/src/domains/operational/mapping.service.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MappingService",
    ()=>MappingService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/prisma.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$audit$2f$audit$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/domains/audit/audit.service.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$operational$2f$execution$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/domains/operational/execution.service.ts [app-route] (ecmascript)");
;
;
;
const MappingService = {
    /**
     * Cria um novo Grupo Homogêneo de Exposição (GHE).
     */ async createGHE (data) {
        const ghe = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].gHE.create({
            data: {
                unidadeId: data.unidadeId,
                name: data.name,
                description: data.description
            }
        });
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$audit$2f$audit$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["AuditService"].logAction({
            authorId: data.authorId,
            category: 'OPERATIONAL',
            action: 'CREATE_GHE',
            entityType: 'GHE',
            entityId: ghe.id,
            nextState: ghe
        });
        return ghe;
    },
    /**
     * Atualiza a composição de um GHE (Membros).
     */ async updateGHEComposition (data) {
        // 1. Limpar composições existentes (estratégia de rebuild simples)
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].gHEComposition.deleteMany({
            where: {
                gheId: data.gheId
            }
        });
        // 2. Criar novas composições
        const newComps = [];
        if (data.setorIds) {
            data.setorIds.forEach((id)=>newComps.push({
                    gheId: data.gheId,
                    sectorId: id
                }));
        }
        if (data.postoIds) {
            data.postoIds.forEach((id)=>newComps.push({
                    gheId: data.gheId,
                    postoId: id
                }));
        }
        if (data.cargoIds) {
            data.cargoIds.forEach((id)=>newComps.push({
                    gheId: data.gheId,
                    cargoId: id
                }));
        }
        if (newComps.length > 0) {
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].gHEComposition.createMany({
                data: newComps
            });
        }
        const ghe = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].gHE.findUnique({
            where: {
                id: data.gheId
            },
            include: {
                compositions: {
                    include: {
                        sector: true,
                        posto: true,
                        cargo: true
                    }
                }
            }
        });
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$audit$2f$audit$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["AuditService"].logAction({
            authorId: data.authorId,
            category: 'OPERATIONAL',
            action: 'UPDATE_GHE_COMPOSITION',
            entityType: 'GHE',
            entityId: ghe.id,
            nextState: ghe
        });
        return ghe;
    },
    /**
     * Aplica um serviço do catálogo a um alvo da estrutura.
     */ async applyService (data) {
        const mapping = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].servicoAplicado.create({
            data: {
                servicoCatalogoId: data.servicoCatalogoId,
                targetType: data.targetType,
                targetId: data.targetId,
                rules: data.rules
            }
        });
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$audit$2f$audit$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["AuditService"].logAction({
            authorId: data.authorId,
            category: 'OPERATIONAL',
            action: 'APPLY_SERVICE_TO_STRUCTURE',
            entityType: 'ServicoAplicado',
            entityId: mapping.id,
            nextState: mapping
        });
        return mapping;
    },
    /**
     * Associa um risco a um alvo com metadados de matriz de risco (NR-01).
     */ async associateRisk (data) {
        const exposure = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].riskExposure.create({
            data: {
                riskId: data.riskId,
                sectorId: data.targetType === 'SECTOR' ? data.targetId : null,
                postoId: data.targetType === 'POSTO' ? data.targetId : null,
                cargoId: data.targetType === 'CARGO' ? data.targetId : null,
                intensity: data.intensity,
                severity: data.severity,
                probability: data.probability,
                controlMeasures: data.controlMeasures
            }
        });
        // Notificar Sentinela sobre mudança técnica (Impacto Documental)
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$operational$2f$execution$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ExecutionService"].registerTechnicalEvent({
            entityType: 'RISK',
            entityId: data.targetId,
            description: `Novo risco associado ao ${data.targetType}: ${data.intensity || 'Agente Identificado'}`,
            authorId: data.authorId,
            impactDetail: {
                riskId: data.riskId,
                targetId: data.targetId
            }
        });
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$audit$2f$audit$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["AuditService"].logAction({
            authorId: data.authorId,
            category: 'OPERATIONAL',
            action: 'ASSOCIATE_RISK',
            entityType: 'RiskExposure',
            entityId: exposure.id,
            nextState: exposure
        });
        return exposure;
    },
    /**
     * Clona a inteligência de um GHE para outra unidade.
     */ async cloneGHE (sourceGheId, targetUnidadeId, authorId) {
        const source = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].gHE.findUnique({
            where: {
                id: sourceGheId
            }
        });
        if (!source) throw new Error('GHE de origem não encontrado');
        const newGhe = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].gHE.create({
            data: {
                unidadeId: targetUnidadeId,
                name: `${source.name} (CLONE)`,
                description: source.description
            }
        });
        // Clonar também os serviços aplicados ao GHE
        const services = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].servicoAplicado.findMany({
            where: {
                targetType: 'GHE',
                targetId: sourceGheId
            }
        });
        for (const s of services){
            await this.applyService({
                servicoCatalogoId: s.servicoCatalogoId,
                targetType: 'GHE',
                targetId: newGhe.id,
                rules: s.rules,
                authorId
            });
        }
        return newGhe;
    }
};
}),
"[project]/src/app/api/operational/mapping/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET,
    "POST",
    ()=>POST,
    "dynamic",
    ()=>dynamic
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$operational$2f$mapping$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/domains/operational/mapping.service.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/prisma.ts [app-route] (ecmascript)");
;
;
;
const dynamic = 'force-dynamic';
async function GET(req) {
    try {
        const { searchParams } = new URL(req.url);
        const unidadeId = searchParams.get('unidadeId');
        // Se unidadeId omitido, pode retornar lista geral ou erro dependendo da necessidade
        if (!unidadeId) return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'unidadeId obrigatorio'
        }, {
            status: 400
        });
        // Busca simplificada (em um cenário real, incluiríamos relações)
        const result = {
            ghes: await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].gHE.findMany({
                where: {
                    unidadeId,
                    status: 'ACTIVE'
                },
                include: {
                    compositions: {
                        include: {
                            sector: true,
                            posto: true,
                            cargo: true
                        }
                    }
                }
            }),
            appliedServices: await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].servicoAplicado.findMany({
                where: {
                    status: 'ACTIVE'
                }
            })
        };
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(result);
    } catch (error) {
        console.error('[API_GET_MAPPING]', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'Falha ao buscar mapeamentos'
        }, {
            status: 500
        });
    }
}
async function POST(req) {
    try {
        const body = await req.json();
        const { type, ...payload } = body;
        let result;
        switch(type){
            case 'GHE':
                result = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$operational$2f$mapping$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["MappingService"].createGHE(payload);
                break;
            case 'UPDATE_GHE':
                result = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$operational$2f$mapping$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["MappingService"].updateGHEComposition(payload);
                break;
            case 'APPLY_SERVICE':
                result = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$operational$2f$mapping$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["MappingService"].applyService(payload);
                break;
            case 'CLONE_GHE':
                result = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$operational$2f$mapping$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["MappingService"].cloneGHE(payload.sourceGheId, payload.targetUnidadeId, payload.authorId);
                break;
            case 'ASSOCIATE_RISK':
                result = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$operational$2f$mapping$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["MappingService"].associateRisk(payload);
                break;
            default:
                return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                    error: 'Tipo de operacao invalido'
                }, {
                    status: 400
                });
        }
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(result);
    } catch (error) {
        console.error('[API_POST_MAPPING]', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'Falha na operacao de mapeamento'
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__1fa6b0a7._.js.map