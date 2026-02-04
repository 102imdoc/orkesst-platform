
// MOCK DATA (Synced with src/lib/prisma.ts)
const mockStore = {
    contrato: [{
        id: 'ctr_mock_1',
        empresaClienteId: 'company-1',
        status: 'ACTIVE',
        name: 'Contrato Principal - Orkesst Intelligence',
        currentVersionId: 'v1'
    }],
    auditlog: []
};

// MOCK PRISMA
const prisma = {
    contrato: {
        findFirst: async (args) => {
            console.log('[MockDB] Querying Contrato:', JSON.stringify(args));
            const c = mockStore.contrato[0];
            if (args.where.empresaClienteId === c.empresaClienteId && args.where.status === c.status) {
                return c;
            }
            return null;
        }
    },
    auditLog: {
        create: async (args) => {
            console.log('[MockDB] creating AuditLog:', JSON.stringify(args.data, null, 2));
            const item = { id: `audit-${Date.now()}`, ...args.data };
            mockStore.auditlog.push(item);
            return item;
        }
    }
};

// SERVICES (Replication of source logic)

const ContractService = {
    async authorizeService(empresaId, serviceKey) {
        console.log(`[ContractService] Authorizing ${serviceKey} for ${empresaId}...`);
        const contract = await prisma.contrato.findFirst({
            where: { empresaClienteId: empresaId, status: 'ACTIVE' }
        });

        if (!contract) {
            console.error('[ContractService] NO_ACTIVE_CONTRACT');
            return { authorized: false, reason: 'NO_ACTIVE_CONTRACT' };
        }

        const allowedServices = ['AI_ANALYSIS', 'ESOCIAL_S2220', 'ASO_GENERATION'];
        // logic from source
        return { authorized: true, contractId: contract.id };
    }
};

const AiQuotaService = {
    async checkQuota(contractId, usageType) {
        console.log(`[AiQuotaService] Checking quota for ${contractId}/${usageType}`);
        return { allowed: true, remaining: 99 };
    },
    async reserveQuota(contractId, usageType) {
        console.log(`[AiQuotaService] Reserving quota for ${contractId}`);
        return true;
    }
};

const AiCostService = {
    calculateTransactionCost(model, tokens) {
        return tokens * 0.0001;
    }
};

const GovernanceTraceService = {
    async logAiInteraction(userId, employeeId, prompt, response) {
        console.log('[GovernanceTrace] Starting interaction log...');
        const empresaId = 'company-1'; // Hardcoded in source

        // 1. Authorize
        const auth = await ContractService.authorizeService(empresaId, 'AI_ANALYSIS');
        if (!auth.authorized) throw new Error(`AI Blocked: ${auth.reason}`);

        // 2. Quota
        const quota = await AiQuotaService.checkQuota(auth.contractId, 'forensic_analysis');
        if (!quota.allowed) throw new Error('AI Blocked: Quota Exceeded');

        // 3. Cost
        const totalTokens = Math.ceil(prompt.length / 4) + Math.ceil(response.length / 4);
        const cost = AiCostService.calculateTransactionCost('GPT-4-TURBO', totalTokens);

        // 4. Reserve
        await AiQuotaService.reserveQuota(auth.contractId, 'forensic_analysis');

        // 5. Log
        return prisma.auditLog.create({
            data: {
                action: 'AI_COPILOT_INTERACTION',
                category: 'GOVERNANCE',
                entityType: 'EMPLOYEE',
                entityId: employeeId,
                userId: userId,
                metadata: {
                    prompt, 
                    response,
                    cost: { value: cost }
                }
            }
        });
    }
};

// EXECUTION
async function run() {
    try {
        const result = await GovernanceTraceService.logAiInteraction(
            'opt-user-1', 
            'maria-silva-id', 
            'Analyze risk for GHE-01', 
            'Risk level is High.'
        );
        console.log('--- SUCCESS ---');
        console.log('Audit Log ID:', result.id);
    } catch (error) {
        console.error('--- FAILURE ---');
        console.error(error);
    }
}

run();
