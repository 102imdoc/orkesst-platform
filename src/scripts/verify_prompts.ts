
import { CopilotService } from '../domains/copilot/copilot.service';

async function verifyPrompts() {
    console.log("🤖 Starting Prompt Verification (Phase 46)...");
    
    const copilot = new CopilotService();
    const mockTenantId = 'tenant-1';
    const mockUserId = 'admin-user';

    const testCases = [
        // Bloco 1: Colaborador
        { q: "Estou apto para trabalhar hoje?", scope: 'CONSUMPTION', intent: 'COLLABORATOR_FITNESS_CHECK' },
        { q: "Meus EPIs estão corretos e válidos?", scope: 'CONSUMPTION', intent: 'COLLABORATOR_EPI_CHECK' },
        { q: "Por que preciso fazer este exame?", scope: 'CONSUMPTION', intent: 'COLLABORATOR_EXAM_EXPLANATION' },

        // Bloco 2: Operacional
        { q: "O que mudou no risco deste posto de trabalho?", scope: 'AUDIT', intent: 'OPERATIONAL_RISK_CHANGE' },
        { q: "Esse trabalhador precisa de novo ASO?", scope: 'AUDIT', intent: 'OPERATIONAL_ASO_REQUIREMENT' },
        { q: "Quais serviços estão vencidos?", scope: 'CONSUMPTION', intent: 'OPERATIONAL_EXPIRATION_CHECK' },

        // Bloco 3: FinOps
        { q: "Por que o consumo deste cliente aumentou?", scope: 'FINANCIAL', intent: 'FINOPS_CONSUMPTION_INCREASE' },
        { q: "Quais serviços mais geram custo neste contrato?", scope: 'FINANCIAL', intent: 'FINOPS_COST_RANKING' },
        { q: "Se nada mudar, quando este contrato estoura?", scope: 'FINANCIAL', intent: 'FINOPS_CONTRACT_LIMIT' },

        // Bloco 4: Governança
        { q: "Quais são hoje os maiores riscos jurídicos ativos?", scope: 'AUDIT', intent: 'GOVERNANCE_RISK_AUDIT' }
    ];

    for (const test of testCases) {
        console.log(`\n🧪 Testing: "${test.q}"`);
        try {
            const response = await copilot.processInteraction({
                userId: mockUserId,
                empresaClienteId: mockTenantId,
                question: test.q,
                scope: test.scope as any,
                interactionType: 'ANALYSIS', // Default for tests
                context: { source: 'verification_script', employeeId: 'emp-123', examId: 'ex-456' }
            });

            const detectedIntent = response.metadata?.intent;
            if (detectedIntent === test.intent) {
                 console.log(`✅ Intent Match: ${detectedIntent}`);
                 console.log(`📝 Answer Prefix: ${response.answer.substring(0, 50)}...`);
            } else {
                 console.error(`❌ Intent Mismatch! Expected: ${test.intent}, Got: ${detectedIntent}`);
            }

        } catch (error: any) {
            console.error(`❌ Failed: ${error.message}`);
        }
    }
}

// Self-executing if run directly
if (require.main === module) {
    verifyPrompts().then(() => process.exit(0));
}
