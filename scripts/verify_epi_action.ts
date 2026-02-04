
import prisma from '../src/lib/prisma';
import { executeAction } from '../src/domains/copilot/actions/action.registry';

// Register actions
import '../src/domains/copilot/actions/safety.actions';

async function main() {
    console.log("🛡️ Starting Verification: EPI Delivery Action...");

    try {
        const userId = 'sys-admin-epi-test';
        const clientName = 'EPI Test Client';
        
        // 1. Setup Data
        const tenant = await prisma.tenant.upsert({
            where: { id: 'epi-test-tenant' },
            create: { id: 'epi-test-tenant', name: 'Safety Clinic', type: 'SUBSCRIPTION_CLINIC' },
            update: {}
        });

        const client = await prisma.empresaCliente.upsert({
            where: { id: 'epi-test-client' },
            create: { id: 'epi-test-client', tenantId: tenant.id, name: clientName },
            update: {}
        });

        const employee = await prisma.employee.create({
            data: {
                empresaClienteId: client.id,
                name: 'EPI Target Employee',
                cpf: `epi-${Date.now()}`,
                admissionDate: new Date()
            }
        });

        console.log(`✅ Setup: Employee ${employee.id} created.`);

        // 2. Execute Action
        const actionPayload = {
            type: 'REGISTER_EPI_DELIVERY',
            label: 'Registrar Entrega de EPI',
            description: 'Renovação Mensal',
            payload: { 
                employeeId: employee.id,
                ca: '12345',
                epiId: 'epi-mask-01',
                quantity: 2,
                reason: 'Vencimento'
            },
            requiresConfirmation: true
        };

        console.log(`🚀 Executing Action: ${actionPayload.type}...`);
        
        const result = await executeAction(actionPayload.type, actionPayload, { 
            userId, 
            empresaClienteId: client.id 
        });

        console.log("Result:", JSON.stringify(result, null, 2));

        // 3. Verify Side Effects (Database)
        const event = await prisma.operationalEvent.findFirst({
            where: { employeeId: employee.id, type: 'EPI_DELIVERY' },
            orderBy: { createdAt: 'desc' }
        });

        if (event) {
            console.log(`✅ PASS: OperationalEvent (EPI_DELIVERY) created! ID: ${event.id}`);
            console.log("Metadata:", JSON.stringify(event.metadata, null, 2));
        } else {
            console.error("❌ FAIL: OperationalEvent not found.");
        }

        const audit = await prisma.auditLog.findFirst({
             where: { entityId: event?.id, action: 'EPI_DELIVERY_ai_assisted' }
        });

        if (audit) {
            console.log(`✅ PASS: AuditLog created! ID: ${audit.id}`);
        } else {
             console.error("❌ FAIL: AuditLog not found.");
        }

    } catch (e: any) {
        console.error(`❌ Error: ${e.message}`);
        console.trace(e);
    }
}

main();
