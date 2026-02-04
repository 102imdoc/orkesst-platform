module.exports = [
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[project]/src/app/layout.tsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/src/app/layout.tsx [app-rsc] (ecmascript)"));
}),
"[project]/src/app/colaborador/layout.tsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/src/app/colaborador/layout.tsx [app-rsc] (ecmascript)"));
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
"[project]/src/domains/authorization/policy.map.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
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
"[project]/src/domains/authorization/access.service.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AccessService",
    ()=>AccessService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/prisma.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$authorization$2f$policy$2e$map$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/domains/authorization/policy.map.ts [app-rsc] (ecmascript)");
;
;
const AccessService = {
    /**
     * Valida se um usuário pode realizar uma ação em um recurso dentro de um escopo.
     */ async validateAccess (input) {
        // 1. Resolver Membership do Usuário no Tenant
        const membership = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].tenantMembership.findUnique({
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
        const allowedActions = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$authorization$2f$policy$2e$map$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["POLICY_MAP"][role] || [];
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
            const user = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].user.findUnique({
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
        const membership = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].tenantMembership.findUnique({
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
            const companies = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].empresaCliente.findMany({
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
        // 5. Documentos Relacionados (PGR/PCMSO da Unidade)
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
"[project]/src/domains/billing/alert.service.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AlertService",
    ()=>AlertService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/prisma.ts [app-rsc] (ecmascript)");
;
const AlertService = {
    create: async (input)=>{
        return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].alert.create({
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
        return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].alert.update({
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
"[project]/src/domains/operational/cat.service.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CatService",
    ()=>CatService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/prisma.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$audit$2f$audit$2e$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/domains/audit/audit.service.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$billing$2f$alert$2e$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/domains/billing/alert.service.ts [app-rsc] (ecmascript)");
;
;
;
const CatService = {
    /**
     * Registra uma nova CAT (Comunicação de Acidente de Trabalho).
     */ async registerCat (data) {
        // 1. Criar o registro da lesão/acidente
        const injury = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].occupationInjury.create({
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
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].occupationInjury.update({
            where: {
                id: injury.id
            },
            data: {
                catNumber
            }
        });
        // 3. Registrar Evento Operacional para Rastreabilidade
        const event = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].operationalEvent.create({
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
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$billing$2f$alert$2e$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["AlertService"].create({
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
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$audit$2f$audit$2e$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["AuditService"].logAction({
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
        return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].occupationInjury.findMany({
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
"[project]/src/domains/operational/pcmso.service.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "PcmsoService",
    ()=>PcmsoService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/prisma.ts [app-rsc] (ecmascript)");
;
const PcmsoService = {
    /**
     * Identifica os exames obrigatórios para um colaborador.
     */ async getRequiredExamsByGhe (gheId) {
        // No mundo real, isso buscaria na matriz PCMSO vinculada ao GHE.
        // Aqui, extrapolamos as exigências com base nos riscos mapeados no GHE.
        const ghe = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].gHE.findUnique({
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
        const employee = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].employee.findUnique({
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
"[project]/src/domains/operational/execution.service.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ExecutionService",
    ()=>ExecutionService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/prisma.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$audit$2f$audit$2e$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/domains/audit/audit.service.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$billing$2f$alert$2e$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/domains/billing/alert.service.ts [app-rsc] (ecmascript)");
;
;
;
const ExecutionService = {
    /**
     * Executa um ASO (Atestado de Saúde Ocupacional).
     * Pipeline: Validação -> Derivação -> Evento -> Consumo -> Sentinela.
     */ async executeASO (data) {
        // 1. Validação Estrutural
        const employee = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].employee.findUnique({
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
        const event = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].operationalEvent.create({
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
        const asoService = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].servicoCatalogo.findFirst({
            where: {
                internalCode: 'ASO_BASE'
            }
        });
        if (asoService) {
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].eventConsumption.create({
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
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$audit$2f$audit$2e$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["AuditService"].logAction({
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
        const event = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].operationalEvent.create({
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
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$audit$2f$audit$2e$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["AuditService"].logAction({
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
        const event = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].operationalEvent.create({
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
        const event = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].operationalEvent.create({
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
        const docs = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].document.findMany({
            where: {
                targetId: data.entityId,
                status: 'ACTIVE'
            }
        });
        for (const doc of docs){
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$billing$2f$alert$2e$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["AlertService"].create({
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
        return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].operationalEvent.findMany({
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
        const event = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].operationalEvent.create({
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
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$billing$2f$alert$2e$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["AlertService"].create({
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
"[project]/src/domains/audit/decision-trace.service.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DecisionTraceService",
    ()=>DecisionTraceService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/prisma.ts [app-rsc] (ecmascript)");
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
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].auditLog.create({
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
        return await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].auditLog.findMany({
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
"[project]/src/domains/ai/ingestion/vector-store.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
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
"[project]/src/domains/ai/services/rag.service.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "RAGService",
    ()=>RAGService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$ai$2f$ingestion$2f$vector$2d$store$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/domains/ai/ingestion/vector-store.ts [app-rsc] (ecmascript)");
;
const RAGService = {
    /**
     * Retrieves context and generates an answer (Simulated LLM).
     */ async ask (query, contextId) {
        console.log(`[RAGService] Processing query: "${query}"`);
        // 1. Retrieve Context
        const docs = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$ai$2f$ingestion$2f$vector$2d$store$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["GlobalVectorStore"].search(query);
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
"[project]/src/domains/operational/causal-analysis.service.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CausalAnalysisService",
    ()=>CausalAnalysisService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$audit$2f$audit$2e$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/domains/audit/audit.service.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$audit$2f$decision$2d$trace$2e$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/domains/audit/decision-trace.service.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$ai$2f$services$2f$rag$2e$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/domains/ai/services/rag.service.ts [app-rsc] (ecmascript)");
;
;
;
const CausalAnalysisService = {
    /**
     * Identifica lacunas (Gaps) entre riscos ativos e proteções (EPI/Médico).
     */ async analyzeComplianceGaps (employeeId, authorId) {
        // 1. Obter o Dossiê Forense (A base de dados unificada)
        const dossier = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$audit$2f$audit$2e$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["AuditService"].buildSSTComplianceDossier(employeeId, authorId);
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
                const ragResult = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$ai$2f$services$2f$rag$2e$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["RAGService"].ask(query);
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
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$audit$2f$decision$2d$trace$2e$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["DecisionTraceService"].captureTrace(employeeId, authorId, {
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
"[project]/src/app/operational/employees/[id]/services/getEmployeeDashboard.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getEmployeeDashboard",
    ()=>getEmployeeDashboard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/prisma.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$audit$2f$audit$2e$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/domains/audit/audit.service.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$operational$2f$cat$2e$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/domains/operational/cat.service.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$operational$2f$pcmso$2e$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/domains/operational/pcmso.service.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$operational$2f$execution$2e$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/domains/operational/execution.service.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$authorization$2f$access$2e$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/domains/authorization/access.service.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$operational$2f$causal$2d$analysis$2e$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/domains/operational/causal-analysis.service.ts [app-rsc] (ecmascript)");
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
        const access = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$authorization$2f$access$2e$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["AccessService"].validateAccess({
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
        console.log('[getEmployeeDashboard] 1. AuditService.buildSSTComplianceDossier...');
        const dossier = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$audit$2f$audit$2e$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["AuditService"].buildSSTComplianceDossier(employeeId, context.userId);
        console.log('[getEmployeeDashboard] 1. SUCCESS');
        // 2. Dados Extras: CATs e Histórico de Eventos Detalhado
        console.log('[getEmployeeDashboard] 2. CatService & ExecutionService...');
        const injuries = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$operational$2f$cat$2e$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["CatService"].getEmployeeInjuries(employeeId);
        const events = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$operational$2f$execution$2e$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ExecutionService"].getEmployeeHistory(employeeId);
        console.log('[getEmployeeDashboard] 2. SUCCESS');
        // 3. Heurísticas de Regularidade
        const lastAso = events.find((e)=>e.type === 'ASO');
        const asoStatus = !lastAso ? 'PENDING' : new Date(lastAso.eventDate).getTime() + 365 * 24 * 60 * 60 * 1000 < Date.now() ? 'EXPIRED' : 'VALID';
        // 3.5. Análise Causal & RAG
        console.log('[getEmployeeDashboard] 3.5. Causal Intelligence...');
        const analysis = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$operational$2f$causal$2d$analysis$2e$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["CausalAnalysisService"].analyzeComplianceGaps(employeeId, context.userId);
        // 4. Formatação para as 10 camadas
        console.log('[getEmployeeDashboard] 4. Formatting response...');
        const exams = dossier.employee.activeGheId ? await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$operational$2f$pcmso$2e$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PcmsoService"].getRequiredExamsByGhe(dossier.employee.activeGheId) : [];
        console.log('[getEmployeeDashboard] PcmsoService SUCCESS');
        return {
            employee: dossier.employee,
            id: employeeId,
            events: events,
            health: {
                asoStatus: asoStatus,
                lastAsoDate: lastAso?.eventDate || null,
                exams: exams
            },
            status: {
                aso: asoStatus,
                exams: lastAso ? 'OK' : 'PENDING',
                epis: dossier.evidence.epis.length > 0 ? 'OK' : 'GAP',
                docs: dossier.legalAssets.length > 0 ? 'OK' : 'EMPTY',
                trainings: 'OK' // Mock por enquanto
            },
            alerts: [
                ...asoStatus !== 'VALID' ? [
                    {
                        severity: 'CRITICAL',
                        label: 'ASO Vencido ou Inexistente',
                        origin: 'PCMSO'
                    }
                ] : [],
                ...dossier.evidence.epis.length === 0 ? [
                    {
                        severity: 'HIGH',
                        label: 'EPI Obrigatório não registrado',
                        origin: 'NR-06'
                    }
                ] : []
            ],
            structure: dossier.timeline[0] || null,
            risks: dossier.timeline[0]?.risks || [],
            evidence: dossier.evidence,
            documents: dossier.legalAssets,
            esocial: {
                s2240: 'SYNCED',
                s2220: lastAso ? 'SYNCED' : 'PENDING'
            },
            safety: {
                epiCompliance: dossier.evidence.epis.length > 0 ? 'OK' : 'GAP'
            },
            timeline: events.map((e)=>({
                    id: e.id,
                    type: e.type,
                    date: e.eventDate,
                    status: e.status,
                    description: e.metadata?.description || e.type
                })),
            aiInsights: 'aiInsights' in analysis ? analysis.aiInsights : [],
            insights: await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].iAInsight.findMany({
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
"[project]/src/app/operational/employees/[id]/services/getEmployeePortalData.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getEmployeePortalData",
    ()=>getEmployeePortalData
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$authorization$2f$access$2e$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/domains/authorization/access.service.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$operational$2f$employees$2f5b$id$5d2f$services$2f$getEmployeeDashboard$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/operational/employees/[id]/services/getEmployeeDashboard.ts [app-rsc] (ecmascript)");
;
;
async function getEmployeePortalData(employeeId, context) {
    try {
        // 1. Validar Acesso Nível 3 (SELF_VIEW)
        const access = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domains$2f$authorization$2f$access$2e$service$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["AccessService"].validateAccess({
            userId: context.userId,
            tenantId: context.tenantId,
            action: 'EMPLOYEE_SELF_VIEW',
            resource: 'EMPLOYEE',
            context: {
                employeeId
            }
        });
        if (!access.allowed) {
            throw new Error(`Acesso Negado: ${access.reason}`);
        }
        // 2. Reutilizar a lógica de consolidação técnica, mas filtrada/limitada se necessário
        // (getEmployeeDashboard já faz a pesada carga de Audit, Cat, Execution)
        const data = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$operational$2f$employees$2f5b$id$5d2f$services$2f$getEmployeeDashboard$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getEmployeeDashboard"])(employeeId, context);
        return {
            ...data,
            // Podemos ocultar campos administrativos se necessário aqui
            isSelfView: true
        };
    } catch (error) {
        console.error('[Employee Portal Service Error]:', error);
        throw error;
    }
}
}),
"[project]/src/app/colaborador/page.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ColaboradorPortal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$check$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldCheck$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/shield-check.js [app-rsc] (ecmascript) <export default as ShieldCheck>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/file-text.js [app-rsc] (ecmascript) <export default as FileText>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$graduation$2d$cap$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__GraduationCap$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/graduation-cap.js [app-rsc] (ecmascript) <export default as GraduationCap>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/map-pin.js [app-rsc] (ecmascript) <export default as MapPin>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bell$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Bell$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/bell.js [app-rsc] (ecmascript) <export default as Bell>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$alert$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertTriangle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/triangle-alert.js [app-rsc] (ecmascript) <export default as AlertTriangle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$operational$2f$employees$2f5b$id$5d2f$services$2f$getEmployeePortalData$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/operational/employees/[id]/services/getEmployeePortalData.ts [app-rsc] (ecmascript)");
;
;
;
async function ColaboradorPortal() {
    // Simulação de Contexto (Em prod viria da sessão do Usuário Autenticado)
    const simulatedUserId = 'worker-1';
    const simulatedTenantId = 'tenant-1';
    const simulatedEmployeeId = 'maria-silva' // Padronizado para bater com a URL e MockStore
    ;
    let portalData;
    let error;
    try {
        portalData = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$operational$2f$employees$2f5b$id$5d2f$services$2f$getEmployeePortalData$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getEmployeePortalData"])(simulatedEmployeeId, {
            userId: simulatedUserId,
            tenantId: simulatedTenantId
        });
    } catch (e) {
        error = e.message;
    }
    if (error) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "portal-container",
            style: {
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                height: '100vh',
                textAlign: 'center',
                gap: '20px'
            },
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$alert$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertTriangle$3e$__["AlertTriangle"], {
                    size: 48,
                    color: "#ef4444"
                }, void 0, false, {
                    fileName: "[project]/src/app/colaborador/page.tsx",
                    lineNumber: 26,
                    columnNumber: 13
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                    style: {
                        fontWeight: 800
                    },
                    children: "Acesso Restrito"
                }, void 0, false, {
                    fileName: "[project]/src/app/colaborador/page.tsx",
                    lineNumber: 27,
                    columnNumber: 13
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    style: {
                        color: 'var(--text-dim)',
                        maxWidth: '400px'
                    },
                    children: error
                }, void 0, false, {
                    fileName: "[project]/src/app/colaborador/page.tsx",
                    lineNumber: 28,
                    columnNumber: 13
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    style: {
                        padding: '12px 24px',
                        background: 'var(--bg-hover)',
                        border: '1px solid var(--border-glass)',
                        borderRadius: '12px',
                        color: 'white'
                    },
                    children: "Solicitar Suporte"
                }, void 0, false, {
                    fileName: "[project]/src/app/colaborador/page.tsx",
                    lineNumber: 29,
                    columnNumber: 13
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/colaborador/page.tsx",
            lineNumber: 25,
            columnNumber: 9
        }, this);
    }
    const { evidence, timeline, employee, status } = portalData;
    const employeeName = employee.name;
    const epis = evidence.epis || [];
    const eventHistory = timeline || [];
    const nextAso = eventHistory.find((e)=>e.type === 'ASO')?.date || new Date();
    const unitName = portalData.structure?.unidade?.name || 'Unidade Geral';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "portal-container animate-fade-in",
        style: {
            padding: '24px',
            maxWidth: '600px',
            margin: '0 auto',
            display: 'flex',
            flexDirection: 'column',
            gap: '20px'
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                className: "portal-header",
                style: {
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "user-badge",
                        style: {
                            display: 'flex',
                            gap: '16px',
                            alignItems: 'center'
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "user-avatar",
                                style: {
                                    width: '48px',
                                    height: '48px',
                                    borderRadius: '14px',
                                    background: 'var(--primary-glow)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifySelf: 'center',
                                    justifyContent: 'center',
                                    fontWeight: 900,
                                    fontSize: '1.2rem',
                                    color: 'var(--primary)'
                                },
                                children: employeeName.substring(0, 2).toUpperCase()
                            }, void 0, false, {
                                fileName: "[project]/src/app/colaborador/page.tsx",
                                lineNumber: 45,
                                columnNumber: 17
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        style: {
                                            fontWeight: 800,
                                            fontSize: '1.2rem',
                                            margin: 0
                                        },
                                        children: [
                                            "Olá, ",
                                            employeeName
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/colaborador/page.tsx",
                                        lineNumber: 47,
                                        columnNumber: 21
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        style: {
                                            fontSize: '0.8rem',
                                            color: 'var(--text-dim)',
                                            margin: 0
                                        },
                                        children: "Apta All in One • Colaborador"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/colaborador/page.tsx",
                                        lineNumber: 48,
                                        columnNumber: 21
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/colaborador/page.tsx",
                                lineNumber: 46,
                                columnNumber: 17
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/colaborador/page.tsx",
                        lineNumber: 44,
                        columnNumber: 13
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        style: {
                            background: 'transparent',
                            border: 'none',
                            color: 'white',
                            position: 'relative',
                            padding: '8px'
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bell$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Bell$3e$__["Bell"], {
                                size: 24
                            }, void 0, false, {
                                fileName: "[project]/src/app/colaborador/page.tsx",
                                lineNumber: 52,
                                columnNumber: 17
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                style: {
                                    position: 'absolute',
                                    top: '8px',
                                    right: '8px',
                                    width: '8px',
                                    height: '8px',
                                    background: '#ef4444',
                                    borderRadius: '50%'
                                }
                            }, void 0, false, {
                                fileName: "[project]/src/app/colaborador/page.tsx",
                                lineNumber: 53,
                                columnNumber: 17
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/colaborador/page.tsx",
                        lineNumber: 51,
                        columnNumber: 13
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/colaborador/page.tsx",
                lineNumber: 43,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: `status-card`,
                style: {
                    padding: '24px',
                    borderRadius: '24px',
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid var(--border-glass)',
                    borderLeft: status.aso === 'VALID' ? '4px solid #10b981' : '4px solid #f59e0b',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px'
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "compliance-status",
                        style: {
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px'
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: `status-dot`,
                                style: {
                                    width: '10px',
                                    height: '10px',
                                    borderRadius: '50%',
                                    background: status.aso === 'VALID' ? '#10b981' : '#f59e0b'
                                }
                            }, void 0, false, {
                                fileName: "[project]/src/app/colaborador/page.tsx",
                                lineNumber: 68,
                                columnNumber: 17
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                style: {
                                    fontWeight: 900,
                                    fontSize: '1.1rem'
                                },
                                children: status.aso === 'VALID' ? 'Sua Saúde está em Dia' : 'Atenção com sua Saúde'
                            }, void 0, false, {
                                fileName: "[project]/src/app/colaborador/page.tsx",
                                lineNumber: 74,
                                columnNumber: 17
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/colaborador/page.tsx",
                        lineNumber: 67,
                        columnNumber: 13
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        style: {
                            fontSize: '0.85rem',
                            color: 'rgba(255,255,255,0.6)',
                            lineHeight: '1.5',
                            margin: 0
                        },
                        children: [
                            "Você está vinculado à unidade **",
                            unitName,
                            "**. Seu último ASO foi registrado em **",
                            new Date(nextAso).toLocaleDateString('pt-BR'),
                            "**.",
                            status.aso !== 'VALID' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                style: {
                                    display: 'block',
                                    marginTop: '8px',
                                    color: '#f59e0b',
                                    fontWeight: 700
                                },
                                children: "⚠️ Procure o SESMT para regularizar seu ASO."
                            }, void 0, false, {
                                fileName: "[project]/src/app/colaborador/page.tsx",
                                lineNumber: 81,
                                columnNumber: 44
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/colaborador/page.tsx",
                        lineNumber: 78,
                        columnNumber: 13
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/colaborador/page.tsx",
                lineNumber: 57,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "action-grid",
                style: {
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '16px'
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "action-card",
                        style: {
                            position: 'relative',
                            background: 'rgba(255,255,255,0.03)',
                            padding: '24px',
                            borderRadius: '24px',
                            border: '1px solid var(--border-glass)',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: '12px'
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$check$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldCheck$3e$__["ShieldCheck"], {
                                size: 32,
                                color: "var(--primary)"
                            }, void 0, false, {
                                fileName: "[project]/src/app/colaborador/page.tsx",
                                lineNumber: 91,
                                columnNumber: 17
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                style: {
                                    fontWeight: 700,
                                    fontSize: '0.9rem'
                                },
                                children: "Meus EPIs"
                            }, void 0, false, {
                                fileName: "[project]/src/app/colaborador/page.tsx",
                                lineNumber: 92,
                                columnNumber: 17
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "badge",
                                style: {
                                    position: 'absolute',
                                    top: '12px',
                                    right: '12px',
                                    background: 'rgba(255,255,255,0.1)',
                                    padding: '2px 8px',
                                    borderRadius: '8px',
                                    fontSize: '0.7rem',
                                    fontWeight: 800
                                },
                                children: epis?.length || 0
                            }, void 0, false, {
                                fileName: "[project]/src/app/colaborador/page.tsx",
                                lineNumber: 93,
                                columnNumber: 17
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/colaborador/page.tsx",
                        lineNumber: 90,
                        columnNumber: 13
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "action-card",
                        style: {
                            position: 'relative',
                            background: 'rgba(255,255,255,0.03)',
                            padding: '24px',
                            borderRadius: '24px',
                            border: '1px solid var(--border-glass)',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: '12px'
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$graduation$2d$cap$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__GraduationCap$3e$__["GraduationCap"], {
                                size: 32,
                                color: "var(--secondary)"
                            }, void 0, false, {
                                fileName: "[project]/src/app/colaborador/page.tsx",
                                lineNumber: 96,
                                columnNumber: 17
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                style: {
                                    fontWeight: 700,
                                    fontSize: '0.9rem'
                                },
                                children: "Treinamentos"
                            }, void 0, false, {
                                fileName: "[project]/src/app/colaborador/page.tsx",
                                lineNumber: 97,
                                columnNumber: 17
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "badge",
                                style: {
                                    position: 'absolute',
                                    top: '12px',
                                    right: '12px',
                                    background: 'rgba(255,255,255,0.1)',
                                    padding: '2px 8px',
                                    borderRadius: '8px',
                                    fontSize: '0.7rem',
                                    fontWeight: 800
                                },
                                children: "0"
                            }, void 0, false, {
                                fileName: "[project]/src/app/colaborador/page.tsx",
                                lineNumber: 98,
                                columnNumber: 17
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/colaborador/page.tsx",
                        lineNumber: 95,
                        columnNumber: 13
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "action-card",
                        style: {
                            background: 'rgba(255,255,255,0.03)',
                            padding: '24px',
                            borderRadius: '24px',
                            border: '1px solid var(--border-glass)',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: '12px'
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"], {
                                size: 32,
                                color: "#f59e0b"
                            }, void 0, false, {
                                fileName: "[project]/src/app/colaborador/page.tsx",
                                lineNumber: 101,
                                columnNumber: 17
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                style: {
                                    fontWeight: 700,
                                    fontSize: '0.9rem'
                                },
                                children: "Documentos"
                            }, void 0, false, {
                                fileName: "[project]/src/app/colaborador/page.tsx",
                                lineNumber: 102,
                                columnNumber: 17
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/colaborador/page.tsx",
                        lineNumber: 100,
                        columnNumber: 13
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "action-card",
                        style: {
                            background: 'rgba(255,255,255,0.03)',
                            padding: '24px',
                            borderRadius: '24px',
                            border: '1px solid var(--border-glass)',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: '12px'
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__["MapPin"], {
                                size: 32,
                                color: "#ec4899"
                            }, void 0, false, {
                                fileName: "[project]/src/app/colaborador/page.tsx",
                                lineNumber: 105,
                                columnNumber: 17
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                style: {
                                    fontWeight: 700,
                                    fontSize: '0.9rem'
                                },
                                children: "Meu Posto"
                            }, void 0, false, {
                                fileName: "[project]/src/app/colaborador/page.tsx",
                                lineNumber: 106,
                                columnNumber: 17
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/colaborador/page.tsx",
                        lineNumber: 104,
                        columnNumber: 13
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/colaborador/page.tsx",
                lineNumber: 85,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    marginTop: '40px',
                    padding: '24px',
                    borderRadius: '24px',
                    background: 'rgba(255,255,255,0.02)',
                    textAlign: 'center',
                    border: '1px solid rgba(255,255,255,0.05)'
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        style: {
                            fontSize: '0.85rem',
                            color: 'var(--text-dim)',
                            marginBottom: '12px'
                        },
                        children: "Dúvidas sobre sua segurança ou saúde ocupacional?"
                    }, void 0, false, {
                        fileName: "[project]/src/app/colaborador/page.tsx",
                        lineNumber: 111,
                        columnNumber: 13
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        style: {
                            background: 'var(--bg-hover)',
                            border: 'none',
                            color: 'white',
                            padding: '10px 20px',
                            borderRadius: '10px',
                            fontSize: '0.8rem',
                            fontWeight: 700
                        },
                        children: "Falar com o SESMT"
                    }, void 0, false, {
                        fileName: "[project]/src/app/colaborador/page.tsx",
                        lineNumber: 114,
                        columnNumber: 13
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/colaborador/page.tsx",
                lineNumber: 110,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/colaborador/page.tsx",
        lineNumber: 42,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/app/colaborador/page.tsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/src/app/colaborador/page.tsx [app-rsc] (ecmascript)"));
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__a9bde801._.js.map