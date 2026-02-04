import { MasterAction } from './policy.map';

export type UserRole = 
    | 'ORKESST_ADMIN' | 'ORKESST_SUPPORT' | 'ORKESST_AUDITOR'
    | 'TENANT_OWNER' | 'TENANT_ADMIN' | 'TENANT_TECHNICIAN' | 'TENANT_MEDIC' | 'TENANT_FINANCE' | 'TENANT_VIEWER'
    | 'CLIENT_ADMIN' | 'CLIENT_RH' | 'CLIENT_SESMT' | 'CLIENT_MANAGER' | 'CLIENT_VIEWER'
    | 'EMPLOYEE_SELF' | 'EMPLOYEE_REPORTER' | 'EMPLOYEE_HEALTH';

export type AccessScope = {
    level: 'TENANT' | 'COMPANY' | 'UNIT';
    targetId?: string; // ID of EmpresaCliente or Unidade
};

export interface AccessCheck {
    userId: string;
    tenantId: string;
    action: MasterAction;
    resource?: string; // e.g. 'EMPLOYEE'
    context?: {
        companyId?: string;
        unitId?: string;
        employeeId?: string;
    };
}

export interface AccessGrant {
    allowed: boolean;
    reason?: string;
    effectiveScope?: AccessScope;
}
