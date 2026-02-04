// [Forensic Patch IA-7/K] 
// O Prisma nativo está falhando devido a binários ausentes (EPERM/Darwin-arm64).
// Implementando Mock de Alta Fidelidade para o domínio SST para permitir simulações.

const globalForPrisma = global as unknown as { mockStore: any };

const initialMockStore: any = {
  empresacliente: [{ id: 'company-1', name: 'Orkesst Solutions', externalCustomerId: 'asaas-123' }],
  employee: [{ 
    id: 'maria-silva', 
    name: 'Maria Silva', 
    cpf: '123.456.789-00',
    birthDate: new Date('1990-05-15'),
    empresaCliente: { id: 'company-1', name: 'Orkesst Solutions' } 
  }],
  unidade: [{ id: 'unidade-id', name: 'Unidade Principal' }],
  postotrabalho: [{ 
    id: 'posto-id', 
    name: 'Posto de Teste',
    riscos: [{ 
        id: 're-1', 
        severity: 4, 
        probability: 4, 
        risk: { id: 'r1', agent: 'RUÍDO ACIMA DO LIMITE', type: 'FISICO' } 
    }]
  }, {
    id: 'posto-admin',
    name: 'Escritório Administrativo',
    riscos: []
  }],
  cargo: [{ id: 'c1', name: 'Analista', riscos: [] }, { id: 'cargo-admin', name: 'Auxiliar Administrativo', riscos: [] }],
  riskinventory: [{ id: 'r1', agent: 'RUÍDO ACIMA DO LIMITE', type: 'FISICO' }],
  riskexposure: [{ 
    id: 're-1', 
    postoTrabalhoId: 'posto-id', 
    riskId: 'r1', 
    severity: 4, 
    probability: 4 
  }],
  ghecomposition: [{ 
    id: 'comp-1', 
    gheId: 'ghe-id', 
    postoId: 'posto-id', 
    cargoId: 'c1' 
  }],
  ghe: [{
    id: 'ghe-id',
    name: 'GHE Operacional',
    compositions: [{
        posto: { id: 'posto-id', name: 'Posto de Teste', riscos: [{ risk: { agent: 'RUÍDO', type: 'FISICO' }, severity: 4, probability: 4 }] },
        cargo: { id: 'c1', name: 'Analista', riscos: [] }
    }],
    epiRequirements: []
  }, {
    id: 'ghe-admin',
    name: 'GHE Administrativo',
    compositions: [{
        posto: { id: 'posto-admin', name: 'Escritório Administrativo', riscos: [] },
        cargo: { id: 'cargo-admin', name: 'Auxiliar Administrativo', riscos: [] }
    }],
    epiRequirements: []
  }],
  employmenthistory: [{ 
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
        compositions: [{
            posto: { id: 'posto-id', name: 'Posto de Teste', riscos: [{ risk: { agent: 'RUÍDO', type: 'FISICO' }, severity: 4, probability: 4 }] },
            cargo: { id: 'c1', name: 'Analista', riscos: [] }
        }],
        epiRequirements: []
    }
  }],
  operationalevent: [{
    id: 'evt-1',
    type: 'ASO',
    employeeId: 'maria-silva',
    empresaClienteId: 'company-1',
    eventDate: new Date(),
    status: 'COMPLETED',
    metadata: { result: 'APTO', asoType: 'PERIODICO' }
  }, {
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
  }],
  occupationinjury: [{
    id: 'injury-1',
    employeeId: 'maria-silva',
    occurrenceDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
    type: 'TYPICAL',
    severity: 'MODERADA',
    agent: 'Prensa Hidráulica',
    bodyPart: 'Mão Direita',
    description: 'Trabalhadora sofreu esmagamento leve durante operação de rotina.',
    authorId: 'SYSTEM_SIMULATOR',
    catNumber: '202688442211',
    employee: { id: 'maria-silva', name: 'Maria Silva' }
  }],
  iainsight: [],
  epidelivery: [{
      id: 'epi-del-1',
      employeeId: 'maria-silva',
      epiCatalog: { name: 'Protetor Auricular', ca: '12345' },
      deliveryDate: new Date(),
      expiryDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000)
  }],
  document: [{
      id: 'doc-1',
      type: 'PGR',
      status: 'ACTIVE',
      targetId: 'unidade-id',
      currentVersion: { version: 1 }
  }],
  auditlog: [],
  contrato: [{
      id: 'ctr_mock_1',
      empresaClienteId: 'company-1',
      status: 'ACTIVE',
      name: 'Contrato Principal - Orkesst Intelligence',
      currentVersionId: 'v1'
  }],
  user: [{
      id: 'mock-user-id',
      email: 'maria.silva@client.com',
      employeeId: 'maria-silva'
  }, {
      id: 'worker-1',
      email: 'worker@orkesst.com',
      employeeId: 'maria-silva'
  }],
  tenant: [{
      id: 'tenant-1',
      name: 'Orkesst Solutions',
      logoUrl: null,
      primaryColor: '#6366f1',
      secondaryColor: '#10b981'
  }, {
      id: 'tenant-2',
      name: 'SST Master Pro',
      logoUrl: 'https://api.dicebear.com/7.x/identicon/svg?seed=sstmaster',
      primaryColor: '#e11d48',
      secondaryColor: '#fbbf24'
  }],
  tenantmembership: [{
      id: 'tm-1',
      userId: 'mock-user-id',
      tenantId: 'tenant-1',
      role: 'CLIENT_RH',
      scopes: [{ level: 'COMPANY', empresaClienteId: 'company-1' }]
  }, {
      id: 'tm-2',
      userId: 'mock-user-id',
      tenantId: 'tenant-2',
      role: 'TENANT_OWNER',
      scopes: [{ level: 'TENANT', tenantId: 'tenant-2' }]
  }, {
      id: 'tm-worker',
      userId: 'worker-1',
      tenantId: 'tenant-1',
      role: 'EMPLOYEE_SELF',
      scopes: [{ level: 'COMPANY', empresaClienteId: 'company-1' }]
  }],
  examexecution: []
};

// Singleton pattern for the mock store in development
if (!globalForPrisma.mockStore) {
    console.log('[PRISMA_MOCK] Initializing global mockStore (Orkesst)...');
    globalForPrisma.mockStore = initialMockStore;
} else {
    // [Phase 55] Sync new keys added during development (HMR)
    Object.keys(initialMockStore).forEach(key => {
        if (!globalForPrisma.mockStore[key] || globalForPrisma.mockStore[key].length === 0) {
            globalForPrisma.mockStore[key] = initialMockStore[key];
        }
    });
}

export const mockStore = globalForPrisma.mockStore;

const createMockMethod = (modelName: string) => {
  const model = modelName.toLowerCase();
  
  // Helper to always get the freshest store from global
  const getStore = () => globalForPrisma.mockStore[model] || [];

  return {
    findFirst: async (args: any) => {
        const store = getStore();
        if (!args?.where) return store[0];
        const match = (item: any, condition: any): boolean => {
             return Object.entries(condition).every(([key, value]) => {
                 if (key === 'OR' && Array.isArray(value)) return value.some(sub => match(item, sub));
                 if (key === 'AND' && Array.isArray(value)) return value.every(sub => match(item, sub));
                 if (typeof value === 'object' && value !== null) {
                     if ('in' in (value as any)) return (value as any).in.includes(item[key]);
                     return true; 
                 }
                 return item[key] === value;
             });
        };
        return store.find((item: any) => match(item, args.where)) || null;
    },
    findUnique: async (args: any) => {
        const store = getStore();
        let item = null;
        if (args?.where?.id) {
            item = store.find((x: any) => x.id === args.where.id);
        } else if (args?.where?.userId_tenantId) {
            const { userId, tenantId } = args.where.userId_tenantId;
            item = store.find((x: any) => x.userId === userId && x.tenantId === tenantId);
        } else if (args?.where?.userId) {
            item = store.find((x: any) => x.id === args.where.userId || x.userId === args.where.userId);
        } else if (args?.where?.employeeId && args?.where?.examCode) {
            // Support for exam duplicity check
            item = store.find((x: any) => 
                x.employeeId === args.where.employeeId && 
                x.examCode === args.where.examCode &&
                ['PENDING', 'CONDUCTED', 'COMPLETED'].includes(x.status)
            );
        }

        if (!item) {
            console.error(`[PRISMA_MOCK] findUnique(${model}) NOT FOUND for query:`, JSON.stringify(args.where));
            return null;
        }
        return item;
    },
    findMany: async (args: any) => {
      let results = [...getStore()];
      if (args?.where) {
        const match = (item: any, condition: any): boolean => {
             return Object.entries(condition).every(([key, value]) => {
                 if (key === 'OR' && Array.isArray(value)) {
                     return value.some(subCond => match(item, subCond));
                 }
                 if (key === 'AND' && Array.isArray(value)) {
                     return value.every(subCond => match(item, subCond));
                 }
                  if (typeof value === 'object' && value !== null) {
                      if ('in' in (value as any)) return (value as any).in.includes(item[key]);
                      if ('contains' in (value as any)) {
                         const search = (value as any).contains.toLowerCase();
                         return String(item[key] || '').toLowerCase().includes(search);
                      }
                      return true; 
                  }
                 return item[key] === value;
             });
        };
        results = results.filter((item: any) => match(item, args.where));
      }
      if (args?.orderBy) {
        if (args.orderBy.createdAt === 'desc') {
            results.sort((a, b) => (new Date(b.createdAt || 0).getTime()) - (new Date(a.createdAt || 0).getTime()));
        }
      }
      return results;
    },
    create: async (args: any) => {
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
    update: async (args: any) => {
        const store = getStore();
        const index = store.findIndex((x: any) => x.id === args.where.id);
        if (index === -1) return null;
        const updatedItem = { ...store[index], ...args.data, updatedAt: new Date() };
        globalForPrisma.mockStore[model][index] = updatedItem;
        return updatedItem;
    },
    updateMany: async (args: any) => {
        const store = getStore();
        if (!args?.where) {
            const updated = store.map((item: any) => ({ ...item, ...args.data, updatedAt: new Date() }));
            globalForPrisma.mockStore[model] = updated;
            return { count: updated.length };
        }
        const match = (item: any, condition: any): boolean => {
             return Object.entries(condition).every(([key, value]) => {
                 if (key === 'OR' && Array.isArray(value)) return value.some(sub => match(item, sub));
                 if (key === 'AND' && Array.isArray(value)) return value.every(sub => match(item, sub));
                 return item[key] === value;
             });
        };
        let count = 0;
        const updatedStore = store.map((item: any) => {
            if (match(item, args.where)) {
                count++;
                return { ...item, ...args.data, updatedAt: new Date() };
            }
            return item;
        });
        globalForPrisma.mockStore[model] = updatedStore;
        return { count };
    },
    delete: async () => ({ success: true }),
    deleteMany: async (args: any) => {
        const store = getStore();
        if (!args?.where) {
            globalForPrisma.mockStore[model] = [];
            return { count: store.length };
        }
        const match = (item: any, condition: any): boolean => {
             return Object.entries(condition).every(([key, value]) => {
                 if (key === 'OR' && Array.isArray(value)) return value.some(sub => match(item, sub));
                 if (key === 'AND' && Array.isArray(value)) return value.every(sub => match(item, sub));
                 return item[key] === value;
             });
        };
        const beforeCount = store.length;
        globalForPrisma.mockStore[model] = store.filter((item: any) => !match(item, args.where));
        return { count: beforeCount - globalForPrisma.mockStore[model].length };
    },
    upsert: async (args: any) => {
        const existing = await createMockMethod(modelName).findUnique({ where: args.where });
        if (existing) {
            return { ...existing, ...args.update, updatedAt: new Date() };
        }
        return createMockMethod(modelName).create({ data: args.create });
    },
    count: async () => getStore().length,
    _getStore: () => getStore()
  };
};

const prismaProxy = new Proxy({}, {
  get: (target, prop: string) => {
    if (prop === '$connect' || prop === '$disconnect') return async () => {};
    return createMockMethod(prop);
  }
});

export default prismaProxy as any;
