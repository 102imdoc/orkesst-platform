
import { getEmployeeDashboard } from '../src/app/operational/employees/[id]/services/getEmployeeDashboard';

async function main() {
    console.log('--- STARTING REPRODUCTION ---');
    try {
        const employeeId = 'maria-silva-id'; // From mock in prisma.ts
        const context = {
            tenantId: 'tenant-1', // From mock
            userId: 'mock-user-id' // From mock
        };

        console.log(`Fetching dashboard for employee ${employeeId} with context`, context);
        const result = await getEmployeeDashboard(employeeId, context);
        console.log('--- SUCCESS ---');
        console.log(JSON.stringify(result, null, 2));
    } catch (error) {
        console.error('--- FAILURE ---');
        console.error(error);
    }
}

main();
