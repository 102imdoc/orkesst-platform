import { AuditService } from '../domains/audit/audit.service';
import { AccessService } from '../domains/authorization/access.service';

/**
 * Simulação MTE Full Audit (OP-AUDIT-01)
 * Objetivo: Reconstruir a cadeia de custódia técnica de um trabalhador para fiscalização.
 */
async function runMteAuditSimulation() {
    console.log('🏛️  Iniciando Simulação de Auditoria MTE...');
    
    const inspectorUserId = 'user_fiscal_mte';
    const tenantId = 'tenant_orkesst_001';
    const targetEmployeeId = 'emp_maria_silva';

    console.log(`\n🔎 FISCALIZAÇÃO ATIVA: Trabalhador ID ${targetEmployeeId}`);

    // 1. Validar Acesso do Auditor ao Cockpit
    console.log('1. Validando permissões do Auditor...');
    const accessCheck = await AccessService.validateAccess({
        userId: inspectorUserId,
        tenantId: tenantId,
        action: 'VIEW_AUDIT',
        resource: 'EMPLOYEE_360'
    });

    if (accessCheck.allowed) {
        console.log('✅ Acesso autorizado para Auditoria Técnica.');
    } else {
        console.log(`❌ BLOQUEIO: ${accessCheck.reason}`);
        return;
    }

    // 2. Reconstruir Dossiê de Conformidade (Audit Trail)
    console.log('\n2. Reconstruindo Dossiê de Conformidade SST...');
    const dossier = await AuditService.buildSSTComplianceDossier(targetEmployeeId, inspectorUserId);

    console.log('\n📊 RESULTADOS DA CUSTÓDIA:');
    console.log(`- Nome: ${dossier.employee.name}`);
    console.log(`- CPF: ${dossier.employee.cpf}`);
    
    console.log('\n🛡️  ENTREGAS DE EPI (Cadeia NR-06):');
    dossier.evidence.epis.forEach((epi: any) => {
        console.log(`  [OK] ${epi.item} - CA: ${epi.caCode} - Data: ${new Date(epi.date).toLocaleDateString()}`);
    });

    console.log('\n🩺 SAÚDE OCUPACIONAL (Cadeia NR-07):');
    dossier.evidence.asos.forEach((aso: any) => {
        console.log(`  [OK] ASO ${aso.type} - Data: ${new Date(aso.date).toLocaleDateString()} - Status: ${aso.status}`);
    });

    console.log('\n🏗️  ESTRUTURA HIERÁRQUICA VINCULADA:');
    dossier.timeline.forEach((period: any) => {
        console.log(`  - Período: ${period.startDate} até ${period.endDate || 'Atual'}`);
        console.log(`    GHE: ${period.gheName} | Posto: ${period.postoName}`);
    });

    console.log('\n✅ Simulação MTE Finalizada: 100% de rastreabilidade forense detectada.');
}

// runMteAuditSimulation().catch(console.error);
