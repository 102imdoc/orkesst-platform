
import { AuditService } from '@/domains/audit/audit.service'
import { ComplianceHubClient } from './ComplianceHubClient'

// Page is a Server Component to handle Prisma data fetching securely
export default async function ComplianceHubPage({ searchParams }: { searchParams: Promise<{ employeeId?: string }> }) {
    const { employeeId } = await searchParams;

    // 1. Fetch Global Logs (Always visible) - Server side
    const logs = await AuditService.getGlobalLogs(20)

    // 2. Fetch Dossier if employeeId is provided
    let dossier = null
    let error = null
    
    if (employeeId) {
        try {
            // Mock Author for now - Server side
            dossier = await AuditService.buildSSTComplianceDossier(employeeId, 'admin-user') 
        } catch (e: any) {
            error = e.message || 'Erro ao gerar dossiê'
        }
    }

    return (
        <ComplianceHubClient 
            employeeId={employeeId}
            logs={logs}
            dossier={dossier}
            error={error}
        />
    )
}
