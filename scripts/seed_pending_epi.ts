
import prisma from '../src/lib/prisma';

async function main() {
    console.log("🛡️ Seeding Pending EPI Scenario...");

    try {
        const tenantId = 'epi-test-tenant';
        const clientId = 'epi-test-client';
        const employeeId = 'maria-silva';

        // 1. Cleanup
        await prisma.operationalEvent.deleteMany({ where: { employeeId, type: 'EPI_DELIVERY' } });

        // 2. Ensure Employee exists
        const employee = await prisma.employee.findUnique({ where: { id: employeeId } });
        if (!employee) {
            console.log("Creating Maria Silva...");
            await prisma.employee.create({
                data: {
                    id: employeeId,
                    empresaClienteId: clientId,
                    name: 'Maria Silva',
                    cpf: '123.456.789-00',
                    admissionDate: new Date(),
                    status: 'ACTIVE'
                }
            });
        }

        // 3. Create Pending EPI Event
        const event = await prisma.operationalEvent.create({
            data: {
                empresaClienteId: clientId,
                employeeId,
                type: 'EPI_DELIVERY',
                status: 'PENDING',
                eventDate: new Date(),
                authorId: 'sys-admin-seeder',
                metadata: {
                    epiId: 'epi-protector-001',
                    epiName: 'Protetor Auricular tipo Plug',
                    ca: '12345',
                    quantity: 1,
                    reason: 'Renovação Mensal',
                    gheName: 'Produção – Ruído',
                    riskName: 'Ruído contínuo (85 dB)',
                    validUntil: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString()
                }
            }
        });

        console.log(`✅ Pending EPI Event Created: ${event.id}`);
        console.log("-----------------------------------------");
        console.log("👉 Go to: /colaborador");
        console.log("👉 Click: 'Meus EPIs' (Should be yellow)");
        console.log("👉 Confirm and Sign the protection!");
        console.log("-----------------------------------------");

    } catch (e: any) {
        console.error("❌ Seed Failed:", e);
    }
}

main();
