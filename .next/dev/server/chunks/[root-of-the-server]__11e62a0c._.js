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
"[project]/src/domains/copilot/actions/action.registry.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ActionRegistry",
    ()=>ActionRegistry,
    "executeAction",
    ()=>executeAction,
    "registerAction",
    ()=>registerAction
]);
const ActionRegistry = {};
function registerAction(type, handler) {
    ActionRegistry[type] = handler;
}
async function executeAction(type, action, context) {
    const handler = ActionRegistry[type];
    if (!handler) {
        throw new Error(`Action type '${type}' not registered.`);
    }
    // [Audit] Pre-execution log could go here
    console.log(`[ActionDispatcher] Executing ${type} by ${context.userId}`);
    const result = await handler(action, context);
    // [Audit] Post-execution log could go here
    return result;
}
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
"[project]/src/domains/copilot/actions/operational.actions.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "requestAsoRenewal",
    ()=>requestAsoRenewal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/prisma.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$copilot$2f$actions$2f$action$2e$registry$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/domains/copilot/actions/action.registry.ts [app-route] (ecmascript)");
;
;
async function requestAsoRenewal(action, context) {
    const { employeeId } = action.payload;
    if (!employeeId) throw new Error("Missing employeeId in payload");
    // 1. Create Operational Event
    const event = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].operationalEvent.create({
        data: {
            employeeId,
            type: 'REQUEST_ASO',
            status: 'PENDING',
            metadata: {
                origin: 'AI_COPILOT',
                requestedBy: context.userId
            },
            eventDate: new Date()
        }
    });
    // 2. [Optional] Create Audit Log
    await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].auditLog.create({
        data: {
            entityId: event.id,
            entityType: 'OperationalEvent',
            action: 'REQUEST_ASO_ai_assisted',
            authorId: context.userId,
            empresaClienteId: context.empresaClienteId,
            metadata: {
                actionLabel: action.label
            }
        }
    });
    return {
        success: true,
        message: "Solicitação de ASO enviada para a clínica.",
        eventId: event.id
    };
}
// Register
(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$copilot$2f$actions$2f$action$2e$registry$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["registerAction"])('REQUEST_ASO_RENEWAL', requestAsoRenewal);
}),
"[project]/src/domains/copilot/actions/safety.actions.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$copilot$2f$actions$2f$action$2e$registry$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/domains/copilot/actions/action.registry.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/prisma.ts [app-route] (ecmascript)");
;
;
/**
 * [Phase 51] Safety Actions Implementation
 */ // 1. REGISTER_EPI_DELIVERY
(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$copilot$2f$actions$2f$action$2e$registry$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["registerAction"])('REGISTER_EPI_DELIVERY', async (action, context)=>{
    const { employeeId, epiId, ca, quantity, reason } = action.payload;
    const { userId, empresaClienteId } = context;
    if (!employeeId || !ca) {
        throw new Error("Missing required payload fields: employeeId or ca");
    }
    // 1. Create Operational Event (The Trace)
    const event = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].operationalEvent.create({
        data: {
            empresaClienteId,
            employeeId,
            type: 'EPI_DELIVERY',
            status: 'COMPLETED',
            eventDate: new Date(),
            metadata: {
                epiId,
                ca,
                quantity: quantity || 1,
                reason: reason || 'Renovação Periódica',
                assistedBy: 'Apta Copilot'
            }
        }
    });
    // 2. Register Audit Log (Legal Defensibility)
    await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].auditLog.create({
        data: {
            empresaClienteId,
            userId,
            action: 'EPI_DELIVERY_ai_assisted',
            entityType: 'OperationalEvent',
            entityId: event.id,
            details: `Entrega de EPI registrada via Copilot. CA: ${ca}. Colaborador: ${employeeId}`,
            severity: 'INFO'
        }
    });
    // 3. Update Employee Record (Optional: In a real system, we might update a summary field)
    // For now, the existence of the event is the proof.
    return {
        eventId: event.id,
        message: `Entrega de EPI (CA: ${ca}) registrada com sucesso na ficha do colaborador.`
    };
});
// 2. SCHEDULE_COMPLEMENTARY_EXAM
(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$copilot$2f$actions$2f$action$2e$registry$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["registerAction"])('SCHEDULE_COMPLEMENTARY_EXAM', async (action, context)=>{
    const { employeeId, examId, examName, priority, reason } = action.payload;
    const { userId, empresaClienteId } = context;
    if (!employeeId || !examName) {
        throw new Error("Missing required payload fields: employeeId or examName");
    }
    // 1. Create Operational Event (The Request)
    const event = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].operationalEvent.create({
        data: {
            empresaClienteId,
            employeeId,
            type: 'EXAM_SCHEDULED',
            status: 'PENDING',
            eventDate: new Date(),
            metadata: {
                examId,
                examName,
                priority: priority || 'NORMAL',
                reason: reason || 'Monitoramento Periódico',
                assistedBy: 'Apta Copilot'
            }
        }
    });
    // 2. Register Audit Log
    await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].auditLog.create({
        data: {
            empresaClienteId,
            userId,
            action: 'EXAM_SCHEDULE_ai_assisted',
            entityType: 'OperationalEvent',
            entityId: event.id,
            details: `Exame complementar '${examName}' agendado via Copilot. Colaborador: ${employeeId}`,
            severity: 'INFO'
        }
    });
    return {
        eventId: event.id,
        message: `Exame '${examName}' foi solicitado e aguarda agendamento pela clínica.`
    };
});
// 3. CONFIRM_EPI_DELIVERY (Worker Self-Service)
(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$copilot$2f$actions$2f$action$2e$registry$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["registerAction"])('CONFIRM_EPI_DELIVERY', async (action, context)=>{
    const { eventId, signatureHash } = action.payload;
    const { userId, empresaClienteId } = context;
    if (!eventId) {
        throw new Error("Missing required payload fields: eventId");
    }
    // 1. Fetch and Validate Event
    const event = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].operationalEvent.findUnique({
        where: {
            id: eventId
        }
    });
    if (!event || event.type !== 'EPI_DELIVERY' || event.empresaClienteId !== empresaClienteId) {
        throw new Error("Evento de EPI não encontrado ou acesso negado.");
    }
    if (event.status === 'COMPLETED') {
        throw new Error("Este EPI já foi confirmado anteriormente.");
    }
    // 2. Update Event to COMPLETED
    const updatedEvent = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].operationalEvent.update({
        where: {
            id: eventId
        },
        data: {
            status: 'COMPLETED',
            eventDate: new Date(),
            metadata: {
                ...event.metadata,
                confirmedBy: userId,
                signatureHash: signatureHash || 'manual-confirm-portal',
                confirmedAt: new Date().toISOString()
            }
        }
    });
    // 3. Register Audit Log (Worker's Signature)
    await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].auditLog.create({
        data: {
            empresaClienteId,
            userId,
            action: 'EPI_CONFIRMATION_worker',
            entityType: 'OperationalEvent',
            entityId: eventId,
            details: `Trabalhador ${userId} assinou digitalmente o recebimento do EPI (Evento: ${eventId}).`,
            severity: 'INFO'
        }
    });
    return {
        success: true,
        message: "EPI confirmado e assinado com sucesso."
    };
});
// 4. REQUEST_COMPLEMENTARY_EXAM
(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$copilot$2f$actions$2f$action$2e$registry$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["registerAction"])('REQUEST_COMPLEMENTARY_EXAM', async (action, context)=>{
    const { employeeId, examCode, origin, asoId } = action.payload;
    const { userId, empresaClienteId } = context;
    if (!employeeId || !examCode) {
        throw new Error("Missing required payload fields: employeeId or examCode");
    }
    const { ExamExecutionService } = await __turbopack_context__.A("[project]/src/domains/operational/exam-execution.service.ts [app-route] (ecmascript, async loader)");
    const exam = await ExamExecutionService.requestExam({
        employeeId,
        examCode,
        asoId,
        origin: origin || 'AI_COPILOT',
        authorId: userId
    });
    return {
        success: true,
        message: `Solicitação do exame '${exam.examName}' (Código: ${examCode}) registrada com sucesso.`,
        examId: exam.id
    };
});
}),
"[project]/src/app/api/copilot/actions/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$copilot$2f$actions$2f$action$2e$registry$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/domains/copilot/actions/action.registry.ts [app-route] (ecmascript)");
// Register actions (ensure side-effects run)
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$copilot$2f$actions$2f$operational$2e$actions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/domains/copilot/actions/operational.actions.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$copilot$2f$actions$2f$safety$2e$actions$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/domains/copilot/actions/safety.actions.ts [app-route] (ecmascript)");
;
;
;
;
async function POST(req) {
    try {
        const body = await req.json();
        const { actionType, payload, context } = body;
        // [Security] In a real app, we extract userId from Session/JWT here.
        // For this Phase 50 simulation, we accept it from the body but validate presence.
        const userId = context?.userId || 'sys-unknown';
        const empresaClienteId = context?.empresaClienteId;
        if (!empresaClienteId) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'Missing Context: empresaClienteId'
            }, {
                status: 400
            });
        }
        if (!actionType) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'Missing actionType'
            }, {
                status: 400
            });
        }
        console.log(`[API] Executing Action: ${actionType} for User: ${userId}`);
        // Execute via Registry
        const result = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$copilot$2f$actions$2f$action$2e$registry$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["executeAction"])(actionType, {
            type: actionType,
            label: 'API Request',
            description: 'Triggered via API',
            payload,
            requiresConfirmation: true
        }, {
            userId,
            empresaClienteId
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            result
        });
    } catch (e) {
        console.error("[API] Action Failed:", e);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: e.message || 'Internal Server Error'
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__11e62a0c._.js.map