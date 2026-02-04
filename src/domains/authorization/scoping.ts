import { AccessScope } from './types'

/**
 * Scoping Utilities (OP-SCOPE)
 * "A Lente de Visão do Orkesst"
 */
export const Scoping = {
    /**
     * Gera o filtro base do Prisma para garantir isolamento de Tenant.
     */
    tenantFilter(tenantId: string) {
        return { tenantId };
    },

    /**
     * Gera o filtro para uma Empresa Cliente considerando o escopo.
     */
    companyFilter(tenantId: string, scope?: AccessScope) {
        const base = { tenantId };
        if (scope?.level === 'COMPANY') {
            return { ...base, id: scope.targetId };
        }
        if (scope?.level === 'UNIT') {
             // Se o escopo for por unidade, precisamos filtrar empresas que possuem essa unidade
             return { ...base, unidades: { some: { id: scope.targetId } } };
        }
        return base;
    },

    /**
     * Gera o filtro para Colaboradores (Employee) considerando o escopo.
     */
    employeeFilter(tenantId: string, scope?: AccessScope) {
        const base = { empresaCliente: { tenantId } };
        if (scope?.level === 'COMPANY') {
            return { ...base, empresaClienteId: scope.targetId };
        }
        if (scope?.level === 'UNIT') {
             // Aqui dependeria do histórico ocupacional atual
             return { ...base, history: { some: { unidadeId: scope.targetId, endDate: null } } };
        }
        return base;
    }
}
