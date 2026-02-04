import { AccessService } from '@/domains/authorization/access.service'
import { getEmployeeDashboard } from './getEmployeeDashboard'

/**
 * Serviço de Consolidação para o Portal do Colaborador (Nível 3)
 */
export async function getEmployeePortalData(employeeId: string, context: { tenantId: string, userId: string }) {
    try {
        // 1. Validar Acesso Nível 3 (SELF_VIEW)
        const access = await AccessService.validateAccess({
            userId: context.userId,
            tenantId: context.tenantId,
            action: 'EMPLOYEE_SELF_VIEW' as any,
            resource: 'EMPLOYEE',
            context: {
                employeeId
            }
        })

        if (!access.allowed) {
            throw new Error(`Acesso Negado: ${access.reason}`)
        }

        // 2. Reutilizar a lógica de consolidação técnica, mas filtrada/limitada se necessário
        // (getEmployeeDashboard já faz a pesada carga de Audit, Cat, Execution)
        const data = await getEmployeeDashboard(employeeId, context)

        return {
            ...data,
            // Podemos ocultar campos administrativos se necessário aqui
            isSelfView: true
        }
    } catch (error: any) {
        console.error('[Employee Portal Service Error]:', error)
        throw error
    }
}
