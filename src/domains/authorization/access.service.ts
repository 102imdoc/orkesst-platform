import prisma from '@/lib/prisma'
import { AccessCheck, AccessGrant, UserRole } from './types'
import { POLICY_MAP, MasterAction } from './policy.map'

/**
 * AccessService (OP-ACCESS-V2)
 * "A Hierarquia de Poder do Orkesst" — Master Governance Implementation
 */
export const AccessService = {
    /**
     * Valida se um usuário pode realizar uma ação em um recurso dentro de um escopo.
     */
    async validateAccess(input: AccessCheck): Promise<AccessGrant> {
        // 1. Resolver Membership do Usuário no Tenant
        const membership = await (prisma as any).tenantMembership.findUnique({
            where: {
                userId_tenantId: {
                    userId: input.userId,
                    tenantId: input.tenantId
                }
            },
            include: {
                scopes: true
            }
        })

        if (!membership) {
            return { allowed: false, reason: 'Usuário não vinculado a este Tenant Assinante.' }
        }

        const role = membership.role as UserRole;
        const allowedActions = POLICY_MAP[role] || [];

        // 2. Validação de Ação (RBAC/ABAC)
        if (!allowedActions.includes('*') && !allowedActions.includes(input.action)) {
            return { allowed: false, reason: `Seu papel (${role}) não possui permissão para ${input.action}.` }
        }

        // Se for God Mode ou a ação for permitida globalmente pelo papel sem restrição de escopo (ex: VIEW_DASHBOARD em alguns casos)
        if (allowedActions.includes('*')) {
            return { allowed: true, effectiveScope: { level: 'TENANT' } }
        }

        // 3. Validação de Escopo (Lente de Poder)
        
        // Regra de Ouro: Escopo de Tenant sobrepõe tudo
        const hasTenantScope = membership.scopes.some((s: any) => s.level === 'TENANT')
        if (hasTenantScope) return { allowed: true, effectiveScope: { level: 'TENANT' } }

        // Validação de Empresa Cliente
        if (input.context?.companyId) {
            const hasCompanyScope = membership.scopes.some((s: any) => 
                s.level === 'COMPANY' && s.empresaClienteId === input.context?.companyId
            )
            
            if (!hasCompanyScope) {
                return { allowed: false, reason: 'Acesso negado para esta Empresa Cliente específica.' }
            }
        }

        // Validação de Unidade
        if (input.context?.unitId) {
            const hasUnitScope = membership.scopes.some((s: any) => 
                (s.level === 'UNIT' && s.unidadeId === input.context?.unitId) ||
                (s.level === 'COMPANY' && s.empresaClienteId === input.context?.companyId)
            )

            if (!hasUnitScope) {
                return { allowed: false, reason: 'Acesso negado para esta Unidade específica.' }
            }
        }

        // 4. Acesso Nível 3 (Colaborador / Self)
        if (role.startsWith('EMPLOYEE')) {
            const user = await (prisma as any).user.findUnique({ where: { id: input.userId } })
            
            // Garantir que o colaborador só acesse a si mesmo
            if (input.context?.employeeId && user?.employeeId !== input.context.employeeId) {
                return { allowed: false, reason: 'Acesso restrito: Colaboradores só podem visualizar os próprios dados.' }
            }
        }

        return { allowed: true }
    },

    /**
     * Resolve todos os IDs de empresas que um usuário pode "enxergar".
     */
    async getVisibleCompanies(userId: string, tenantId: string): Promise<string[]> {
        const membership = await (prisma as any).tenantMembership.findUnique({
            where: { userId_tenantId: { userId, tenantId } },
            include: { scopes: true }
        })

        if (!membership) return []
        
        // Admin Master do Tenant
        if (membership.role === 'TENANT_OWNER' || membership.role === 'TENANT_ADMIN' || membership.scopes.some((s: any) => s.level === 'TENANT')) {
            const companies = await (prisma as any).empresaCliente.findMany({
                where: { tenantId },
                select: { id: true }
            })
            return companies.map((c: any) => c.id)
        }

        // Escopos específicos
        return membership.scopes
            .filter((s: any) => s.level === 'COMPANY')
            .map((s: any) => s.empresaClienteId)
            .filter(Boolean) as string[]
    }
}
