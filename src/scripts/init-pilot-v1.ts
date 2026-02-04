import prisma from '@/lib/prisma';
import { EpiService } from '../domains/operational/epi.service';

/**
 * ORKESST PILOT INITIALIZER (V1)
 * usage: npx ts-node src/scripts/init-pilot-test.ts
 */
async function initPilot() {
  console.log('🚀 [Orkesst] Initializing Pilot Tenant: CLINICA_PILOTO_01');

  // 1. Create Tenant (The Clinic)
  const tenant = await prisma.tenant.create({
    data: {
      name: 'Orkesst Clínica Piloto',
      type: 'SUBSCRIPTION_CLINIC',
      status: 'ACTIVE',
    }
  });

  // 2. Create Client Company
  const client = await prisma.empresaCliente.create({
    data: {
      tenantId: tenant.id,
      name: 'Indústria Metalúrgica Norte S.A.',
    }
  });

  // 3. Create Unit & GHE
  const unit = await prisma.unidade.create({
    data: {
      empresaClienteId: client.id,
      name: 'Planta Industrial Manaus',
      cnpj: '77.777.777/0001-77'
    }
  });

  const ghe = await prisma.ghe.create({
    data: {
      unidadeId: unit.id,
      name: 'GHE-OP-RUÍDO',
      description: 'GHE Operacional com exposição a ruído contínuo',
      generationMethod: 'AI_SUGGESTED'
    }
  });

  // 4. Register EPIs in Catalog and Require for GHE
  const protetores = await prisma.epiCatalog.create({
    data: {
      name: 'Protetor Auricular Plug',
      ca: '12345',
      caValidity: new Date('2030-01-01'),
      lifeDays: 180
    }
  });

  await EpiService.requireEpiForGHE(ghe.id, protetores.id, true);

  // 5. Create Admin User for the Pilot
  const adminEmail = 'admin.piloto@orkesst.com.br';
  const adminUser = await prisma.user.upsert({
    where: { email: adminEmail },
    update: {},
    create: {
      email: adminEmail,
      name: 'Administrador Piloto Orkesst',
    }
  });

  // 6. Link User to Tenant (Membership)
  const membership = await (prisma as any).tenantMembership.upsert({
    where: {
      userId_tenantId: {
        userId: adminUser.id,
        tenantId: tenant.id
      }
    },
    update: { role: 'TENANT_OWNER' },
    create: {
      userId: adminUser.id,
      tenantId: tenant.id,
      role: 'TENANT_OWNER'
    }
  });

  // 7. Define Global Tenant Scope for the Admin
  await (prisma as any).permissionScope.create({
    data: {
      membershipId: membership.id,
      level: 'TENANT'
    }
  });

  // 8. Create Contract & FinOps Rules
  const contract = await prisma.contrato.create({
    data: {
      empresaClienteId: client.id,
      name: 'Contrato Piloto V1',
      status: 'ACTIVE',
    }
  });

  await prisma.contratoVersion.create({
    data: {
      contratoId: contract.id,
      versionNumber: 1,
      totalFinancialLimit: 50000,
      aiEnabled: true,
      copilotEnabled: true,
    }
  });

  console.log('✅ [Orkesst] Pilot Initialized Successfully.');
  console.log(`TenantId: ${tenant.id}`);
  console.log(`AdminUserId: ${adminUser.id}`);
  console.log(`MembershipId: ${membership.id}`);
  console.log(`ClientId: ${client.id}`);
}

initPilot().catch(console.error);
