import { useSession } from '@/contexts/SessionContext';
import { POLICY_MAP, MasterAction } from '@/domains/authorization/policy.map';

/**
 * useAccess Hook (Hardened V1.1)
 * Gatilho de visibilidade e permissão para o Frontend baseado em sessão real.
 */
export function useAccess() {
    const { user, loading } = useSession();

    const can = (action: MasterAction): boolean => {
        if (loading || !user) return false;
        
        const allowedActions = POLICY_MAP[user.role] || [];
        
        // God-mode ou ação explícita
        return allowedActions.includes('*') || allowedActions.includes(action);
    };

    return {
        can,
        role: user?.role,
        user,
        isLoading: loading
    };
}
