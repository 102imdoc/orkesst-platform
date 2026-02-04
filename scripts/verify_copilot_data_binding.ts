
import { CopilotService } from '../src/domains/copilot/copilot.service';
import prisma from '../src/lib/prisma';

async function main() {
    console.log("🤖 Starting Verification V2 (Standalone)...");

    try {
        // 1. Setup Forensic Scenario (Seed)
        console.log("🌱 Seeding Forensic Data...");
        
        // Tenant
        const tenant = await prisma.tenant.upsert({
            where: { id: 'verify-v2-tenant' },
            update: {},
            create: { id: 'verify-v2-tenant', name: 'Verification Clinic', type: 'SUBSCRIPTION_CLINIC' }
        });

        // Client
        const client = await prisma.empresaCliente.upsert({
            where: { id: 'verify-v2-client' },
            update: {},
            create: { id: 'verify-v2-client', tenantId: tenant.id, name: 'Forensic Test Corp' }
        });

        // Contract (Risky)
        await prisma.contrato.deleteMany({ where: { empresaClienteId: client.id, name: 'Contrato Crítico V2' } });
        const contract = await prisma.contrato.create({
            data: {
                empresaClienteId: client.id,
                name: 'Contrato Crítico V2',
                status: 'ACTIVE',
                versions: {
                    create: {
                        versionNumber: 1,
                        totalFinancialLimit: 1000.00,
                        validFrom: new Date(),
                        // Create invoices to hit limit
                        invoices: {
                            create: {
                                status: 'OPEN',
                                competenceMonth: 2,
                                competenceYear: 2026,
                                dueDate: new Date(),
                                totalAmount: 850.00 // 85% utilization
                            }
                        }
                    }
                }
            }
        });

        // Employee (Expired ASO)
        await prisma.employee.deleteMany({ where: { cpf: { startsWith: 'verify-' } } });
        const employee = await prisma.employee.create({
            data: {
                empresaClienteId: client.id,
                name: "João Inapto da Silva",
                cpf: `verify-${Date.now()}`,
                admissionDate: new Date(),
                status: 'ACTIVE',
                // Mocking ASO Event (Expired)
                operationalEvents: {
                    create: {
                        type: 'ASO',
                        status: 'EXPIRED',
                        eventDate: new Date('2024-01-01'), // 2 years ago
                        metadata: { description: 'Exame Periódico' }
                    }
                }
            }
        });
        
        console.log("✅ Seed Complete.");

        // 2. Run Copilot Tests
        const copilot = new CopilotService();
        const userId = 'sys-admin';

        const scenarios = [
            {
                q: "Estou apto para trabalhar hoje?",
                scope: 'CONSUMPTION', // Mapped to Collaborator in Router (Needs fixing in Router map if strict)
                // Actually Router maps CONSUMPTION -> FinOps. I need to make sure I trigger Collaborator logic.
                // In CopilotService.determineIntent, if intent is COLLABORATOR_*, it goes to CollaboratorResolver.
                // But the intent determination is AI based or keyword based.
                // Let's force intent or pass specific Context that overrides intent.
                // Actually, CopilotService calls `intentService.determineIntent`.
                // If I ask "Estou apto?", it should map to COLLABORATOR_FITNESS_CHECK.
                // Let's rely on the engine.
                context: { employeeId: employee.id, tenantId: tenant.id },
                expect: "INAPTO"
            },
            {
                q: "Se nada mudar, quando este contrato estoura?",
                scope: 'FINANCIAL',
                context: { tenantId: tenant.id },
                expect: "85.0%"
            }
        ];

        for (const s of scenarios) {
            console.log(`\n🧪 Question: "${s.q}"`);
            const res = await copilot.processInteraction({
                userId,
                empresaClienteId: client.id,
                question: s.q,
                scope: s.scope as any, // scope is just a hint for context building
                interactionType: 'ANALYSIS',
                context: s.context
            });
            console.log(`📝 Answer: ${res.answer}`);
            
            if (res.answer.includes(s.expect)) {
                console.log(`✅ PASS: Found "${s.expect}"`);
            } else {
                console.log(`❌ FAIL: Expected "${s.expect}"`);
            }
        }

    } catch (e: any) {
        console.error(`❌ Error: ${e.message}`);
        console.error(e.stack);
    }
}

main();
