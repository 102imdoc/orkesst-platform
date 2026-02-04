import { getEmployeeDashboard } from './services/getEmployeeDashboard'
import { CockpitDashboard } from './components/CockpitDashboard'
import './dashboard.css'

interface PageProps {
    params: Promise<{ id: string }>
}

export default async function EmployeeDashboardPage({ params }: PageProps) {
    const { id: employeeId } = await params
    
    const mockContext = { 
        tenantId: 'tenant-1', 
        userId: 'mock-user-id' 
    }

    const data = await getEmployeeDashboard(employeeId, mockContext)

    return (
        <div className="cockpit-container">
            <CockpitDashboard employeeId={employeeId} data={data} />
        </div>
    )
}
