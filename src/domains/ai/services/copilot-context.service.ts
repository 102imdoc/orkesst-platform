
import prisma from '@/lib/prisma';
import { FinancialObservabilityService } from '../../billing/observability.service';
import { AuditService } from '../../audit/audit.service';
import { EmployeeService } from '../../operational/employee.service';

const financialObservability = new FinancialObservabilityService();
const auditService = AuditService;
const employeeService = EmployeeService;

export interface CopilotContextFrame {
    timestamp: Date;
    scope: string;
    financial?: any;
    operational?: any;
    user?: any;
    contract?: any;
    recentEvents?: any[];
}

/**
 * [CP-45.1] CopilotContextService
 * Motor de Contexto para a IA Agentic.
 * Agrega dados de múltiplos domínios para criar um "Snapshot" da realidade atual.
 * O Copilot *lê* este frame, ele não acessa o banco diretamente.
 */
export class CopilotContextService {

    /**
     * Constrói o Frame de Contexto para a interação atual.
     */
    async buildContext(
        empresaClienteId: string, 
        userId: string, 
        scope: 'FINANCIAL' | 'CONTRACTS' | 'CONSUMPTION' | 'AUDIT',
        extraContext?: any
    ): Promise<CopilotContextFrame> {
        
        console.log(`[CopilotContext] Building frame for ${scope} (User: ${userId})`);

        // 1. Base User Context (RBAC & Role)
        const userContext = await this.getUserContext(userId);

        // 2. Contract Status (Fundamental for all scopes)
        const contractContext = await this.getContractContext(empresaClienteId);

        // 3. Domain Specific Data
        const domainData = await this.getDomainData(scope, empresaClienteId, userId, extraContext);

        // 4. Recent Audit Trail (Last 5 actions relevant to scope)
        const recentEvents = await this.getRecentEvents(empresaClienteId, scope);

        return {
            timestamp: new Date(),
            scope,
            user: userContext,
            contract: contractContext,
            financial: domainData.financial,
            operational: domainData.operational,
            recentEvents
        };
    }

    private async getUserContext(userId: string) {
        // Mocked for now, pending strict RBAC service integration
        return {
            id: userId,
            role: 'MANAGER', // Assume Manager for MVP
            permissions: ['VIEW_FINANCIAL', 'VIEW_OPERATIONAL']
        };
    }

    private async getContractContext(empresaClienteId: string) {
        // Mocked pending ContractService export
        return {
            status: 'ACTIVE',
            plan: 'ENTERPRISE',
            features: ['AI_COPILOT', 'FORENSIC_AUDIT']
        };
    }

    private async getDomainData(scope: string, empresaClienteId: string, userId: string, extraContext?: any) {
        const data: any = { financial: null, operational: null };

        if (scope === 'FINANCIAL' || scope === 'CONTRACTS') {
            data.financial = await financialObservability.getExecutiveKPIs(empresaClienteId);
        }

        if (scope === 'CONSUMPTION' || scope === 'AUDIT' || scope === 'OPERATIONAL') {
             // Reusing Financial KPIs for Consumption as they are coupled in the MVP
             data.operational = await financialObservability.getExecutiveKPIs(empresaClienteId);
             
             // If extraContext has employeeId, fetch employee snapshot
             if (extraContext?.employeeId) {
                 try {
                    // [PHASE 48] Real Data Integration
                    const { getEmployeeDashboard } = await import('@/app/operational/employees/[id]/services/getEmployeeDashboard');
                    
                    // We need tenantId for the context. For now using empresaClienteId as proxy or assuming it's available.
                    // Ideally tenantId should be passed to buildContext or derived.
                    // For this implementation, we'll try to use the extraContext.tenantId if available, or fetch it.
                    const tenantId = extraContext.tenantId || 'tenant-1'; // Fallback for safety, should be strict
                    
                    data.operational.employeeTarget = await getEmployeeDashboard(extraContext.employeeId, {
                        tenantId: tenantId,
                        userId: userId
                    });
                 } catch (e) {
                     console.warn("Failed to fetch employee context", e);
                     data.operational.error = (e as Error).message;
                 }
             }
        }

        return data;
    }

    private async getRecentEvents(empresaClienteId: string, scope: string) {
        // Fetch last 5 logs
        return await (prisma as any).auditLog.findMany({
            where: {
                empresaClienteId,
                // Filter by scope related actions could go here
            },
            orderBy: { createdAt: 'desc' },
            take: 5
        });
    }
}
