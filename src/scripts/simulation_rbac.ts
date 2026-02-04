import { AccessService } from '../domains/authorization/access.service';

/**
 * Simulação de Segurança: Teste de Escopo ("The Spy Test")
 * Objetivo: Verificar se um CLIENT_RH da Empresa A consegue acessar dados da Empresa B.
 */
async function runRBACSimulation() {
    console.log('🧪 Iniciando Simulação de Governança RBAC...');

    const mockUserId = 'user_rh_empresa_a';
    const mockTenantId = 'tenant_orkesst_001';
    const targetEmployeeId = 'emp_maria_silva'; // Pertence à Unidade X da Empresa A
    const maliciousTargetId = 'emp_malicious_leak'; // Pertence à Empresa B

    console.log('\n--- Cenário 1: Acesso Legítimo ---');
    // Simulando que o membership do usuário no DB tenha o papel CLIENT_RH e escopo na Empresa A
    // (Nota: O AccessService real consultaria o Prisma, aqui assumimos o comportamento esperado)
    
    const validCheck = await AccessService.validateAccess({
        userId: mockUserId,
        tenantId: mockTenantId,
        action: 'VIEW_EMPLOYEE_COCKPIT',
        context: {
            companyId: 'empresa_a_id',
            employeeId: targetEmployeeId
        }
    });

    console.log(`Resultado: ${validCheck.allowed ? '✅ PERMITIDO' : '❌ NEGADO'}`);
    if (!validCheck.allowed) console.error(`Razão: ${validCheck.reason}`);

    console.log('\n--- Cenário 2: Tentativa de "Espionagem" (Brecha de Escopo) ---');
    const spyCheck = await AccessService.validateAccess({
        userId: mockUserId,
        tenantId: mockTenantId,
        action: 'VIEW_EMPLOYEE_COCKPIT',
        context: {
            companyId: 'empresa_b_id', // Tentando acessar empresa alheia
            employeeId: maliciousTargetId
        }
    });

    console.log(`Resultado: ${spyCheck.allowed ? '⚠️ FALHA (PERMITIU)' : '🛡️ BLOQUEADO (SUCESSO)'}`);
    if (!spyCheck.allowed) console.log(`Motivo do Bloqueio: ${spyCheck.reason}`);

    console.log('\n--- Cenário 3: Tentativa de Ação Não Autorizada (RBAC) ---');
    const actionCheck = await AccessService.validateAccess({
        userId: mockUserId,
        tenantId: mockTenantId,
        action: 'EDIT_CONTRACTS', // RH não pode editar contratos
        context: {
            companyId: 'empresa_a_id'
        }
    });

    console.log(`Resultado: ${actionCheck.allowed ? '⚠️ FALHA (PERMITIU)' : '🛡️ BLOQUEADO (SUCESSO)'}`);
    if (!actionCheck.allowed) console.log(`Motivo do Bloqueio: ${actionCheck.reason}`);

    console.log('\n✅ Simulação Finalizada.');
}

// Para rodar: npx ts-node src/scripts/simulation_rbac.ts
// runRBACSimulation().catch(console.error);
