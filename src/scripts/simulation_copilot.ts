
import { CopilotService } from '../domains/copilot/copilot.service';
import prisma from '../lib/prisma';

async function runSimulation() {
    console.log("🤖 Starting Copilot Simulation (Phase 45)...");
    
    const copilot = new CopilotService();
    const mockTenantId = 'tenant-1';
    const mockUserId = 'admin-user';

    // 1. Simulate Operational Blockage (Pending Billing > 100)
    // We can't easily mock the DB state here without seeding, 
    // but the Copilot logic relies on observability service which mocks KPIs if DB is empty.
    
    try {
        console.log("\n🧪 Scenario 1: Operational Alert (Consumption Scope)");
        const responseOp = await copilot.processInteraction({
            userId: mockUserId,
            empresaClienteId: mockTenantId,
            question: "Como está o fluxo de faturamento?",
            scope: 'CONSUMPTION',
            interactionType: 'ALERT',
            context: { source: 'simulation_script' }
        });

        console.log("✅ Copilot Answer:", responseOp.answer);
        console.log("📊 Data Used:", JSON.stringify(responseOp.metadata?.data_sources, null, 2));

        console.log("\n🧪 Scenario 2: Financial Explanation (Financial Scope)");
        const responseFin = await copilot.processInteraction({
            userId: mockUserId,
            empresaClienteId: mockTenantId,
            question: "Explique minha fatura atual",
            scope: 'FINANCIAL',
            interactionType: 'EXPLANATION',
            context: { source: 'simulation_script' }
        });

        console.log("✅ Copilot Answer:", responseFin.answer);

    } catch (error) {
        console.error("❌ Simulation Failed:", error);
    }
}

// Self-executing if run directly
if (require.main === module) {
    runSimulation().then(() => process.exit(0));
}
