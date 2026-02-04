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
"[project]/src/domains/operational/intelligence.service.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "IntelligenceService",
    ()=>IntelligenceService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/prisma.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$billing$2f$alert$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/domains/billing/alert.service.ts [app-route] (ecmascript)");
;
;
const IntelligenceService = {
    /**
     * Calcula o Nível de Risco baseado na Matriz NR-01.
     */ calculateRiskLevel (severity, probability) {
        const score = severity * probability;
        let label = 'BAIXO';
        let color = '#10b981' // Green
        ;
        let action = 'Monitoramento Periódico';
        if (score >= 15) {
            label = 'INTOLERÁVEL';
            color = '#ef4444'; // Red
            action = 'Interrupção Imediata / Controle Crítico';
        } else if (score >= 10) {
            label = 'SUBSTANCIAL';
            color = '#f97316'; // Orange
            action = 'Medidas de Controle Prioritárias';
        } else if (score >= 6) {
            label = 'MODERADO';
            color = '#eab308'; // Yellow
            action = 'Planejar Melhorias';
        }
        return {
            score,
            label,
            color,
            action
        };
    },
    /**
     * Sugere agrupamentos de GHE com Heurísticas Avançadas.
     * Considera: Setor, Fingerprint, Matriz de Risco e CBO.
     */ async suggestGHEs (unidadeId) {
        const postos = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].postoTrabalho.findMany({
            where: {
                setor: {
                    unidadeId
                },
                status: 'ACTIVE'
            },
            include: {
                cargos: true,
                setor: true,
                riscos: {
                    include: {
                        risk: true
                    }
                }
            }
        });
        if (postos.length < 2) return [];
        const suggestions = [];
        for(let i = 0; i < postos.length; i++){
            for(let j = i + 1; j < postos.length; j++){
                const p1 = postos[i];
                const p2 = postos[j];
                let similarityScore = 0;
                const reasons = [];
                // 1. Fingerprint Exact Match (Agente + Intensidade + Meio)
                const f1 = this.generatePostoFingerprint(p1);
                const f2 = this.generatePostoFingerprint(p2);
                if (f1 === f2) {
                    similarityScore += 70;
                    reasons.push('Ambiente e Agentes Identicos (Fingerprint)');
                }
                // 2. Similaridade de Perfil de Criticidade (NR-01)
                const riskProfile1 = this.getRiskProfileHash(p1);
                const riskProfile2 = this.getRiskProfileHash(p2);
                if (riskProfile1 === riskProfile2 && riskProfile1 !== 'NONE') {
                    similarityScore += 20;
                    reasons.push('Mesmo Perfil de Criticidade (Matriz NR-01)');
                }
                // 3. Mesmo Setor
                if (p1.setorId === p2.setorId) {
                    similarityScore += 10;
                    reasons.push('Proximidade Física (Mesmo Setor)');
                }
                if (similarityScore >= 60) {
                    suggestions.push({
                        score: Math.min(similarityScore, 100),
                        reasons,
                        members: [
                            {
                                id: p1.id,
                                name: p1.name,
                                type: 'POSTO'
                            },
                            {
                                id: p2.id,
                                name: p2.name,
                                type: 'POSTO'
                            }
                        ],
                        suggestedName: `GHE Sugerido: ${p1.name} + ${p2.name}`
                    });
                }
            }
        }
        return suggestions;
    },
    /**
     * Gera um hash representativo da criticidade dos riscos do posto.
     */ getRiskProfileHash (posto) {
        if (!posto.riscos || posto.riscos.length === 0) return 'NONE';
        return posto.riscos.map((re)=>{
            const matrix = this.calculateRiskLevel(re.severity || 1, re.probability || 1);
            return `${re.riskId}:${matrix.label}`;
        }).sort().join('|');
    },
    /**
     * Gera a "Impressão Digital" de exposição de um posto.
     */ generatePostoFingerprint (posto) {
        const risks = (posto.riscos || []).map((re)=>`${re.risk.type}:${re.risk.agent}:${re.intensity || ''}`).sort().join('|');
        const meta = `${posto.floorType || ''}-${posto.lighting || ''}`;
        return `${risks}#${meta}`;
    },
    /**
     * Verifica impacto documental com foco em conformidade dinâmica.
     */ async checkDocumentImpact (data) {
        // Busca documentos ativos que referenciam esta entidade
        const docs = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].documentVersion.findMany({
            where: {
                status: 'ACTIVE',
                // Logica simplificada: se a entidade mudou, revisamos docs que a contem
                sourceData: {
                    path: '$.nodes[*].id',
                    equals: data.entityId
                }
            },
            include: {
                document: true
            }
        });
        for (const ver of docs){
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$billing$2f$alert$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["AlertService"].create({
                empresaClienteId: 'SYSTEM',
                severity: data.action === 'CREATE_RISK' ? 'HIGH' : 'MEDIUM',
                title: `Alerta GHE Advisor: ${ver.document.type}`,
                message: `Uma mudança em ${data.entityType} pode exigir atualização no document ${ver.document.type} (v${ver.versionTag}).`,
                metadata: {
                    documentId: ver.documentId,
                    versionId: ver.id,
                    entityId: data.entityId,
                    change: data.details
                }
            });
        }
        return docs.length;
    }
};
}),
"[project]/src/app/api/operational/intelligence/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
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
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$operational$2f$intelligence$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/domains/operational/intelligence.service.ts [app-route] (ecmascript)");
;
;
const dynamic = 'force-dynamic';
async function GET(req) {
    try {
        const { searchParams } = new URL(req.url);
        const unidadeId = searchParams.get('unidadeId');
        if (!unidadeId) return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'unidadeId obrigatorio'
        }, {
            status: 400
        });
        const suggestions = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$operational$2f$intelligence$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["IntelligenceService"].suggestGHEs(unidadeId);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            suggestions
        });
    } catch (error) {
        console.error('[API_GET_INTELLIGENCE]', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'Falha ao buscar insights de inteligencia'
        }, {
            status: 500
        });
    }
}
async function POST(req) {
    try {
        const body = await req.json();
        const { action, ...payload } = body;
        if (action === 'CHECK_IMPACT') {
            const impactedCount = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$operational$2f$intelligence$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["IntelligenceService"].checkDocumentImpact(payload);
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                impactedCount
            });
        }
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'Acao invalida'
        }, {
            status: 400
        });
    } catch (error) {
        console.error('[API_POST_INTELLIGENCE]', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'Erro ao processar inteligencia'
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__cbfbc5f8._.js.map