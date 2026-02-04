import { PrismaClient } from '@prisma/client';
import { AuthService } from '../lib/auth-service';

/**
 * ORKESST MASTER PILOT SEEDER (V1.1)
 * Creates the official multi-user structure for the first clinic pilot.
 * 
 * 1 Tenant (Clinic) 
 * 4 Clinic Staff 
 * 5 Client Companies 
 * 15 Company Managers 
 */

const prisma = new PrismaClient();

async function seedPilotClinic() {
    console.log('🚀 [Orkesst] Starting Master Pilot Onboarding (V1.1)...');

    const defaultPassword = AuthService.hashPassword('orkesst123piloto');

    // --- 1. Criar Tenant da Clínica ---
    const tenant = await prisma.tenant.create({
        data: {
            id: 'pilot-tenant-v1',
            name: 'Orkesst Gestão & Medicina Cuiabá',
            type: 'SUBSCRIPTION_CLINIC',
            status: 'ACTIVE',
        }
    });

    console.log(`✅ Tenant Created: ${tenant.name} (${tenant.id})`);

    // 2. Create Clinic Staff (Users + Memberships)
    const clinicStaff = [
        { email: 'owner@orkesstcuiaba.com.br', name: 'Dr. Roberto Owner', role: 'TENANT_OWNER' },
        { email: 'admin@orkesstcuiaba.com.br', name: 'Fernanda Admin', role: 'TENANT_ADMIN' },
        { email: 'medico@orkesstcuiaba.com.br', name: 'Dra. Luiza Médica', role: 'TENANT_MEDIC' },
        { email: 'tecnico@orkesstcuiaba.com.br', name: 'Carlos Técnico', role: 'TENANT_TECHNICIAN' },
    ];

    for (const staff of clinicStaff) {
        const user = await prisma.user.upsert({
            where: { email: staff.email },
            update: {},
            create: {
                email: staff.email,
                name: staff.name,
                passwordHash: defaultPassword
            }
        });

        const membership = await (prisma as any).tenantMembership.upsert({
            where: { userId_tenantId: { userId: user.id, tenantId: tenant.id } },
            update: { role: staff.role },
            create: {
                userId: user.id,
                tenantId: tenant.id,
                role: staff.role
            }
        });

        // Grant Global Tenant Scope
        await (prisma as any).permissionScope.create({
            data: { membershipId: membership.id, level: 'TENANT' }
        });

        console.log(`   👤 Staff Created: ${staff.name} [${staff.role}]`);
    }

    // 3. Create 5 Client Companies
    const companies = [
        'TransLog Transportes',
        'Metalurgia Pantanal',
        'AgroExport Cuiabá',
        'Supermercado Capital',
        'ConstruPlus MT'
    ];

    for (const companyName of companies) {
        const client = await prisma.empresaCliente.create({
            data: {
                tenantId: tenant.id,
                name: companyName,
                externalCustomerId: `ext_${companyName.toLowerCase().replace(/ /g, '_')}`
            }
        });

        console.log(`✅ Company Created: ${companyName}`);

        // 4. Create 3 Managers per Company
        const managerRoles = [
            { role: 'CLIENT_ADMIN', suffix: 'Admin' },
            { role: 'CLIENT_RH', suffix: 'RH' },
            { role: 'CLIENT_SESMT', suffix: 'Segurança' }
        ];

        for (const meta of managerRoles) {
            const email = `${meta.suffix.toLowerCase()}@${client.name.toLowerCase().replace(/ /g, '')}.com.br`;
            const name = `${client.name} - ${meta.suffix}`;

            const user = await prisma.user.upsert({
                where: { email },
                update: {},
                create: {
                    email,
                    name,
                    passwordHash: defaultPassword
                }
            });

            const membership = await (prisma as any).tenantMembership.upsert({
                where: { userId_tenantId: { userId: user.id, tenantId: tenant.id } },
                update: { role: meta.role },
                create: {
                    userId: user.id,
                    tenantId: tenant.id,
                    role: meta.role
                }
            });

            // Grant COMPANY Context Scope (Crucial for isolation)
            await (prisma as any).permissionScope.create({
                data: { 
                    membershipId: membership.id, 
                    level: 'COMPANY',
                    empresaClienteId: client.id 
                }
            });

            console.log(`      🔑 Manager Created: ${name} [${meta.role}]`);
        }
    }

    console.log('\n🏁 [Orkesst] Master Pilot Onboarding Completed.');
}

seedPilotClinic().catch(console.error).finally(() => prisma.$disconnect());
