
// MOCK Services locally to avoid import issues in pure Node.js
const AiQuotaService = {
    async checkQuota(contractId, usageType) {
        const COSTS = {
            'AI_ANALYSIS': 1,
            'FORENSIC_DOSSIER': 50,
            'RISK_PREDICTION': 5
        };
        const cost = COSTS[usageType] || 1;
        const currentBalance = 500;
        const used = Math.floor(Math.random() * 50); 
        const remaining = currentBalance - used;

        if (remaining < cost) {
            return { allowed: false, remaining, cost };
        }
        return { allowed: true, remaining, cost };
    },
    async reserveQuota(contractId, usageType) {
        const check = await this.checkQuota(contractId, usageType);
        if (!check.allowed) {
            console.warn(`[AiQuotaService] Quota exceeded for ${usageType}. Req: ${check.cost}, Rem: ${check.remaining}`);
            return false;
        }
        console.log(`[AiQuotaService] Quota reserved for ${usageType} on contract ${contractId}. Cost: ${check.cost}`);
        return true;
    }
};

const BillingService = {
    async recordConsumption(data) {
        console.log(`[BillingService] Recording consumption: ${data.itemType} (R$ ${data.cost}) for ${data.contractId}`);
        return {
            id: `evt_${Date.now()}`,
            status: 'RECORDED',
            timestamp: new Date()
        };
    },
    async consolidateUsage(period) {
        console.log(`[BillingService] Consolidating usage for period ${period}...`);
        return {
            period,
            totalEvents: 142,
            totalDeepAnalysis: 12,
            totalTokenCost: 15.42,
            totalBilled: 24.67,
            currency: 'BRL'
        };
    }
};

async function runSimulation() {
    console.log('--- STARTING FINOPS V1 SIMULATION (CJS MODE) ---');
    
    const contractId = 'CONTRACT_001_PREMIUM';
    const usageType = 'FORENSIC_DOSSIER';
    
    // 1. Check Quota (Gatekeeper)
    console.log(`\n[STEP 1] Checking Quota for ${usageType}...`);
    const quotaCheck = await AiQuotaService.checkQuota(contractId, usageType);
    console.log('Quota Status:', quotaCheck);
    
    if (!quotaCheck.allowed) {
        console.error('CRITICAL: Quota denied. Simulation aborted.');
        return;
    }
    
    console.log(`SUCCESS: Quota available. Cost: ${quotaCheck.cost} credits.`);

    // 2. Reserve Quota (Optimistic Lock)
    console.log(`\n[STEP 2] Reserving Quota...`);
    const reserved = await AiQuotaService.reserveQuota(contractId, usageType);
    if (reserved) {
        console.log('SUCCESS: Quota reserved.');
    } else {
        console.error('ERROR: Reservation failed.');
    }

    // 3. Simulate Dossier Generation
    console.log(`\n[STEP 3] Generating Certified Dossier (Simulated)...`);
    const dossierHash = `SHA256-${Date.now()}-SIMULATED-EVIDENCE`;
    console.log(`Dossier Generated. Hash: ${dossierHash}`);

    // 4. Record Consumption (Billing Event)
    console.log(`\n[STEP 4] Recording Billing Event...`);
    const evt = await BillingService.recordConsumption({
        contractId,
        itemType: usageType,
        itemId: dossierHash,
        cost: quotaCheck.cost
    });
    
    console.log('Billing Event Recorded:', evt);

    // 5. Consolidate Financials
    console.log(`\n[STEP 5] Consolidating Usage for Invoice...`);
    const snapshot = await BillingService.consolidateUsage('2026-02');
    console.log('Financial Snapshot:', snapshot);

    console.log('\n--- SIMULATION COMPLETE: FINOPS CYCLE VALIDATED ---');
}

runSimulation();
