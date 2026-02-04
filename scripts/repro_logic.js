
// Mock Store
const mockStore = {
  empresacliente: [{ id: 'company-1', name: 'Orkesst Solutions', externalCustomerId: 'asaas-123' }],
  employee: [{ 
    id: 'maria-silva-id', 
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
  }],
  cargo: [{ id: 'c1', name: 'Analista', riscos: [] }],
  riskinventory: [{ id: 'r1', agent: 'RUÍDO ACIMA DO LIMITE', type: 'FISICO' }],
  ghe: [{
    id: 'ghe-id',
    name: 'GHE Operacional',
    compositions: [{
        posto: { id: 'posto-id', name: 'Posto de Teste', riscos: [{ risk: { agent: 'RUÍDO ACIMA DO LIMITE', type: 'FISICO' }, severity: 4, probability: 4 }] },
        cargo: { id: 'c1', name: 'Analista', riscos: [] }
    }],
    epiRequirements: []
  }],
  employmenthistory: [{ 
    id: 'h1', 
    employeeId: 'maria-silva-id', 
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
            posto: { id: 'posto-id', name: 'Posto de Teste', riscos: [{ risk: { agent: 'RUÍDO ACIMA DO LIMITE', type: 'FISICO' }, severity: 4, probability: 4 }] },
            cargo: { id: 'c1', name: 'Analista', riscos: [] }
        }],
        epiRequirements: []
    }
  }],
  operationalevent: [{
    id: 'evt-1',
    type: 'ASO',
    employeeId: 'maria-silva-id',
    eventDate: new Date(),
    status: 'COMPLETED',
    metadata: { result: 'APTO', asoType: 'PERIODICO' }
  }],
  epidelivery: [],
  document: [],
  iainsight: [],
  contrato: [{ id: 'ctr_mock_1', empresaClienteId: 'company-1' }],
  user: [{ id: 'mock-user-id', email: 'maria.silva@client.com', employeeId: 'maria-silva-id' }],
  tenantmembership: [{ id: 'tm-1', userId: 'mock-user-id', tenantId: 'tenant-1', role: 'CLIENT_RH', scopes: [{ level: 'COMPANY', empresaClienteId: 'company-1' }] }]
};

const prismaMock = {
    findUnique: async (model, args) => {
        const item = mockStore[model].find(x => x.id === args?.where?.id) || mockStore[model][0];
        console.log(`[MockDB] findUnique ${model} -> ${item ? 'FOUND' : 'NULL'}`);
        return item;
    },
    findMany: async (model, args) => {
       // Filter logic simplified
       let results = mockStore[model];
       if (args.where) {
           if (args.where.employeeId) results = results.filter(x => x.employeeId === args.where.employeeId);
       }
       console.log(`[MockDB] findMany ${model} -> ${results.length} items`);
       return results;
    } 
};

// Services
const PcmsoService = {
    async getRequiredExamsByGhe(gheId) {
        console.log('[PcmsoService] getRequiredExamsByGhe', gheId);
        const ghe = await prismaMock.findUnique('ghe', { where: { id: gheId } });
        if (!ghe) throw new Error('GHE não encontrado.');
        
        const exams = [{ name: 'Avaliação Clínica' }];
        const compositions = ghe.compositions || [];
        
        const allRisks = compositions.flatMap(c => [
            ...(c.posto?.riscos || []),
            ...(c.cargo?.riscos || [])
        ]);

        allRisks.forEach(mapping => {
            const agent = mapping.risk.agent.toUpperCase();
            if (agent.includes('RUÍDO')) exams.push({ name: 'Audiometria' });
        });
        return exams;
    }
};

const AuditService = {
    async buildSSTComplianceDossier(employeeId) {
        console.log('[AuditService] buildSSTComplianceDossier', employeeId);
        const employee = await prismaMock.findUnique('employee', { where: { id: employeeId } });
        if (!employee) throw new Error('Trabalhador não encontrado.');
        
        const history = await prismaMock.findMany('employmenthistory', { where: { employeeId } });
        const events = await prismaMock.findMany('operationalevent', { where: { employeeId } });
        const epiDeliveries = await prismaMock.findMany('epidelivery', { where: { employeeId } });
        const documents = await prismaMock.findMany('document', { where: { targetId: { in: [] } } }); // Simplified

        return {
            employee,
            timeline: history.map(h => ({
                ghe: h.ghe?.name,
                risks: h.ghe?.compositions.flatMap(c => [
                    ...(c.posto?.riscos || [])
                ])
            })),
            evidence: {
               epis: epiDeliveries,
               exams: events.filter(e => e.type === 'EXAM')
            },
            legalAssets: documents
        };
    }
};

async function getEmployeeDashboard(employeeId) {
    try {
        console.log('[Dashboard] Starting...');
        const dossier = await AuditService.buildSSTComplianceDossier(employeeId);
        
        // Potential Crash Spot
        const activeGheId = 'ghe-id'; // Simplified from logic
        const exams = activeGheId ? await PcmsoService.getRequiredExamsByGhe(activeGheId) : [];
        
        console.log('[Dashboard] Success!');
        return { dossier, exams };
    } catch (e) {
        console.error('[Dashboard] CRASH:', e);
        throw e;
    }
}

getEmployeeDashboard('maria-silva-id');
