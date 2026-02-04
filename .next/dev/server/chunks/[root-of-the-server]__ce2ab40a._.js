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
    riskexposure: [
        {
            id: 're-1',
            postoTrabalhoId: 'posto-id',
            riskId: 'r1',
            severity: 4,
            probability: 4
        }
    ],
    ghecomposition: [
        {
            id: 'comp-1',
            gheId: 'ghe-id',
            postoId: 'posto-id',
            cargoId: 'c1'
        }
    ],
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
                                    agent: 'RUÍDO',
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
                                        agent: 'RUÍDO',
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
} else {
    // [Phase 55] Sync new keys added during development (HMR)
    Object.keys(initialMockStore).forEach((key)=>{
        if (!globalForPrisma.mockStore[key] || globalForPrisma.mockStore[key].length === 0) {
            globalForPrisma.mockStore[key] = initialMockStore[key];
        }
    });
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
        const historyArr = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].employmentHistory.findMany({
            where: {
                employeeId
            }
        });
        const history = [
            ...historyArr
        ].sort((a, b)=>new Date(a.startDate).getTime() - new Date(b.startDate).getTime());
        // Robust fetch for GHE relations (Mock workaround)
        for (const h of history){
            if (h.gheId && !h.ghe) {
                const ghe = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].ghe.findUnique({
                    where: {
                        id: h.gheId
                    }
                });
                if (ghe) {
                    // Deep fetch compositions
                    const comps = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].gHEComposition.findMany({
                        where: {
                            gheId: h.gheId
                        }
                    });
                    for (const c of comps){
                        c.posto = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].postoTrabalho.findUnique({
                            where: {
                                id: c.postoId
                            }
                        });
                        if (c.posto) {
                            c.posto.riscos = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].riskExposure.findMany({
                                where: {
                                    postoTrabalhoId: c.postoId
                                }
                            });
                            for (const r of c.posto.riscos){
                                r.risk = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].riskInventory.findUnique({
                                    where: {
                                        id: r.riskId
                                    }
                                });
                                // Safety: Ensure risk object exists even if ID lookup fails
                                if (!r.risk) r.risk = {
                                    agent: 'DESCONHECIDO',
                                    type: 'OUTRO'
                                };
                            }
                        }
                        c.cargo = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].cargo.findUnique({
                            where: {
                                id: c.cargoId
                            }
                        });
                    }
                    ghe.compositions = comps;
                    h.ghe = ghe;
                }
            }
        }
        // 3. Eventos Operacionais (ASO, Treinamentos)
        const eventsArr = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].operationalEvent.findMany({
            where: {
                employeeId
            }
        });
        const events = [
            ...eventsArr
        ].sort((a, b)=>new Date(b.eventDate).getTime() - new Date(a.eventDate).getTime());
        // 4. Entregas de EPI
        const epiDeliveriesArr = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].epiDelivery.findMany({
            where: {
                employeeId
            },
            include: {
                epiCatalog: true
            }
        });
        const epiDeliveries = [
            ...epiDeliveriesArr
        ].sort((a, b)=>new Date(b.deliveryDate).getTime() - new Date(a.deliveryDate).getTime());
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
                    risks: (h.ghe?.compositions || []).flatMap((c)=>[
                            ...c.posto?.riscos || [],
                            ...c.cargo?.riscos || []
                        ]).map((r)=>({
                            agent: r.risk?.agent || 'Desconhecido',
                            type: r.risk?.type || 'OUTRO',
                            severity: r.severity,
                            probability: r.probability
                        })),
                    epiRequirements: (h.ghe?.epiRequirements || []).map((e)=>e.epiCatalog?.name || 'EPI')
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
                epis: epiDeliveries.map((d)=>{
                    const catalog = d.epiCatalog || {
                        name: 'EPI',
                        ca: '0000'
                    };
                    return {
                        id: d.id,
                        epi: catalog.name,
                        ca: catalog.ca,
                        deliveryDate: d.deliveryDate,
                        expiryDate: d.expiryDate
                    };
                }),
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
"[project]/src/domains/operational/cat.service.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CatService",
    ()=>CatService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/prisma.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$audit$2f$audit$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/domains/audit/audit.service.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$billing$2f$alert$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/domains/billing/alert.service.ts [app-route] (ecmascript)");
;
;
;
const CatService = {
    /**
     * Registra uma nova CAT (Comunicação de Acidente de Trabalho).
     */ async registerCat (data) {
        // 1. Criar o registro da lesão/acidente
        const injury = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].occupationInjury.create({
            data: {
                employeeId: data.employeeId,
                occurrenceDate: new Date(data.occurrenceDate),
                type: data.type,
                severity: data.severity,
                cid: data.cid,
                bodyPart: data.bodyPart,
                agent: data.agent,
                description: data.description,
                authorId: data.authorId
            }
        });
        // 2. Gerar número de protocolo (Simulado S-2210)
        const catNumber = `S2210-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].occupationInjury.update({
            where: {
                id: injury.id
            },
            data: {
                catNumber
            }
        });
        // 3. Registrar Evento Operacional para Rastreabilidade
        const event = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].operationalEvent.create({
            data: {
                type: 'CAT_REGISTERED',
                employeeId: data.employeeId,
                eventDate: new Date(data.occurrenceDate),
                authorId: data.authorId,
                status: 'COMPLETED',
                metadata: {
                    injuryId: injury.id,
                    catNumber,
                    type: data.type,
                    severity: data.severity
                }
            }
        });
        // 4. Alertar Governança (Alta Criticidade)
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$billing$2f$alert$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["AlertService"].create({
            empresaClienteId: 'SYSTEM',
            severity: data.severity === 'GRAVE' || data.severity === 'OBITO' ? 'CRITICAL' : 'HIGH',
            title: `🚩 CAT Registrada: ${data.type}`,
            message: `Acidente de trabalho registrado para o colaborador. Protocolo: ${catNumber}`,
            metadata: {
                injuryId: injury.id,
                employeeId: data.employeeId
            }
        });
        // 5. Log de Auditoria
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$audit$2f$audit$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["AuditService"].logAction({
            authorId: data.authorId,
            category: 'OPERATIONAL',
            action: 'CAT_REGISTERED',
            entityType: 'OccupationInjury',
            entityId: injury.id,
            nextState: {
                ...injury,
                catNumber
            }
        });
        return {
            injury: {
                ...injury,
                catNumber
            },
            event
        };
    },
    /**
     * Busca todas as CATs de um trabalhador.
     */ async getEmployeeInjuries (employeeId) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].occupationInjury.findMany({
            where: {
                employeeId
            },
            orderBy: {
                occurrenceDate: 'desc'
            }
        });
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
     */ async getRequiredExamsByGhe (gheId, employeeId) {
        const ghe = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].ghe.findUnique({
            where: {
                id: gheId
            }
        });
        if (!ghe) throw new Error(`GHE '${gheId}' não encontrado.`);
        // Deep fetch for mock environment (Ignore initial nested pointers for reliability)
        if (ghe) {
            const comps = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].gHEComposition.findMany({
                where: {
                    gheId: gheId
                }
            });
            for (const c of comps){
                c.posto = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].postoTrabalho.findUnique({
                    where: {
                        id: c.postoId
                    }
                });
                if (c.posto) {
                    c.posto.riscos = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].riskExposure.findMany({
                        where: {
                            postoTrabalhoId: c.postoId
                        }
                    }) || [];
                    for (const r of c.posto.riscos){
                        r.risk = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].riskInventory.findUnique({
                            where: {
                                id: r.riskId
                            }
                        });
                        if (!r.risk) r.risk = {
                            agent: 'DESCONHECIDO',
                            type: 'OUTRO'
                        };
                    }
                }
                c.cargo = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].cargo.findUnique({
                    where: {
                        id: c.cargoId
                    }
                });
                if (c.cargo && !c.cargo.riscos) c.cargo.riscos = [];
            }
            ghe.compositions = comps;
        }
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
        const allRisks = (compositions || []).flatMap((c)=>[
                ...c.posto?.riscos || [],
                ...c.cargo?.riscos || []
            ]);
        // Contexto de EPIs para mitigação (se employeeId for fornecido)
        let activeEpis = [];
        if (employeeId) {
            activeEpis = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].epiDelivery.findMany({
                where: {
                    employeeId,
                    expiryDate: {
                        gt: new Date()
                    }
                },
                include: {
                    epiCatalog: true
                }
            });
            // Fetch catalogs explicitly for mock store results
            for (const d of activeEpis){
                if (!d.epiCatalog && d.epiId) {
                    d.epiCatalog = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].epiCatalog.findUnique({
                        where: {
                            id: d.epiId
                        }
                    });
                }
            }
        }
        allRisks.forEach((mapping)=>{
            const risk = mapping.risk;
            if (!risk || !risk.agent) return; // Inconsistência de dados
            const agent = risk.agent.toUpperCase();
            // Lógica de Mitigação por EPI (Phase 56/57: Efficacy Verification)
            let isMitigatedByEpi = false;
            let mitigationGap = null;
            const matchingDeliveries = activeEpis.filter((delivery)=>{
                const epiCatalog = delivery.epiCatalog || delivery.metadata?.epiCatalog || {
                    name: delivery.metadata?.epiName || 'DESCONHECIDO'
                };
                const epiName = (epiCatalog.name || '').toUpperCase();
                return agent.includes('RUÍDO') && (epiName.includes('PROTETOR') || epiName.includes('CONCHA') || epiName.includes('AURICULAR') || epiName.includes('PLUG'));
            });
            if (matchingDeliveries.length > 0) {
                // Se houver múltiplas entregas, verificamos se ALGUMA é eficaz
                for (const d of matchingDeliveries){
                    const epiCatalog = d.epiCatalog || d.metadata?.epiCatalog || {
                        name: d.metadata?.epiName || 'DESCONHECIDO'
                    };
                    const hasSignature = !!d.signatureHash || !!d.metadata?.signatureHash;
                    const isExpired = d.expiryDate && new Date(d.expiryDate) < new Date();
                    const isCaValid = (epiCatalog.status || d.metadata?.caStatus || 'VALID').toUpperCase() === 'VALID';
                    if (hasSignature && !isExpired && isCaValid) {
                        isMitigatedByEpi = true;
                        mitigationGap = null;
                        break;
                    } else {
                        // Se nenhuma for eficaz, registramos o último motivo encontrado (ou priorizamos o mais grave)
                        if (!hasSignature) mitigationGap = 'MISSING_SIGNATURE';
                        else if (isExpired) mitigationGap = 'EXPIRED_EPI';
                        else if (!isCaValid) mitigationGap = 'INVALID_CA';
                    }
                }
            } else if (agent.includes('RUÍDO')) {
                mitigationGap = 'MISSING_DELIVERY';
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
            }
        });
        if (!employee) throw new Error('Colaborador não encontrado.');
        // Robust fetch for mock
        let currentHistory = employee.history?.[0];
        if (!currentHistory) {
            const history = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].employmentHistory.findMany({
                where: {
                    employeeId,
                    endDate: null
                },
                take: 1
            });
            currentHistory = history[0];
        }
        let currentGhe = currentHistory?.ghe;
        if (currentHistory && !currentGhe) {
            currentGhe = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].ghe.findUnique({
                where: {
                    id: currentHistory.gheId
                },
                include: {
                    compositions: true
                }
            });
        }
        // [Phase 56] Mitigation Impact on Periodicity
        const requiredExams = await this.getRequiredExamsByGhe(currentHistory.gheId, employeeId);
        const examRequirement = requiredExams.find((e)=>e.code === examCode);
        // If mitigated by EPI, periodicity of routine exams (like Audiometry) can often be extended
        if (examRequirement?.mitigated && examCode === 'EXAM-AUDI-01') {
            return 24 // 2 years instead of 1 year
            ;
        }
        // 1. Se houver exposição a riscos físicos, químicos ou biológicos com severidade alta, o PCMSO geralmente exige periodicidade anual.
        const hasHighRisk = currentGhe?.compositions?.some((c)=>[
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
        // Robust fetch for mock environment
        let currentHistory = employee.history?.[0];
        if (!currentHistory) {
            const history = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].employmentHistory.findMany({
                where: {
                    employeeId: data.employeeId,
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
            });
            currentHistory = history[0];
        }
        if (!currentHistory?.gheId) throw new Error('Trabalhador sem GHE ativo na estrutura.');
        // Manual GHE fetch if include failed in history
        if (currentHistory && !currentHistory.ghe) {
            currentHistory.ghe = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].ghe.findUnique({
                where: {
                    id: currentHistory.gheId
                }
            });
            // Deep fetch compositions for mock
            if (currentHistory.ghe) {
                const comps = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].gHEComposition.findMany({
                    where: {
                        gheId: currentHistory.gheId
                    }
                });
                for (const c of comps){
                    if (c.postoId) c.posto = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].postoTrabalho.findUnique({
                        where: {
                            id: c.postoId
                        }
                    });
                    if (c.cargoId) c.cargo = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].cargo.findUnique({
                        where: {
                            id: c.cargoId
                        }
                    });
                    // Fetch risks for posto/cargo
                    if (c.posto) {
                        c.posto.riscos = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].riskExposure.findMany({
                            where: {
                                postoTrabalhoId: c.postoId
                            },
                            include: {
                                risk: true
                            }
                        });
                        // Mock fallback for risk include
                        for (const r of c.posto.riscos){
                            if (r.riskId && !r.risk) r.risk = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].riskInventory.findUnique({
                                where: {
                                    id: r.riskId
                                }
                            });
                        }
                    }
                }
                currentHistory.ghe.compositions = comps;
            }
        }
        // 2. Avaliação de Impacto Técnico / Derivação
        const risks = currentHistory.ghe?.compositions?.flatMap((c)=>[
                ...c.posto?.riscos?.map((re)=>re.risk) || [],
                ...c.cargo?.riscos?.map((re)=>re.risk) || []
            ]) || [];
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
        // [Phase 56] Also populate epiDelivery table for PCMSO mitigation logic
        const epiInfo = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].epiCatalog.findUnique({
            where: {
                id: data.epiId
            }
        });
        const lifeDays = epiInfo?.lifeDays || 180;
        const expiryDate = new Date(data.deliveryDate);
        expiryDate.setDate(expiryDate.getDate() + lifeDays);
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].epiDelivery.create({
            data: {
                employeeId: data.employeeId,
                epiId: data.epiId,
                deliveryDate: new Date(data.deliveryDate),
                expiryDate: expiryDate,
                signatureData: data.signatureData,
                signatureHash: data.signatureData || 'sha256-auto-signed-mitigation',
                authorId: data.authorId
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
"[project]/src/domains/authorization/policy.map.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "POLICY_MAP",
    ()=>POLICY_MAP
]);
const POLICY_MAP = {
    // Level 0: Platform
    APTA_ADMIN: [
        '*'
    ],
    APTA_SUPPORT: [
        'VIEW_DASHBOARD',
        'VIEW_CONTRACTS',
        'VIEW_BILLING',
        'VIEW_AUDIT',
        'VIEW_OPERATIONAL_LIST',
        'VIEW_EMPLOYEE_COCKPIT'
    ],
    APTA_AUDITOR: [
        'VIEW_AUDIT',
        'VIEW_CONTRACTS',
        'VIEW_OPERATIONAL_LIST'
    ],
    // Level 1: Tenant
    TENANT_OWNER: [
        '*'
    ],
    TENANT_ADMIN: [
        'VIEW_DASHBOARD',
        'VIEW_CONTRACTS',
        'EDIT_CONTRACTS',
        'VIEW_BILLING',
        'VIEW_AUDIT',
        'VIEW_OPERATIONAL_LIST',
        'VIEW_EMPLOYEE_COCKPIT',
        'EDIT_EMPLOYEE_DATA'
    ],
    TENANT_TECHNICIAN: [
        'VIEW_OPERATIONAL_LIST',
        'VIEW_EMPLOYEE_COCKPIT',
        'EDIT_EMPLOYEE_DATA',
        'DELIVER_EPI',
        'GENERATE_PGR',
        'REGISTER_CAT'
    ],
    TENANT_MEDIC: [
        'VIEW_EMPLOYEE_COCKPIT',
        'VIEW_PCMSO',
        'APPROVE_ASO',
        'VIEW_PRONTUARIO'
    ],
    TENANT_FINANCE: [
        'VIEW_BILLING',
        'EDIT_BILLING',
        'VIEW_CONTRACTS'
    ],
    TENANT_VIEWER: [
        'VIEW_DASHBOARD',
        'VIEW_OPERATIONAL_LIST',
        'VIEW_EMPLOYEE_COCKPIT'
    ],
    // Level 2: Client Company
    CLIENT_ADMIN: [
        'VIEW_DASHBOARD',
        'VIEW_OPERATIONAL_LIST',
        'VIEW_EMPLOYEE_COCKPIT',
        'EDIT_EMPLOYEE_DATA',
        'REGISTER_CAT'
    ],
    CLIENT_RH: [
        'VIEW_OPERATIONAL_LIST',
        'VIEW_EMPLOYEE_COCKPIT',
        'VIEW_PCMSO'
    ],
    CLIENT_SESMT: [
        'VIEW_OPERATIONAL_LIST',
        'VIEW_EMPLOYEE_COCKPIT',
        'DELIVER_EPI',
        'GENERATE_PGR'
    ],
    CLIENT_MANAGER: [
        'VIEW_OPERATIONAL_LIST',
        'VIEW_EMPLOYEE_COCKPIT'
    ],
    CLIENT_VIEWER: [
        'VIEW_OPERATIONAL_LIST',
        'VIEW_EMPLOYEE_COCKPIT'
    ],
    // Level 3: Employee
    EMPLOYEE_SELF: [
        'EMPLOYEE_SELF_VIEW',
        'VIEW_EMPLOYEE_COCKPIT'
    ],
    EMPLOYEE_REPORTER: [
        'EMPLOYEE_SELF_VIEW',
        'VIEW_EMPLOYEE_COCKPIT',
        'REGISTER_CAT'
    ],
    EMPLOYEE_HEALTH: [
        'EMPLOYEE_SELF_VIEW',
        'VIEW_EMPLOYEE_COCKPIT',
        'VIEW_PCMSO'
    ]
};
}),
"[project]/src/domains/authorization/access.service.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AccessService",
    ()=>AccessService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/prisma.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$authorization$2f$policy$2e$map$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/domains/authorization/policy.map.ts [app-route] (ecmascript)");
;
;
const AccessService = {
    /**
     * Valida se um usuário pode realizar uma ação em um recurso dentro de um escopo.
     */ async validateAccess (input) {
        // 1. Resolver Membership do Usuário no Tenant
        const membership = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].tenantMembership.findUnique({
            where: {
                userId_tenantId: {
                    userId: input.userId,
                    tenantId: input.tenantId
                }
            },
            include: {
                scopes: true
            }
        });
        if (!membership) {
            return {
                allowed: false,
                reason: 'Usuário não vinculado a este Tenant Assinante.'
            };
        }
        const role = membership.role;
        const allowedActions = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$authorization$2f$policy$2e$map$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["POLICY_MAP"][role] || [];
        // 2. Validação de Ação (RBAC/ABAC)
        if (!allowedActions.includes('*') && !allowedActions.includes(input.action)) {
            return {
                allowed: false,
                reason: `Seu papel (${role}) não possui permissão para ${input.action}.`
            };
        }
        // Se for God Mode ou a ação for permitida globalmente pelo papel sem restrição de escopo (ex: VIEW_DASHBOARD em alguns casos)
        if (allowedActions.includes('*')) {
            return {
                allowed: true,
                effectiveScope: {
                    level: 'TENANT'
                }
            };
        }
        // 3. Validação de Escopo (Lente de Poder)
        // Regra de Ouro: Escopo de Tenant sobrepõe tudo
        const hasTenantScope = membership.scopes.some((s)=>s.level === 'TENANT');
        if (hasTenantScope) return {
            allowed: true,
            effectiveScope: {
                level: 'TENANT'
            }
        };
        // Validação de Empresa Cliente
        if (input.context?.companyId) {
            const hasCompanyScope = membership.scopes.some((s)=>s.level === 'COMPANY' && s.empresaClienteId === input.context?.companyId);
            if (!hasCompanyScope) {
                return {
                    allowed: false,
                    reason: 'Acesso negado para esta Empresa Cliente específica.'
                };
            }
        }
        // Validação de Unidade
        if (input.context?.unitId) {
            const hasUnitScope = membership.scopes.some((s)=>s.level === 'UNIT' && s.unidadeId === input.context?.unitId || s.level === 'COMPANY' && s.empresaClienteId === input.context?.companyId);
            if (!hasUnitScope) {
                return {
                    allowed: false,
                    reason: 'Acesso negado para esta Unidade específica.'
                };
            }
        }
        // 4. Acesso Nível 3 (Colaborador / Self)
        if (role.startsWith('EMPLOYEE')) {
            const user = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].user.findUnique({
                where: {
                    id: input.userId
                }
            });
            // Garantir que o colaborador só acesse a si mesmo
            if (input.context?.employeeId && user?.employeeId !== input.context.employeeId) {
                return {
                    allowed: false,
                    reason: 'Acesso restrito: Colaboradores só podem visualizar os próprios dados.'
                };
            }
        }
        return {
            allowed: true
        };
    },
    /**
     * Resolve todos os IDs de empresas que um usuário pode "enxergar".
     */ async getVisibleCompanies (userId, tenantId) {
        const membership = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].tenantMembership.findUnique({
            where: {
                userId_tenantId: {
                    userId,
                    tenantId
                }
            },
            include: {
                scopes: true
            }
        });
        if (!membership) return [];
        // Admin Master do Tenant
        if (membership.role === 'TENANT_OWNER' || membership.role === 'TENANT_ADMIN' || membership.scopes.some((s)=>s.level === 'TENANT')) {
            const companies = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].empresaCliente.findMany({
                where: {
                    tenantId
                },
                select: {
                    id: true
                }
            });
            return companies.map((c)=>c.id);
        }
        // Escopos específicos
        return membership.scopes.filter((s)=>s.level === 'COMPANY').map((s)=>s.empresaClienteId).filter(Boolean);
    }
};
}),
"[project]/src/domains/audit/decision-trace.service.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DecisionTraceService",
    ()=>DecisionTraceService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/prisma.ts [app-route] (ecmascript)");
;
const DecisionTraceService = {
    /**
     * Registra um snapshot da decisão técnica.
     */ async captureTrace (entityId, authorId, decision) {
        const trace = {
            id: `trace-${Date.now()}`,
            entityId,
            authorId,
            timestamp: new Date(),
            logicVersion: 'OP-INT-V1',
            context: decision.context || {},
            findings: decision.gaps || [],
            recommendations: decision.recommendations || [],
            score: decision.score
        };
        // Em prod, isso seria persistido em uma tabela imutável (AuditLog ou IntelligenceTrace)
        // No mock, vamos usar o prisma proxy se suportar ou apenas logar
        try {
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].auditLog.create({
                data: {
                    action: 'SST_COMPLIANCE_TRACE',
                    entityType: 'EMPLOYEE',
                    entityId,
                    userId: authorId,
                    metadata: trace
                }
            });
        } catch (error) {
            console.warn('[DecisionTrace] Fallback to console log:', trace);
        }
        return trace;
    },
    /**
     * Recupera o histórico de trilhas para uma entidade.
     */ async getTraceHistory (entityId) {
        return await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].auditLog.findMany({
            where: {
                entityId,
                action: 'SST_COMPLIANCE_TRACE'
            },
            orderBy: {
                createdAt: 'desc'
            }
        });
    }
};
}),
"[project]/src/domains/ai/ingestion/vector-store.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GlobalVectorStore",
    ()=>GlobalVectorStore,
    "InMemoryVectorStore",
    ()=>InMemoryVectorStore
]);
class InMemoryVectorStore {
    store = [];
    /**
     * Adds chunks to the store.
     * In a real system, this would calculate and store embeddings.
     */ async addDocuments(chunks) {
        this.store.push(...chunks);
        console.log(`[VectorStore] Added ${chunks.length} chunks. Total: ${this.store.length}`);
    }
    /**
     * Finds relevant chunks based on a query.
     * MOCK: Performs a simple text search (keyword match) simulation since we don't have embeddings.
     */ async search(query, limit = 3) {
        const terms = query.toLowerCase().split(' ').filter((t)=>t.length > 3);
        const scored = this.store.map((chunk)=>{
            let score = 0;
            const contentLower = chunk.content.toLowerCase();
            terms.forEach((term)=>{
                if (contentLower.includes(term)) score += 1;
            });
            return {
                chunk,
                score
            };
        });
        // Filter valid matches and sort
        const results = scored.filter((r)=>r.score > 0).sort((a, b)=>b.score - a.score).slice(0, limit).map((r)=>r.chunk);
        console.log(`[VectorStore] Search for "${query}" found ${results.length} matches.`);
        return results;
    }
    debug() {
        return this.store;
    }
}
const GlobalVectorStore = new InMemoryVectorStore();
}),
"[project]/src/domains/ai/services/rag.service.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "RAGService",
    ()=>RAGService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$ai$2f$ingestion$2f$vector$2d$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/domains/ai/ingestion/vector-store.ts [app-route] (ecmascript)");
;
const RAGService = {
    /**
     * Retrieves context and generates an answer (Simulated LLM).
     */ async ask (query, contextId) {
        console.log(`[RAGService] Processing query: "${query}"`);
        // 1. Retrieve Context
        const docs = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$ai$2f$ingestion$2f$vector$2d$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["GlobalVectorStore"].search(query);
        if (docs.length === 0) {
            return {
                answer: "Não encontrei informações suficientes nos documentos técnicos para responder a essa pergunta.",
                sources: []
            };
        }
        // 2. Construct Prompt (Mental Model)
        const contextText = docs.map((d)=>`- ${d.content}`).join('\n');
        console.log(`[RAGService] Retrieved ${docs.length} chunks for context.`);
        // 3. Generate Answer (Mock LLM)
        // In a real system, this would call OpenAI/Anthropic with system prompt: "You are an expert Safety Engineer..."
        let answer = '';
        if (query.toLowerCase().includes('ruído') || query.toLowerCase().includes('admissional')) {
            answer = "Com base na NR-07 (Item 7.5.1), o exame admissional é obrigatório antes da assunção das atividades. Para riscos físicos como Ruído, deve-se realizar audiometria.";
        } else {
            answer = `Com base nas normas técnicas, identificamos que: ${docs[0].content}`;
        }
        return {
            answer,
            sources: docs.map((d)=>`Doc: ${d.metadata.sourceId}`)
        };
    }
};
}),
"[project]/src/domains/operational/causal-analysis.service.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CausalAnalysisService",
    ()=>CausalAnalysisService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$audit$2f$audit$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/domains/audit/audit.service.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$audit$2f$decision$2d$trace$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/domains/audit/decision-trace.service.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$ai$2f$services$2f$rag$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/domains/ai/services/rag.service.ts [app-route] (ecmascript)");
;
;
;
const CausalAnalysisService = {
    /**
     * Identifica lacunas (Gaps) entre riscos ativos e proteções (EPI/Médico).
     */ async analyzeComplianceGaps (employeeId, authorId) {
        // 1. Obter o Dossiê Forense (A base de dados unificada)
        const dossier = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$audit$2f$audit$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["AuditService"].buildSSTComplianceDossier(employeeId, authorId);
        const currentGhe = dossier.timeline[0] // Assume-se que o primeiro é o atual
        ;
        if (!currentGhe) return {
            score: 100,
            gaps: [],
            status: 'NO_ACTIVE_GHE'
        };
        const gaps = [];
        let totalRisks = currentGhe.risks.length;
        let coveredRisks = 0;
        // 2. Análise de Cobertura de EPIs vs Riscos
        currentGhe.risks.forEach((risk)=>{
            let isProtected = false;
            // Verifica se há EPI entregue para este tipo de risco
            // Lógica simplificada: mapeia tipo de risco para palavras-chave de EPI
            const epiKeywords = this.getEpiKeywordsForRisk(risk.type, risk.agent);
            const delivery = dossier.evidence.epis.find((e)=>epiKeywords.some((kw)=>e.epi.toUpperCase().includes(kw)) && new Date(e.expiryDate) > new Date());
            if (delivery) {
                isProtected = true;
                coveredRisks++;
            } else if (risk.severity >= 3) {
                gaps.push({
                    type: 'SAFETY',
                    severity: 'HIGH',
                    risk: risk.agent,
                    message: `Risco crítico sem EPI eficaz detectado no histórico.`
                });
            }
        });
        // 3. Análise de Cobertura Médica (PCMSO)
        const lastAso = dossier.evidence.asos[0];
        if (!lastAso) {
            gaps.push({
                type: 'MEDICAL',
                severity: 'CRITICAL',
                message: 'Nenhum ASO (Atestado de Saúde Ocupacional) encontrado para o contrato atual.'
            });
        } else {
            const asoExpiry = new Date(lastAso.date).getTime() + 365 * 24 * 60 * 60 * 1000;
            if (asoExpiry < Date.now()) {
                gaps.push({
                    type: 'MEDICAL',
                    severity: 'HIGH',
                    message: `ASO vencido em ${new Date(asoExpiry).toLocaleDateString()}.`
                });
            }
        }
        // 4. Cálculo do Score de Conformidade (Heurística Apta)
        const score = totalRisks > 0 ? Math.round(coveredRisks / totalRisks * 100) : 100;
        const finalScore = gaps.some((g)=>g.severity === 'CRITICAL') ? 0 : score;
        const recommendations = this.recommendMitigation(gaps);
        const analysisResult = {
            score: finalScore,
            gaps,
            status: finalScore > 80 ? 'PROTECTED' : finalScore > 50 ? 'WARNING' : 'HAZARDOUS',
            recommendations,
            lastAudit: dossier.metadata.generatedAt,
            aiInsights: []
        };
        // 6. Enriquecimento via RAG (AI Analysis)
        // Se houver gaps críticos, busca embasamento na norma
        if (gaps.length > 0) {
            try {
                const mainGap = gaps[0];
                const query = `Quais as exigências da norma regulamentadora para o risco ${mainGap.risk}?`;
                const ragResult = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$ai$2f$services$2f$rag$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["RAGService"].ask(query);
                analysisResult.aiInsights.push({
                    context: mainGap.risk,
                    content: ragResult.answer,
                    citations: ragResult.sources
                });
            } catch (err) {
                console.warn('[CausalAnalysis] RAG failed:', err);
            }
        }
        // 5. Capturar Trilha de Decisão Forense (Imutável)
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$audit$2f$decision$2d$trace$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["DecisionTraceService"].captureTrace(employeeId, authorId, {
            ...analysisResult,
            context: {
                ghe: currentGhe.name,
                risks: currentGhe.risks,
                evidenceCount: dossier.evidence.epis.length + dossier.evidence.asos.length
            }
        });
        return analysisResult;
    },
    /**
     * Gera recomendações de mitigação baseadas nos gaps detectados.
     */ recommendMitigation (gaps) {
        const actions = new Set();
        gaps.forEach((gap)=>{
            if (gap.type === 'SAFETY') {
                actions.add(`Registrar entrega de EPI: ${gap.risk}`);
                actions.add(`Validar Certificado de Aprovação (CA) para ${gap.risk}`);
            }
            if (gap.type === 'MEDICAL') {
                actions.add('Agendar Exame Clínico (ASO)');
                actions.add('Verificar protocolos de exames complementares do PCMSO');
            }
        });
        if (actions.size === 0) return [
            'Manter monitoramento contínuo'
        ];
        return Array.from(actions);
    },
    /**
     * Mapeia tipos de risco para palavras-chave de EPIs (Simulado).
     */ getEpiKeywordsForRisk (riskType, agent) {
        const ag = agent.toUpperCase();
        if (ag.includes('RUÍDO')) return [
            'PROTETOR',
            'AURICULAR',
            'ABAFADOR'
        ];
        if (riskType === 'QUIMICO') return [
            'MÁSCARA',
            'RESPIRADOR',
            'LUVAS'
        ];
        if (riskType === 'BIOLOGICO') return [
            'LUVAS',
            'AVENTAL',
            'MÁSCARA'
        ];
        if (ag.includes('QUEDA') || ag.includes('ALTURA')) return [
            'CINTO',
            'TALABARTE',
            'CAPACETE'
        ];
        return [];
    }
};
}),
"[project]/src/app/operational/employees/[id]/services/getEmployeeDashboard.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getEmployeeDashboard",
    ()=>getEmployeeDashboard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/prisma.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$audit$2f$audit$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/domains/audit/audit.service.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$operational$2f$cat$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/domains/operational/cat.service.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$operational$2f$pcmso$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/domains/operational/pcmso.service.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$operational$2f$execution$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/domains/operational/execution.service.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$authorization$2f$access$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/domains/authorization/access.service.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$operational$2f$causal$2d$analysis$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/domains/operational/causal-analysis.service.ts [app-route] (ecmascript)");
;
;
;
;
;
;
;
async function getEmployeeDashboard(employeeId, context) {
    try {
        // 0. Identity & Scope Check (OP-ACCESS-V2)
        const access = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$authorization$2f$access$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["AccessService"].validateAccess({
            userId: context.userId,
            tenantId: context.tenantId,
            action: 'VIEW_EMPLOYEE_COCKPIT',
            resource: 'EMPLOYEE',
            context: {
                employeeId: employeeId
            }
        });
        if (!access.allowed) {
            throw new Error(access.reason || 'Acesso negado ao Cockpit Operacional.');
        }
        // 1. Dossiê de Conformidade Base (Cadeia causal completa)
        const dossier = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$audit$2f$audit$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["AuditService"].buildSSTComplianceDossier(employeeId, context.userId);
        // 2. Dados Extras: CATs e Histórico de Eventos Detalhado
        const injuriesArr = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$operational$2f$cat$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CatService"].getEmployeeInjuries(employeeId);
        const injuries = [
            ...injuriesArr || []
        ].sort((a, b)=>new Date(b.occurrenceDate).getTime() - new Date(a.occurrenceDate).getTime());
        const eventsArr = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$operational$2f$execution$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ExecutionService"].getEmployeeHistory(employeeId);
        const events = [
            ...eventsArr
        ].sort((a, b)=>new Date(b.eventDate).getTime() - new Date(a.eventDate).getTime());
        const examsArr = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].examExecution.findMany({
            where: {
                employeeId
            }
        });
        const examExecutions = [
            ...examsArr || []
        ].sort((a, b)=>new Date(b.requestedAt || 0).getTime() - new Date(a.requestedAt || 0).getTime());
        // 3. Heurísticas de Regularidade
        const lastAso = events.find((e)=>e.type === 'ASO');
        let asoStatus = !lastAso ? 'PENDING' : new Date(lastAso.eventDate).getTime() + 365 * 24 * 60 * 60 * 1000 < Date.now() ? 'EXPIRED' : 'VALID';
        // [Phase 52] Enrich EPI Evidence with Pending/Confirmed OperationalEvents
        const epiEvents = events.filter((e)=>e.type === 'EPI_DELIVERY');
        const enrichedEpis = [
            ...dossier.evidence.epis,
            ...epiEvents.map((e)=>{
                const metadata = e.metadata || {};
                return {
                    id: e.id,
                    epi: metadata.epiName || metadata.epiId || 'Equipamento',
                    ca: metadata.ca || '0000',
                    deliveryDate: e.eventDate,
                    expiryDate: metadata.validUntil || new Date(new Date(e.eventDate).getTime() + 365 * 24 * 60 * 60 * 1000).toISOString(),
                    status: e.status,
                    isOperationalEvent: true,
                    gheName: metadata.gheName,
                    riskName: metadata.riskName
                };
            })
        ];
        // [Phase 53] Enrich Exams with Real Executions
        const enrichedExams = examExecutions.map((ex)=>({
                id: ex.id,
                name: ex.examName,
                code: ex.examCode,
                status: ex.status,
                result: ex.result,
                requestedAt: ex.requestedAt,
                conductedAt: ex.conductedAt,
                validUntil: ex.validUntil,
                origin: ex.origin,
                isTechnicalExecution: true
            }));
        // [Phase 55] Detect Inaptitude in complementary exams
        // A newer APTO ASO overrides an older INAPTO exam (e.g., after relocation)
        const lastAsoDate = lastAso ? new Date(lastAso.eventDate).getTime() : 0;
        const hasRecentInaptoExam = enrichedExams.some((e)=>e.status === 'COMPLETED' && (e.result?.toUpperCase().includes('INAPTO') || e.result?.toUpperCase().includes('ALTERADO')) && new Date(e.conductedAt || e.requestedAt).getTime() >= lastAsoDate);
        // [Phase 57] Automatic Punitive Turn: Force INAPTO if critical risk mitigation is missing
        const exams = dossier.employee.activeGheId ? await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$operational$2f$pcmso$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["PcmsoService"].getRequiredExamsByGhe(dossier.employee.activeGheId, employeeId) : [];
        const hasUnmitigatedCriticalRisk = (exams || []).some((e)=>!e.mitigated && e.riskSeverity >= 4);
        if (hasRecentInaptoExam || hasUnmitigatedCriticalRisk) {
            asoStatus = 'INAPTO';
        }
        // 3.5. Análise Causal & RAG
        console.log('[getEmployeeDashboard] 3.5. Causal Intelligence...');
        const analysis = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$operational$2f$causal$2d$analysis$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CausalAnalysisService"].analyzeComplianceGaps(employeeId, context.userId);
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
                mitigatedAgents: (exams || []).filter((e)=>e.mitigated).map((e)=>e.name) // [Phase 56]
            },
            status: {
                aso: asoStatus,
                exams: enrichedExams.some((e)=>e.status === 'PENDING') ? 'PENDING' : asoStatus === 'INAPTO' ? 'CRITICAL' : 'OK',
                epis: enrichedEpis.some((e)=>e.status === 'PENDING') ? 'PENDING' : 'OK',
                docs: dossier.legalAssets.length > 0 ? 'OK' : 'EMPTY',
                trainings: 'OK',
                mitigation: hasUnmitigatedCriticalRisk ? 'PUNITIVE' : exams.some((e)=>e.mitigated) ? 'PROTECTED' : 'NONE'
            },
            alerts: [
                ...asoStatus === 'INAPTO' ? [
                    {
                        severity: 'CRITICAL',
                        label: 'INAPTIDÃO MÉDICA DETECTADA',
                        origin: 'PCMSO'
                    }
                ] : [],
                ...asoStatus === 'EXPIRED' ? [
                    {
                        severity: 'CRITICAL',
                        label: 'ASO Vencido',
                        origin: 'PCMSO'
                    }
                ] : [],
                ...asoStatus === 'PENDING' && !lastAso ? [
                    {
                        severity: 'CRITICAL',
                        label: 'ASO Inexistente',
                        origin: 'PCMSO'
                    }
                ] : [],
                ...enrichedEpis.some((e)=>e.status === 'PENDING') ? [
                    {
                        severity: 'HIGH',
                        label: 'EPI Pendente de Confirmação',
                        origin: 'NR-06'
                    }
                ] : [],
                ...enrichedExams.some((e)=>e.status === 'PENDING') ? [
                    {
                        severity: 'HIGH',
                        label: 'Exame Complementar Pendente',
                        origin: 'PCMSO'
                    }
                ] : [],
                ...exams.some((e)=>e.mitigated) ? [
                    {
                        severity: 'INFO',
                        label: 'RISCO MITIGADO POR EPI',
                        origin: 'NR-06'
                    }
                ] : [],
                ...exams.filter((e)=>e.mitigationGap === 'MISSING_DELIVERY').map((e)=>({
                        severity: 'CRITICAL',
                        label: `ENTREGA DE EPI AUSENTE: ${e.name}`,
                        origin: 'NR-06'
                    })),
                ...exams.filter((e)=>e.mitigationGap === 'EXPIRED_EPI').map((e)=>({
                        severity: 'CRITICAL',
                        label: `EPI COM CA VENCIDO: ${e.name}`,
                        origin: 'NR-06'
                    })),
                ...exams.filter((e)=>e.mitigationGap === 'MISSING_SIGNATURE').map((e)=>({
                        severity: 'HIGH',
                        label: `EPI SEM ACEITE FORMAL: ${e.name}`,
                        origin: 'NR-06'
                    })),
                ...hasUnmitigatedCriticalRisk ? [
                    {
                        severity: 'CRITICAL',
                        label: 'INAPTIDÃO POR FALHA DE PROTEÇÃO',
                        origin: 'SST'
                    }
                ] : []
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
                epiCompliance: enrichedEpis.some((e)=>e.status === 'PENDING') ? 'PENDING' : enrichedEpis.length > 0 ? 'OK' : 'GAP',
                mitigationActive: (exams || []).some((e)=>e.mitigated)
            },
            timeline: events.map((e)=>({
                    id: e.id,
                    type: e.type,
                    date: e.eventDate,
                    status: e.status,
                    description: e.metadata?.description || e.type
                })),
            aiInsights: 'aiInsights' in analysis ? analysis.aiInsights : [],
            insights: await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].iAInsight.findMany({
                where: {
                    OR: [
                        {
                            entityType: 'EMPLOYEE',
                            entityId: employeeId
                        },
                        {
                            entityType: 'DOCUMENT',
                            entityId: {
                                in: dossier.legalAssets.map((d)=>d.id)
                            }
                        }
                    ]
                },
                orderBy: {
                    createdAt: 'desc'
                },
                take: 5
            }),
            dossier
        };
    } catch (error) {
        console.error('[service_getEmployeeDashboard] FATAL ERROR:', error);
        if (error instanceof Error) {
            console.error('[service_getEmployeeDashboard] STACK:', error.stack);
        }
        throw new Error(`Falha ao consolidar dados técnicos do colaborador: ${error.message}`);
    }
}
}),
"[project]/src/app/api/operational/employees/[id]/dashboard/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$operational$2f$employees$2f5b$id$5d2f$services$2f$getEmployeeDashboard$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/operational/employees/[id]/services/getEmployeeDashboard.ts [app-route] (ecmascript)");
;
;
async function GET(req, { params }) {
    try {
        const { id: employeeId } = await params;
        // Use the centralized service (Phase 55 compliance)
        const dashboardData = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$operational$2f$employees$2f5b$id$5d2f$services$2f$getEmployeeDashboard$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getEmployeeDashboard"])(employeeId, {
            tenantId: 'tenant-1',
            userId: 'mock-user-id'
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(dashboardData);
    } catch (error) {
        console.error('[API_EMPLOYEE_DASHBOARD]', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: error.message || 'Falha ao consolidar dados do dashboard'
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__ce2ab40a._.js.map