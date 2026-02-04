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
"[project]/src/domains/operational/action-center.service.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ActionCenterService",
    ()=>ActionCenterService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/prisma.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$operational$2f$causal$2d$analysis$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/domains/operational/causal-analysis.service.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$audit$2f$audit$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/domains/audit/audit.service.ts [app-route] (ecmascript)");
;
;
;
const ActionCenterService = {
    /**
     * Agrega todos os gaps críticos e altos da plataforma. (Simulado)
     */ async getGlobalPendingActions () {
        // Em produção, isso faria um scan real ou consumiria um cache/tabela de gaps
        // Aqui, para o MVP Modernization, vamos simular a agregação de alguns colaboradores
        const employees = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].employee.findMany({
            take: 20,
            include: {
                empresaCliente: true
            }
        });
        const globalActions = [];
        for (const emp of employees){
            const analysis = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$operational$2f$causal$2d$analysis$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CausalAnalysisService"].analyzeComplianceGaps(emp.id, 'SYSTEM_SCAN');
            const recommendations = 'recommendations' in analysis ? analysis.recommendations : [];
            analysis.gaps.forEach((gap)=>{
                globalActions.push({
                    id: `GAP-${emp.id}-${gap.type}-${Date.now()}`,
                    employeeId: emp.id,
                    employeeName: emp.name,
                    company: emp.empresaCliente.name,
                    type: gap.type,
                    severity: gap.severity,
                    message: gap.message,
                    risk: gap.risk,
                    recommendedAction: recommendations[0] || 'Validar conformidade'
                });
            });
        }
        // Ordenar por severidade (Critical -> High)
        return globalActions.sort((a, b)=>{
            const priority = {
                'CRITICAL': 0,
                'HIGH': 1,
                'MEDIUM': 2
            };
            return priority[a.severity] - priority[b.severity];
        });
    },
    /**
     * Resolve ações em massa (Bulk Action).
     */ async resolveActionsBulk (actionIds, authorId) {
        // Lógica de resolução (ex: disparar agendamento de exames ou protocolos)
        // Aqui simulamos o registro na auditoria
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$audit$2f$audit$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["AuditService"].logAction({
            authorId,
            category: 'LEGAL',
            action: 'BULK_RESOLVE_COMPLIANCE_GAPS',
            entityType: 'System',
            entityId: 'GLOBAL_ACTION_CENTER',
            metadata: {
                actionCount: actionIds.length,
                timestamp: new Date()
            }
        });
        return {
            success: true,
            resolved: actionIds.length
        };
    }
};
}),
"[project]/src/app/api/audit/actions/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET,
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$operational$2f$action$2d$center$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/domains/operational/action-center.service.ts [app-route] (ecmascript)");
;
;
async function GET() {
    try {
        const actions = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$operational$2f$action$2d$center$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ActionCenterService"].getGlobalPendingActions();
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(actions);
    } catch (error) {
        console.error('[API_PENDING_ACTIONS]', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'Falha ao buscar ações de conformidade.'
        }, {
            status: 500
        });
    }
}
async function POST(req) {
    try {
        const { actionIds } = await req.json();
        const authorId = 'SYSTEM_DASHBOARD_ENGINE';
        const result = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$operational$2f$action$2d$center$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ActionCenterService"].resolveActionsBulk(actionIds, authorId);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(result);
    } catch (error) {
        console.error('[API_RESOLVE_ACTIONS]', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'Falha ao resolver ações.'
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__f229fa83._.js.map