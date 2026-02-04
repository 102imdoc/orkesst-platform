import { headers } from 'next/headers';

/**
 * ORKESST SERVER CONTEXT (V1.1)
 * Resolve secure context from headers (injected by middleware).
 */
export async function getOrkesstContext() {
    const headerList = await headers();
    
    const userId = headerList.get('x-orkesst-user-id');
    const tenantId = headerList.get('x-orkesst-tenant-id');

    return {
        userId,
        tenantId,
        // Helper to check if the request is authenticated
        isAuthenticated: !!userId
    };
}
