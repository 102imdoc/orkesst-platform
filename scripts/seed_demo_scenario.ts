
import prisma from '../src/lib/prisma';

async function main() {
    console.log("🎬 Starting Demo Scenario Seeding...");

    try {
        const tenantId = 'demo-tenant-01';
        const clientId = 'demo-client-01';
        const employeeId = 'demo-employee-01';
        
        // 1. Cleanup
        console.log("Cleaning up previous demo data...");
        await prisma.operationalEvent.deleteMany({ where: { employeeId } });
        await prisma.employee.deleteMany({ where: { id: employeeId } });
        // Clean client/tenant if needed, but usually kept static

        // 2. Create Tenant & Client
        console.log("Creating Tenant & Client...");
        await prisma.tenant.upsert({
            where: { id: tenantId },
            update: {},
            create: { id: tenantId, name: 'Orkesst Demo Corp', type: 'SUBSCRIPTION_ENTERPRISE' }
        });

        await prisma.empresaCliente.upsert({
            where: { id: clientId },
            update: {},
            create: { id: clientId, tenantId, name: 'Indústrias Metalúrgicas S.A.' }
        });

        // 3. Create Employee (INAPTO)
        console.log("Creating Employee (INAPTO scenario)...");
        const oneYearAgo = new Date();
        oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);
        
        const twoYearsAgo = new Date();
        twoYearsAgo.setFullYear(twoYearsAgo.getFullYear() - 2);

        await prisma.employee.create({
            data: {
                id: employeeId,
                empresaClienteId: clientId,
                name: "Carlos da Silva (Operador)",
                cpf: `demo-cpf-${Date.now()}`,
                admissionDate: twoYearsAgo,
                status: 'ACTIVE',
                // Last ASO was 2 years ago (Expired > 1 year validity assumption)
                operationalEvents: {
                    create: {
                        type: 'ASO',
                        status: 'EXPIRED',
                        eventDate: twoYearsAgo,
                        metadata: { description: 'Exame Admissional', validUntil: oneYearAgo.toISOString() }
                    }
                }
            }
        });

        // 4. Create Risks
        // Ensure GHE/Risk exists for context
        // (Skipping deep GHE structure for MVP, Copilot reads EmployeeTarget directly)
        
        console.log("✅ Demo Scenario Ready!");
        console.log("------------------------------------------------");
        console.log(` Tenant: ${tenantId}`);
        console.log(` Client: ${clientId}`);
        console.log(` Employee: ${employeeId} (Carlos da Silva)`);
        console.log("------------------------------------------------");
        console.log("👉 Go to UI, open Copilot.");
        console.log("👉 Ask: 'Estou apto para trabalhar?'");
        console.log("👉 Expect: 'INAPTO' + Action Button.");

    } catch (e: any) {
        console.error("❌ Seed Failed:", e);
    }
}

main();
