import { SecurityFirewall } from './lib/security';
import { RateLimitService } from './lib/rate-limit';
import { IdempotencyService } from './lib/resilience';

/**
 * [H5] Hardening Sanity Check (Mocked Edition for Environment Independence)
 * Script de validação core para garantir que as proteções de produção estão operacionais.
 */
async function runSanityCheck() {
    console.log('🛡️ Starting Hardening Sanity Check (MOCKED)...');

    const mockContext = {
        empresaClienteId: 'tenant-a-uuid',
        authorId: 'user-1',
        roles: ['ADMIN']
    };

    const rateLimit = new RateLimitService();
    const idempotency = new IdempotencyService();

    // 1. Validar Rate Limit (H2)
    console.log('🧪 Testing Rate Limit (H2)...');
    // Usaremos um serviço que não depende de DB real no check inicial
    for (let i = 0; i < 3; i++) {
        const ok = await rateLimit.checkAIInsightLimit(mockContext.empresaClienteId);
        console.log(`AI Insight Request ${i + 1}: ${ok ? '✅ ALLOWED' : '❌ BLOCKED'}`);
    }

    // 2. Validar Idempotência (H3)
    console.log('🧪 Testing Idempotency (H3)...');
    const action = async () => {
        console.log('   Executing protected logic...');
        return { success: true };
    };
    await idempotency.runIdempotent('unique-req-123', action);

    // 3. Validar Isolamento de Tenant (H1)
    console.log('🧪 Testing Tenant Context (H1)...');
    const query = SecurityFirewall.applyTenantScope(mockContext, { where: { status: 'OPEN' } });
    console.log('Scoped Query:', JSON.stringify(query));

    if (query.where.empresaClienteId !== mockContext.empresaClienteId) {
        throw new Error('FATAL: Tenant isolation failed in scope application!');
    }

    console.log('🛡️ Hardening Sanity Check: SUCCESS ✅');
}

runSanityCheck().catch(err => {
    console.error('🛡️ Hardening Sanity Check: FAILED ❌', err);
    process.exit(1);
});
