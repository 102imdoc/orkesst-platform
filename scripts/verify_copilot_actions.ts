
import { CopilotService } from '../src/domains/copilot/copilot.service';
import prisma from '../src/lib/prisma';
import { executeAction } from '../src/domains/copilot/actions/action.registry';

// Register implementation for testing context
import '../src/domains/copilot/actions/operational.actions'; 

async function main() {
    console.log("🤖 Starting Verification: Operational Actions...");

    try {
        const userId = 'sys-admin-action-test';
        const clientName = 'Action Test Client';
        
        // 1. Setup Data
        const tenant = await prisma.tenant.upsert({
            where: { id: 'action-test-tenant' },
            create: { id: 'action-test-tenant', name: 'Action Clinic' },
            update: {}
        });

        const client = await prisma.empresaCliente.upsert({
            where: { id: 'action-test-client' },
            create: { id: 'action-test-client', tenantId: tenant.id, name: clientName },
            update: {}
        });

        const employee = await prisma.employee.create({
            data: {
                empresaClienteId: client.id,
                name: 'Action Target Employee',
                cpf: `action-${Date.now()}`,
                admissionDate: new Date()
            }
        });

        console.log(`✅ Setup: Employee ${employee.id} created.`);

        // 2. Test Resolve Action (Mock Copilot intent resolution logic)
        // Ideally we call CopilotService.processInteraction but that relies on Context Service which relies on DB imports we fixed.
        // Let's call the Action logic directly first to prove the side effect.

        const actionPayload = {
            type: 'REQUEST_ASO_RENEWAL',
            label: 'Solicitar Renovação',
            description: 'Test Description',
            payload: { employeeId: employee.id },
            requiresConfirmation: true
        };

        console.log(`🚀 Executing Action: ${actionPayload.type}...`);
        
        const result = await executeAction(actionPayload.type, actionPayload, { 
            userId, 
            empresaClienteId: client.id 
        });

        console.log("Result:", result);

        // 3. Verify Side Effects (Database)
        const event = await prisma.operationalEvent.findFirst({
            where: { employeeId: employee.id, type: 'REQUEST_ASO' },
            orderBy: { createdAt: 'desc' }
        });

        if (event) {
            console.log(`✅ PASS: OperationalEvent created! ID: ${event.id}, Metadata:`, event.metadata);
        } else {
            console.error("❌ FAIL: OperationalEvent not found.");
        }

        const audit = await prisma.auditLog.findFirst({
             where: { entityId: event?.id, action: 'REQUEST_ASO_ai_assisted' }
        });

        if (audit) {
            console.log(`✅ PASS: AuditLog created! ID: ${audit.id}`);
        } else {
             console.error("❌ FAIL: AuditLog not found.");
        }

        // Cleanup
        // await prisma.operationalEvent.deleteMany({ where: { employeeId: employee.id } });
        // await prisma.employee.delete({ where: { id: employee.id } });

    } catch (e: any) {
        console.error(`❌ Error: ${e.message}`);
        console.error(e.stack);
    }
}

main();
