import prisma from './prisma';

/**
 * [H1] SecurityContext
 * Define o escopo soberano da operação atual.
 * Princípio: Nenhuma operação de domínio ou persistência ocorre sem um tenant validado.
 */
export interface SecurityContext {
    empresaClienteId: string;
    authorId: string;
    roles: string[];
}

export class SecurityFirewall {
    /**
     * Valida se a entidade pertence ao tenant do contexto.
     * [PROTEÇÃO CONTRA CROSS-TENANT LEAKAGE]
     */
    static async validateOwnership(context: SecurityContext, model: string, entityId: string) {
        const entity = await (prisma as any)[model].findUnique({
            where: { id: entityId },
            select: { empresaClienteId: true, contrato: { select: { empresaClienteId: true } } }
        });

        if (!entity) return;

        // Verificar se o ID da empresa bate (diretamente ou via contrato)
        const ownerId = entity.empresaClienteId || entity.contrato?.empresaClienteId;

        if (ownerId && ownerId !== context.empresaClienteId) {
            console.error(`[SECURITY ALERT] Cross-tenant access attempt! Author ${context.authorId} from Tenant ${context.empresaClienteId} tried to access ${model} ${entityId} owned by ${ownerId}`);
            throw new Error(`Security Violation: Unauthorized access to ${model}.`);
        }
    }

    /**
     * Filtro de escopo para queries dinâmicas.
     */
    static applyTenantScope(context: SecurityContext, query: any) {
        return {
            ...query,
            where: {
                ...(query.where || {}),
                empresaClienteId: context.empresaClienteId
            }
        };
    }
}
