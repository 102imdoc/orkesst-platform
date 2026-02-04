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
"[project]/src/domains/operational/riskForecast.service.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "RiskForecastService",
    ()=>RiskForecastService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/prisma.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$operational$2f$pcmso$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/domains/operational/pcmso.service.ts [app-route] (ecmascript)");
;
;
const RiskForecastService = {
    async run (empresaClienteId) {
        console.log(`[RiskForecastService] Generating forecast for company ${empresaClienteId}...`);
        // 1. Fetch all employees in the company
        const employees = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].employee.findMany({
            where: {
                empresaClienteId
            }
        });
        const topRisks = [];
        const unitsData = {};
        const now = new Date();
        let criticalCount = 0;
        let highCount = 0;
        for (const emp of employees){
            // [Phase 58] Manual relation fetch for Mock Prisma
            const histories = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].employmentHistory.findMany({
                where: {
                    employeeId: emp.id,
                    endDate: null
                }
            });
            const history = histories[0];
            if (!history) continue;
            const unit = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].unidade.findUnique({
                where: {
                    id: history.unidadeId
                }
            });
            if (!unit) continue;
            const unitId = unit.id;
            const unitName = unit.name;
            if (!unitsData[unitId]) {
                unitsData[unitId] = {
                    id: unitId,
                    name: unitName,
                    scores: {
                        '0-15d': 'GREEN',
                        '16-30d': 'GREEN',
                        '31-60d': 'GREEN'
                    }
                };
            }
            // Sync GHE for PCMSO
            const ghe = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].ghe.findUnique({
                where: {
                    id: history.gheId
                }
            });
            const gheName = ghe?.name || 'GHE Desconhecido';
            // Check EPIs and ASOs for this employee
            const exams = history.gheId ? await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$operational$2f$pcmso$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["PcmsoService"].getRequiredExamsByGhe(history.gheId, emp.id) : [];
            for (const exam of exams){
                if (exam.mitigationGap) {
                    // Current gap is already bad
                    unitsData[unitId].scores['0-15d'] = 'RED';
                    criticalCount++;
                    topRisks.push({
                        entityType: 'GHE',
                        entityId: history.gheId,
                        description: `${gheName} — ${exam.name}`,
                        cause: `Mitigação Inválida: ${exam.mitigationGap}`,
                        expectedImpact: 'Inaptidão Imediata',
                        affectedEmployees: 1,
                        deadline: new Date(),
                        severity: 5
                    });
                }
            }
            // Predictive part: Scan for expiries in the next 60 days
            const epiDeliveries = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].epiDelivery.findMany({
                where: {
                    employeeId: emp.id
                }
            });
            for (const delivery of epiDeliveries){
                if (!delivery.expiryDate) continue;
                const expiry = new Date(delivery.expiryDate);
                const diffDays = Math.ceil((expiry.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
                if (diffDays > 0 && diffDays <= 60) {
                    const window = diffDays <= 15 ? '0-15d' : diffDays <= 30 ? '16-30d' : '31-60d';
                    const color = diffDays <= 15 ? 'RED' : diffDays <= 30 ? 'ORANGE' : 'YELLOW';
                    // Update heatmap if current color is more severe
                    const currentScore = unitsData[unitId].scores[window];
                    if (color === 'RED' || color === 'ORANGE' && currentScore !== 'RED') {
                        unitsData[unitId].scores[window] = color;
                    }
                    if (diffDays <= 30) highCount++;
                    topRisks.push({
                        entityType: 'EMPLOYEE',
                        entityId: emp.id,
                        description: `${emp.name} — Vencimento de EPI`,
                        cause: `EPI vence em ${diffDays} dias`,
                        expectedImpact: 'Bloqueio de Aptidão',
                        affectedEmployees: 1,
                        deadline: expiry,
                        severity: diffDays <= 15 ? 4 : 3
                    });
                }
            }
        }
        // Global Score Logic
        let globalScore = "LOW";
        if (criticalCount > 0) globalScore = "CRITICAL";
        else if (highCount > 5) globalScore = "HIGH";
        else if (highCount > 0) globalScore = "MEDIUM";
        // Financial Impact (Mock logic for now)
        const regularizationCost = (criticalCount + highCount) * 450;
        const nonComplianceRisk = criticalCount * 5000 + highCount * 1500;
        return {
            globalScore,
            trend: "WORSENING",
            unitHeatmap: Object.values(unitsData),
            topRisks: topRisks.sort((a, b)=>b.severity - a.severity).slice(0, 10),
            financialImpact: {
                regularizationCost,
                nonComplianceRisk,
                roi: nonComplianceRisk / (regularizationCost || 1)
            },
            timeline: [
                {
                    date: now.toISOString(),
                    event: "Hoje",
                    status: "Monitorado"
                },
                {
                    date: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString(),
                    event: "Pico de Vencimentos",
                    status: "Alerta"
                }
            ]
        };
    }
};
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
"[project]/src/domains/operational/exam-execution.service.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ExamExecutionService",
    ()=>ExamExecutionService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/prisma.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$audit$2f$audit$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/domains/audit/audit.service.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$operational$2f$pcmso$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/domains/operational/pcmso.service.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$billing$2f$alert$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/domains/billing/alert.service.ts [app-route] (ecmascript)");
;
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
        // 3. Trigger HealthSentinel if INAPTO
        if (input.result === 'INAPTO') {
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$billing$2f$alert$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["AlertService"].create({
                empresaClienteId: 'SYSTEM',
                severity: 'CRITICAL',
                title: 'Bloqueio de Saúde: Trabalhador INAPTO',
                message: `O exame ${exam.examName} (${exam.examCode}) para o trabalhador ${exam.employeeId} resultou em INAPTIDÃO. Recomenda-se afastamento ou realocação imediata.`,
                suggestedAction: 'Realizar Realocação Inteligente (GHE Change)',
                metadata: {
                    employeeId: exam.employeeId,
                    examExecutionId: exam.id,
                    type: 'HEALTH_BLOCK'
                }
            });
        }
        // 4. Trigger Consumption (Billing)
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
        // 5. Audit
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
"[project]/src/domains/operational/simulation.service.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SimulationService",
    ()=>SimulationService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/prisma.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$operational$2f$exam$2d$execution$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/domains/operational/exam-execution.service.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$audit$2f$audit$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/domains/audit/audit.service.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$operational$2f$execution$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/domains/operational/execution.service.ts [app-route] (ecmascript)");
;
;
;
;
const SimulationService = {
    /**
     * Runs a full E2E scenario: Risk Change -> GHE Transition -> Exam Request -> Clinical Completion -> Billing Impact.
     */ async runOperationalMovie (employeeId, authorId) {
        const scenes = [];
        // 0. Cleanup (Ensure clean state for the movie)
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].examExecution.deleteMany({
            where: {
                employeeId
            }
        });
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].operationalEvent.deleteMany({
            where: {
                employeeId,
                type: 'TECHNICAL_CHANGE'
            }
        });
        // Scene 1: Risk Change Event
        scenes.push({
            scene: 1,
            title: "🔵 Alteração de Risco",
            description: "A empresa substituiu o maquinário. Nível de ruído medido em 92dB (Anterior: 80dB).",
            timestamp: new Date().toISOString()
        });
        const techEvent = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$operational$2f$execution$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ExecutionService"].registerTechnicalEvent({
            entityType: 'GHE',
            entityId: 'ghe-id',
            description: 'Substituição de Prensa Hidráulica: Aumento de Ruído Operacional',
            authorId,
            impactDetail: {
                agent: 'RUÍDO',
                oldIntensity: '80 dB',
                newIntensity: '92 dB',
                nrImpact: 'NR-15 / NR-07'
            }
        });
        // Scene 2: Structural Snapshot (PGR Update)
        scenes.push({
            scene: 2,
            title: "📄 Atualização de PGR",
            description: "O sistema gerou automaticamente a Versão 2026.2 do PGR com base no novo inventário.",
            timestamp: new Date().toISOString()
        });
        // Scene 3: PCMSO Gap Detection
        scenes.push({
            scene: 3,
            title: "🩺 Inteligência PCMSO",
            description: "O algoritmo identificou que o ASO atual é insuficiente para o novo risco. Exame de Audiometria exigido.",
            timestamp: new Date().toISOString()
        });
        // Scene 4: Exam Request (The Copilot Action)
        const examRequest = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$operational$2f$exam$2d$execution$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ExamExecutionService"].requestExam({
            employeeId,
            examCode: 'EXAM-AUDI-01',
            origin: 'RISK_CHANGE_MOVIE',
            authorId
        });
        scenes.push({
            scene: 4,
            title: "📲 Solicitação Técnica",
            description: `Requisição de '${examRequest.examName}' enviada formalmente.`,
            id: examRequest.id,
            status: 'PENDING',
            timestamp: new Date().toISOString()
        });
        // Scene 5: Clinical Results
        const completedExam = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$operational$2f$exam$2d$execution$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ExamExecutionService"].completeExam({
            examExecutionId: examRequest.id,
            result: 'NORMAL (Estável)',
            conductedAt: new Date().toISOString(),
            authorId: 'sys-clinic'
        });
        scenes.push({
            scene: 5,
            title: "✅ Execução Clínica",
            description: "Exame realizado e validado pelo Médico Coordenador. Aptidão restaurada.",
            id: completedExam.id,
            status: 'COMPLETED',
            timestamp: new Date().toISOString()
        });
        // Scene 6: eSocial & Billing
        scenes.push({
            scene: 6,
            title: "💰 Faturamento & Conformidade",
            description: "Evento S-2220 gerado. Custos operacionais integrados ao faturamento mensal do cliente.",
            timestamp: new Date().toISOString()
        });
        return {
            movieTitle: "Caso: A Mutação do Risco (Janeiro/2026)",
            trabalhador: employeeId,
            scenes,
            summary: {
                totalSteps: scenes.length,
                status: 'COMPLETED',
                legalDefenseReady: true
            }
        };
    },
    /**
     * [Phase 55] The Resilience Movie: Inaptitude & Relocation.
     */ async runRelocationMovie (employeeId, authorId) {
        const scenes = [];
        // Scene 0: Cleanup & Setup
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].examExecution.deleteMany({
            where: {
                employeeId
            }
        });
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].employmentHistory.deleteMany({
            where: {
                employeeId
            }
        });
        // Ensure Worker Infrastructure (Mock persistence safety)
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].postoTrabalho.upsert({
            where: {
                id: 'posto-id'
            },
            create: {
                id: 'posto-id',
                name: 'Posto de Teste',
                riscos: []
            },
            update: {}
        });
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].riskExposure.deleteMany({
            where: {
                postoTrabalhoId: 'posto-id'
            }
        });
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].riskExposure.create({
            data: {
                id: 're-1',
                postoTrabalhoId: 'posto-id',
                riskId: 'r1',
                severity: 4,
                probability: 4
            }
        });
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].ghe.upsert({
            where: {
                id: 'ghe-id'
            },
            create: {
                id: 'ghe-id',
                name: 'GHE Operacional',
                compositions: []
            },
            update: {}
        });
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].gHEComposition.deleteMany({
            where: {
                gheId: 'ghe-id'
            }
        });
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].gHEComposition.create({
            data: {
                gheId: 'ghe-id',
                postoId: 'posto-id',
                cargoId: 'c1'
            }
        });
        // Ensure worker has an active history in the starting GHE (GHE Operacional)
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].employmentHistory.create({
            data: {
                employeeId,
                unidadeId: 'unidade-id',
                postoId: 'posto-id',
                cargoId: 'c1',
                gheId: 'ghe-id',
                startDate: new Date(),
                endDate: null,
                authorId: 'sys-setup'
            }
        });
        // Scene 00: Infrastructure Setup (Relocation Target)
        // ... (continues with posto-admin setup)
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].cargo.upsert({
            where: {
                id: 'cargo-admin'
            },
            create: {
                id: 'cargo-admin',
                name: 'Auxiliar Administrativo',
                riscos: []
            },
            update: {}
        });
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].ghe.upsert({
            where: {
                id: 'ghe-admin'
            },
            create: {
                id: 'ghe-admin',
                name: 'GHE Administrativo',
                compositions: []
            },
            update: {}
        });
        // Link compositions for ghe-admin
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].gHEComposition.deleteMany({
            where: {
                gheId: 'ghe-admin'
            }
        });
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].gHEComposition.create({
            data: {
                gheId: 'ghe-admin',
                postoId: 'posto-admin',
                cargoId: 'cargo-admin'
            }
        });
        // Scene 1: Periodic Exam
        scenes.push({
            scene: 1,
            title: "🩺 Exame Periódico",
            description: "João realiza a Audiometria anual de rotina.",
            timestamp: new Date().toISOString()
        });
        const examRequest = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$operational$2f$exam$2d$execution$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ExamExecutionService"].requestExam({
            employeeId,
            examCode: 'EXAM-AUDI-01',
            origin: 'PERIODIC_RESTRICTION_MOVIE',
            authorId
        });
        // Scene 2: Critical Result
        const inaptExam = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$operational$2f$exam$2d$execution$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ExamExecutionService"].completeExam({
            examExecutionId: examRequest.id,
            result: 'INAPTO (Perda Auditiva Severa Detectada)',
            conductedAt: new Date().toISOString(),
            authorId: 'sys-clinic'
        });
        scenes.push({
            scene: 2,
            title: "🚫 Inaptidão Detectada",
            description: "O resultado indica restrição total ao agente Ruído. João é marcado como INAPTO.",
            id: inaptExam.id,
            status: 'INAPTO',
            timestamp: new Date().toISOString()
        });
        // Scene 3: Intelligent Relocation
        await new Promise((r)=>setTimeout(r, 100)); // Ensure scene separation in timestamps
        scenes.push({
            scene: 3,
            title: "🔄 Realocação Inteligente",
            description: "O SESMT identifica um posto Administrativo (Sem Ruído) para realocação imediata.",
            timestamp: new Date().toISOString()
        });
        // Change GHE in Mock History
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].employmentHistory.updateMany({
            where: {
                employeeId,
                endDate: null
            },
            data: {
                endDate: new Date()
            }
        });
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].employmentHistory.create({
            data: {
                employeeId,
                unidadeId: 'unidade-id',
                postoId: 'posto-admin',
                cargoId: 'cargo-admin',
                gheId: 'ghe-admin',
                startDate: new Date(),
                endDate: null,
                authorId
            }
        });
        // Scene 4: Continuity ASO (Mudança de Função)
        const relocationAso = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$operational$2f$execution$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ExecutionService"].executeASO({
            employeeId,
            asoType: 'MUDANCA_FUNCAO',
            eventDate: new Date().toISOString(),
            authorId,
            metadata: {
                result: 'APTO',
                observation: 'Trabalhador realocado para área administrativa devido a restrição técnica ao ruído.'
            }
        });
        scenes.push({
            scene: 4,
            title: "📄 ASO de Mudança de Função",
            description: "Novo ASO emitido para o GHE Administrativo. João está APTO para as novas atribuições.",
            id: relocationAso.id,
            status: 'APTO',
            timestamp: new Date().toISOString()
        });
        // Scene 5: Context Restoration
        scenes.push({
            scene: 5,
            title: "✅ Continuidade Operacional",
            description: "No novo contexto (Sem Ruído), a conformidade é reestabelecida e o risco jurídico mitigado.",
            timestamp: new Date().toISOString()
        });
        return {
            movieTitle: "Resiliência: Da Inaptidão à Continuidade",
            trabalhador: employeeId,
            scenes,
            summary: {
                status: 'RESOLVED',
                actionTaken: 'Structural Relocation',
                legalSafety: 'High'
            }
        };
    },
    async runEpiMitigationMovie (employeeId, authorId) {
        console.log('🎬 [SimulationService] Starting EPI Mitigation Movie...');
        const scenes = [];
        // Scene 0: Cleanup & Setup
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].examExecution.deleteMany({
            where: {
                employeeId
            }
        });
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].operationalEvent.deleteMany({
            where: {
                employeeId,
                type: 'EPI_DELIVERY'
            }
        });
        // Ensure starting state (GHE Operacional with Noise)
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].employmentHistory.deleteMany({
            where: {
                employeeId
            }
        });
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].employmentHistory.create({
            data: {
                employeeId,
                unidadeId: 'unidade-id',
                postoId: 'posto-id',
                cargoId: 'c1',
                gheId: 'ghe-id',
                startDate: new Date(),
                endDate: null,
                authorId: 'sys-setup'
            }
        });
        // Scene 1: Baseline Gap
        scenes.push({
            scene: 1,
            title: "🔍 GAP de Proteção Inicial",
            description: "João está exposto a ruído (92 dB), mas sua última entrega de EPI venceu. PCMSO exige Audiometria Anual imediata.",
            timestamp: new Date().toISOString()
        });
        // Scene 2: Proactive EPI Delivery (Copilot Action)
        const epiDelivery = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$operational$2f$execution$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ExecutionService"].deliverEPI({
            employeeId,
            epiId: 'epi-plug-01',
            deliveryDate: new Date().toISOString(),
            authorId
        });
        // Ensure catalog name matches keywords in PcmsoService
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].epiCatalog.upsert({
            where: {
                id: 'epi-plug-01'
            },
            create: {
                id: 'epi-plug-01',
                name: 'Protetor Auricular Plug',
                ca: 'CA-54321',
                protectionType: 'Auditivo'
            },
            update: {
                name: 'Protetor Auricular Plug'
            }
        });
        scenes.push({
            scene: 2,
            title: "🛡️ Entrega Técnica de EPI",
            description: "O sistema identifica o GAP e solicita entrega de Protetor Auricular de alta atenuação (20dB).",
            id: epiDelivery.id,
            timestamp: new Date().toISOString()
        });
        // Scene 3: Digital Signature & Verification
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].operationalEvent.update({
            where: {
                id: epiDelivery.id
            },
            data: {
                metadata: {
                    ...epiDelivery.metadata,
                    signatureHash: 'sha256-verified-mitigation-proof',
                    confirmedAt: new Date().toISOString(),
                    validUntil: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString()
                },
                status: 'COMPLETED'
            }
        });
        scenes.push({
            scene: 3,
            title: "✍️ Assinatura e Eficácia",
            description: "João confirma o recebimento e treinamento. A proteção é juridicamente comprovada.",
            timestamp: new Date().toISOString()
        });
        // Scene 4: PCMSO Optimization
        scenes.push({
            scene: 4,
            title: "📉 Otimização do PCMSO",
            description: "Com a mitigação comprovada, o risco residual é reduzido. A Audiometria passa para periodicidade bienal (24 meses).",
            timestamp: new Date().toISOString()
        });
        // 4. Audit: Proving Judicial Defense
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$audit$2f$audit$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["AuditService"].logAction({
            authorId,
            category: 'COMPLIANCE',
            action: 'RISK_MITIGATED',
            entityType: 'Employee',
            entityId: employeeId,
            metadata: {
                risk: 'Ruído',
                agent: '92 dB(A)',
                epi: 'Protetor Auricular tipo Plug',
                mitigationFactor: '20 dB(A)',
                legalBasis: [
                    'NR-07',
                    'NR-01'
                ],
                defenseReady: true
            }
        });
        console.log('🎬 [SimulationService] Movie Finished: Risk Mitigated Successfully.');
        return {
            movieTitle: "Proteção: A Inteligência que Mitiga Riscos",
            trabalhador: employeeId,
            scenes,
            summary: {
                status: "PROTECTED",
                mitigationLevel: "HIGH",
                legalSafety: "Optimized"
            }
        };
    },
    async runEpiFailureMovie (employeeId, authorId) {
        console.log('🎬 [SimulationService] Starting EPI Failure (Punitive) Movie...');
        const scenes = [];
        // Scene 0: Cleanup
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].examExecution.deleteMany({
            where: {
                employeeId
            }
        });
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].epiDelivery.deleteMany({
            where: {
                employeeId
            }
        });
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].operationalEvent.deleteMany({
            where: {
                employeeId,
                type: 'EPI_DELIVERY'
            }
        });
        // Scene 1: CA Vencido (Scenario A)
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].epiCatalog.upsert({
            where: {
                id: 'epi-failed-01'
            },
            create: {
                id: 'epi-failed-01',
                name: 'Protetor Auricular Com CA Vencido',
                ca: 'CA-OLD',
                status: 'EXPIRED'
            },
            update: {
                status: 'EXPIRED'
            }
        });
        const deliveryA = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$operational$2f$execution$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ExecutionService"].deliverEPI({
            employeeId,
            epiId: 'epi-failed-01',
            deliveryDate: new Date().toISOString(),
            authorId
        });
        scenes.push({
            scene: 1,
            title: "🔴 CENÁRIO A: CA Vencido",
            description: "EPI entregue, mas CA está vencido há 4 meses. O sistema invalida a proteção automaticamente.",
            status: "INAPTO (Risco não controlado)",
            timestamp: new Date().toISOString()
        });
        // Scene 2: EPI Não Entregue (Scenario B)
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].epiDelivery.deleteMany({
            where: {
                employeeId
            }
        });
        scenes.push({
            scene: 2,
            title: "🔴 CENÁRIO B: EPI Não Entregue",
            description: "Omissão operacional detectada. Nenhuma entrega registrada para risco crítico de ruído.",
            status: "GAP GRAVE",
            timestamp: new Date().toISOString()
        });
        // Scene 3: EPI Entregue, Sem Aceite (Scenario C)
        const deliveryC = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$operational$2f$execution$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ExecutionService"].deliverEPI({
            employeeId,
            epiId: 'epi-plug-01',
            deliveryDate: new Date().toISOString(),
            authorId
        });
        // Remove signature to simulate Scenario C
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].epiDelivery.updateMany({
            where: {
                employeeId
            },
            data: {
                signatureData: null,
                signatureHash: null
            }
        });
        scenes.push({
            scene: 3,
            title: "🔴 CENÁRIO C: Entrega sem Aceite",
            description: "EPI entregue fisicamente, mas trabalhador recusou assinatura digital. Fragilidade jurídica detectada.",
            status: "INAPTO (Falta de aceite)",
            timestamp: new Date().toISOString()
        });
        // Scene 4: Automated Narrative (Copilot)
        scenes.push({
            scene: 4,
            title: "⚖️ Veredito Técnico",
            description: "O sistema trava a aptidão para proteger o trabalhador e o CNPJ. PCMSO exige exames imediatos.",
            result: "PUNITIVA AUTOMÁTICA",
            timestamp: new Date().toISOString()
        });
        return {
            movieTitle: "Falha de EPI: A Virada Punitiva",
            trabalhador: employeeId,
            scenes,
            summary: {
                legalExposure: "CRITICAL",
                complianceStatus: "NON_CONFORMING",
                recommendedAction: "Technical Regularization"
            }
        };
    },
    async runEpiRegularizationMovie (employeeId, authorId) {
        console.log('🎬 [SimulationService] Starting EPI Regularization Movie...');
        const scenes = [];
        // Scene 1: Regularização Parcial (Scenario B) - Fails
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].epiCatalog.upsert({
            where: {
                id: 'epi-failed-02'
            },
            create: {
                id: 'epi-failed-02',
                name: 'Protetor Auricular Incompatível',
                ca: 'CA-INVALID',
                status: 'EXPIRED'
            },
            update: {
                status: 'EXPIRED'
            }
        });
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$operational$2f$execution$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ExecutionService"].deliverEPI({
            employeeId,
            epiId: 'epi-failed-02',
            deliveryDate: new Date().toISOString(),
            authorId
        });
        scenes.push({
            scene: 1,
            title: "🟡 ATO 1: Tentativa de Regularização Parcial",
            description: "EPI entregue e assinado, mas o CA informado está expirado. O sistema recusa o 'desmonte' da inaptidão.",
            result: "INAPTO (Proteção Inválida)",
            timestamp: new Date().toISOString()
        });
        // Scene 2: Correção Técnica Correta (Scenario A) - Succeeds
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].epiCatalog.upsert({
            where: {
                id: 'epi-correct-01'
            },
            create: {
                id: 'epi-correct-01',
                name: 'Protetor Auricular Tipo Concha High-End',
                ca: 'CA-67890',
                status: 'VALID'
            },
            update: {
                status: 'VALID'
            }
        });
        const deliveryCorrect = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$operational$2f$execution$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ExecutionService"].deliverEPI({
            employeeId,
            epiId: 'epi-correct-01',
            deliveryDate: new Date().toISOString(),
            authorId
        });
        // Add digital signature to the delivery
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].operationalEvent.update({
            where: {
                id: deliveryCorrect.id
            },
            data: {
                metadata: {
                    ...deliveryCorrect.metadata,
                    signatureHash: 'sha256-perfect-defense-restored',
                    confirmedAt: new Date().toISOString()
                }
            }
        });
        // Also update epiDelivery table
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].epiDelivery.update({
            where: {
                id: deliveryCorrect.id
            },
            data: {
                signatureHash: 'sha256-perfect-defense-restored'
            }
        });
        scenes.push({
            scene: 2,
            title: "🟢 ATO 2: Regularização Técnica Completa",
            description: "EPI correto, CA válido e aceite digital coletado. O motor de conformidade reprocessa o GHE.",
            result: "APTO (Risco Mitigado)",
            timestamp: new Date().toISOString()
        });
        // Scene 3: Automatic Restoration
        scenes.push({
            scene: 3,
            title: "🔄 ATO 3: Restauração em Cadeia",
            description: "GHE (Critical -> Controlled). PCMSO (GAP -> Closed). ASO (Inapto -> Apto). Zero intervenção manual.",
            timestamp: new Date().toISOString()
        });
        return {
            movieTitle: "Regularização: A Inteligência que Desarma a Bomba",
            trabalhador: employeeId,
            scenes,
            summary: {
                status: "RESTORED",
                compliance: "FULL",
                legalBasis: "NR-06 / NR-01"
            }
        };
    },
    async runEpiAnticipationMovie (employeeId, authorId) {
        console.log('🎬 [SimulationService] Starting EPI Anticipation (Proactive) Movie...');
        const scenes = [];
        // Scene 1: Healthy Baseline
        const expiryDate = new Date();
        expiryDate.setDate(expiryDate.getDate() + 15); // Expiring in 15 days
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].epiCatalog.upsert({
            where: {
                id: 'epi-warning-01'
            },
            create: {
                id: 'epi-warning-01',
                name: 'Protetor Auricular Perto do Vencimento',
                ca: 'CA-ALMOST-GONE',
                status: 'VALID'
            },
            update: {
                status: 'VALID'
            }
        });
        const delivery = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$operational$2f$execution$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ExecutionService"].deliverEPI({
            employeeId,
            epiId: 'epi-warning-01',
            deliveryDate: new Date().toISOString(),
            authorId
        });
        // Add signature and set expiry to D+15
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].epiDelivery.update({
            where: {
                id: delivery.id
            },
            data: {
                expiryDate: expiryDate,
                signatureHash: 'sha256-preemptive-protection'
            }
        });
        scenes.push({
            scene: 1,
            title: "🟢 ATO 1: Baseline Saudável",
            description: "Trabalhador está protegido. Porém, o sistema detecta que o CA vence em 15 dias.",
            status: "APTO (Monitorado)",
            timestamp: new Date().toISOString()
        });
        // Scene 2: Proactive Alerting
        scenes.push({
            scene: 2,
            title: "💬 ATO 2: Alerta Inteligente (D-15)",
            description: "O Copilot emite notificações para a Clínica e o Colaborador. 'Solicite a troca para evitar bloqueios'.",
            timestamp: new Date().toISOString()
        });
        // Scene 3: Forecast of Failure
        scenes.push({
            scene: 3,
            title: "⏳ ATO 3: Previsão de Ruptura",
            description: "Se nenhuma ação for tomada até D-0, o GHE será reclassificado como CRÍTICO e a aptidão suspensa.",
            timestamp: new Date().toISOString()
        });
        return {
            movieTitle: "Antecipação: A Inteligência que Age Antes",
            trabalhador: employeeId,
            scenes,
            summary: {
                proactivity: "HIGH",
                preventionLevel: "Predictive",
                riskAvoidance: "Optimized"
            }
        };
    },
    async runFutureRiskMovie (empresaClienteId, authorId) {
        console.log('🎬 [SimulationService] Starting Corporate Future Risk Movie...');
        const scenes = [];
        // Scene 0: Cleanup & Setup Multi-Unit Environment
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].unidade.deleteMany({});
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].employee.deleteMany({});
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].employmentHistory.deleteMany({});
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].epiDelivery.deleteMany({});
        const unitMatriz = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].unidade.create({
            data: {
                name: 'Unidade Matriz',
                empresaClienteId
            }
        });
        const unitFilial = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].unidade.create({
            data: {
                name: 'Filial Norte',
                empresaClienteId
            }
        });
        // Scene 1: Healthy Baseline
        scenes.push({
            scene: 1,
            title: "🟢 ATO 1: Baseline de Conformidade",
            description: "Empresa opera em conformidade total. Mapa de calor 100% verde em todas as unidades.",
            timestamp: new Date().toISOString()
        });
        // Scene 2: The Silent Leak (Matriz) - EPIs expiring in 10 days
        const emp1 = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].employee.create({
            data: {
                name: 'Carlos Prevenção',
                empresaClienteId
            }
        });
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].employmentHistory.create({
            data: {
                employeeId: emp1.id,
                unidadeId: unitMatriz.id,
                gheId: 'ghe-id',
                startDate: new Date(),
                endDate: null,
                authorId
            }
        });
        const expiry10d = new Date();
        expiry10d.setDate(expiry10d.getDate() + 10);
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$operational$2f$execution$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ExecutionService"].deliverEPI({
            employeeId: emp1.id,
            epiId: 'epi-plug-01',
            deliveryDate: new Date().toISOString(),
            authorId
        });
        // Inject near-expiry delivery
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].epiDelivery.updateMany({
            where: {
                employeeId: emp1.id
            },
            data: {
                expiryDate: expiry10d,
                signatureHash: 'sha256-pre-signed'
            }
        });
        scenes.push({
            scene: 2,
            title: "🟡 ATO 2: O Vazamento Silencioso (Matriz)",
            description: "O sistema detecta que o lote de Protetores Auriculares da Matriz vence em 10 dias. Mapa de calor vira AMARELO.",
            timestamp: new Date().toISOString()
        });
        // Scene 3: The PCMSO Crash (Filial) - Immediate Gap
        const emp2 = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].employee.create({
            data: {
                name: 'Ana Gestão',
                empresaClienteId
            }
        });
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].employmentHistory.create({
            data: {
                employeeId: emp2.id,
                unidadeId: unitFilial.id,
                gheId: 'ghe-id',
                startDate: new Date(),
                endDate: null,
                authorId
            }
        });
        // No EPI delivered for Ana = RED GAP
        scenes.push({
            scene: 3,
            title: "🔴 ATO 3: Colapso PCMSO (Filial)",
            description: "Filial Norte registra novos trabalhadores sem entrega técnica de EPI. Risco de inaptidão imediata. Mapa de calor vira VERMELHO.",
            timestamp: new Date().toISOString()
        });
        // Scene 4: The Financial Outlook
        scenes.push({
            scene: 4,
            title: "📊 ATO 4: Visão Executiva (CFO)",
            description: "O painel quantifica: R$ 3.500 em regularização imediata evita R$ 22.000 em multas e paralisações.",
            result: "ROI Preditivo: 6.2x",
            timestamp: new Date().toISOString()
        });
        return {
            movieTitle: "Forecast: O Radar de Risco Corporativo",
            company: empresaClienteId,
            scenes,
            summary: {
                healthStatus: "CRITICAL",
                predictiveAlerts: 3,
                financialRisk: "HIGH"
            }
        };
    }
};
}),
"[project]/src/domains/operational/ecosystem.service.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "EcosystemService",
    ()=>EcosystemService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/prisma.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$operational$2f$riskForecast$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/domains/operational/riskForecast.service.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$operational$2f$simulation$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/domains/operational/simulation.service.ts [app-route] (ecmascript)");
;
;
;
const EcosystemService = {
    async getGlobalPulse () {
        console.log('📡 [EcosystemService] Calculating Global Pulse...');
        const companies = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].empresaCliente.findMany({});
        const clientHealth = [];
        let totalExposure = 0;
        let atRiskCount = 0;
        for (const company of companies){
            try {
                const forecast = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$operational$2f$riskForecast$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["RiskForecastService"].run(company.id);
                clientHealth.push({
                    companyId: company.id,
                    name: company.name || 'Empresa Sem Nome',
                    score: forecast.globalScore,
                    trend: forecast.trend,
                    exposure: forecast.financialImpact.nonComplianceRisk
                });
                totalExposure += forecast.financialImpact.nonComplianceRisk;
                if ([
                    'RED',
                    'CRITICAL',
                    'ORANGE',
                    'HIGH'
                ].includes(forecast.globalScore)) {
                    atRiskCount++;
                }
            } catch (error) {
                console.error(`[EcosystemService] Error processing company ${company.id}:`, error);
            }
        }
        // Calculate Global Ecosystem Score
        let ecosystemScore = 'STABLE';
        const riskRatio = companies.length > 0 ? atRiskCount / companies.length : 0;
        if (riskRatio > 0.5) ecosystemScore = 'CRITICAL';
        else if (riskRatio > 0.2) ecosystemScore = 'WARNING';
        else if (riskRatio > 0) ecosystemScore = 'ATTENTION';
        return {
            ecosystemScore,
            totalCompanies: companies.length,
            atRiskCompanies: atRiskCount,
            totalFinancialExposure: totalExposure,
            clientHealth
        };
    },
    async runNocMovie () {
        console.log('🎬 [EcosystemService] Starting NOC Movie...');
        // Clean environment
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].empresaCliente.deleteMany({});
        // 1. Create a "Green" company
        const c1 = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].empresaCliente.create({
            data: {
                name: 'Companhia Delta (Estável)'
            }
        });
        // (Base state in RiskForecast usually results in GREEN if no expiries)
        // 2. Create a "Yellow" company (Future Risk Movie Scenario)
        const c2 = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].empresaCliente.create({
            data: {
                name: 'Manufatura Beta (Alerta)'
            }
        });
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$operational$2f$simulation$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["SimulationService"].runFutureRiskMovie(c2.id, 'noc-sys');
        // 3. Create a "Red" company (Critical Gap)
        const c3 = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].empresaCliente.create({
            data: {
                name: 'Construção Alpha (Crítico)'
            }
        });
        // We'll simulate a critical state for C3 by adding an employee with noise but no EPI
        const unitRed = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].unidade.create({
            data: {
                name: 'Canteiro Central',
                empresaClienteId: c3.id
            }
        });
        const empRed = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].employee.create({
            data: {
                name: 'Ricardo Exposto',
                empresaClienteId: c3.id
            }
        });
        // Setup GHE Noise for C3
        const riskNoc = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].riskInventory.upsert({
            where: {
                id: 'risk-ruido-noc'
            },
            update: {
                agent: 'RUÍDO 100dB',
                type: 'FISICO'
            },
            create: {
                id: 'risk-ruido-noc',
                agent: 'RUÍDO 100dB',
                type: 'FISICO'
            }
        });
        const postoNoc = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].postoTrabalho.create({
            data: {
                name: 'Área de Britagem',
                empresaClienteId: c3.id
            }
        });
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].riskExposure.create({
            data: {
                postoTrabalhoId: postoNoc.id,
                riskId: riskNoc.id,
                severity: 5,
                probability: 5
            }
        });
        const gheNoc = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].ghe.create({
            data: {
                name: 'Operação Britadeira',
                empresaClienteId: c3.id
            }
        });
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].gHEComposition.create({
            data: {
                gheId: gheNoc.id,
                postoId: postoNoc.id,
                cargoId: 'cargo-1'
            }
        });
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].employmentHistory.create({
            data: {
                employeeId: empRed.id,
                unidadeId: unitRed.id,
                gheId: gheNoc.id,
                startDate: new Date(),
                endDate: null,
                authorId: 'noc-sys'
            }
        });
        return {
            success: true,
            companies: [
                c1.id,
                c2.id,
                c3.id
            ]
        };
    }
};
}),
"[project]/src/app/api/operational/simulations/noc-pulse/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$operational$2f$ecosystem$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/domains/operational/ecosystem.service.ts [app-route] (ecmascript)");
;
;
async function POST() {
    try {
        const result = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$operational$2f$ecosystem$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["EcosystemService"].runNocMovie();
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(result);
    } catch (error) {
        console.error('[NocMovieAPI] Error:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: error.message
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__1d3fc8d5._.js.map