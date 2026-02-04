
// Mock Store (Replicated from prisma.ts)
const mockStore = {
  contrato: [{
      id: 'ctr_mock_1',
      empresaClienteId: 'company-1',
      status: 'ACTIVE',
      name: 'Contrato Principal - Orkesst Intelligence',
      currentVersionId: 'v1'
  }]
};

// Mock Prisma
const prisma = {
    contrato: {
        findFirst: async (args) => {
            console.log('[MockDB] Querying Contract:', JSON.stringify(args));
            const c = mockStore.contrato[0];
            if (args.where.empresaClienteId === c.empresaClienteId && args.where.status === c.status) {
                return c;
            }
            return null;
        }
    }
};

// Service Logic (Mimicked)
const ContractService = {
    async authorizeService(empresaId, serviceCode) {
        console.log(`[ContractService] Authorizing ${serviceCode} for ${empresaId}...`);
        
        const contract = await prisma.contrato.findFirst({
            where: {
                empresaClienteId: empresaId,
                status: 'ACTIVE'
            }
        });

        if (!contract) {
            console.error('[ContractService] NO_ACTIVE_CONTRACT');
            return { authorized: false, reason: 'NO_ACTIVE_CONTRACT' };
        }

        console.log('[ContractService] Contract Found:', contract.id);
        
        // Mocking service check (assuming all enabled for mock)
        return { authorized: true, contractId: contract.id };
    }
};

// Test
async function run() {
    const result = await ContractService.authorizeService('company-1', 'AI_ANALYSIS');
    console.log('Result:', result);
}

run();
