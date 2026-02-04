import { NextResponse } from 'next/server';
import { executeAction } from '@/domains/copilot/actions/action.registry';
import { getOrkesstContext } from '@/lib/server-context';
import { AccessService } from '@/domains/authorization/access.service';
// Register actions (ensure side-effects run)
import '@/domains/copilot/actions/operational.actions';
import '@/domains/copilot/actions/safety.actions';

/**
 * [Phase 50] Copilot Actions API (Hardened V1.1)
 * Secure endpoint to execute Copilot operational actions with real session context.
 */
export async function POST(req: Request) {
    try {
        const { actionType, payload, justification, context: bodyContext } = await req.json();

        // 1. Resolve Secure Context from Headers (Middleware-injected)
        const { userId, tenantId, isAuthenticated } = await getOrkesstContext();

        if (!isAuthenticated || !userId || !tenantId) {
            return NextResponse.json({ error: 'Não autenticado' }, { status: 401 });
        }

        // 2. Validate Access for the Action (Guard)
        // For now, using a generic ACTION_EXECUTE or mapping types
        const access = await AccessService.validateAccess({
            userId,
            tenantId,
            action: 'ACTION_EXECUTE' as any, // Standard action for Copilot
            context: { companyId: bodyContext?.empresaClienteId }
        });

        if (!access.allowed) {
            return NextResponse.json({ error: access.reason || 'Acesso negado' }, { status: 403 });
        }

        const empresaClienteId = bodyContext?.empresaClienteId;

        if (!empresaClienteId) {
            return NextResponse.json({ error: 'Missing Context: empresaClienteId' }, { status: 400 });
        }

        if (!actionType) {
            return NextResponse.json({ error: 'Missing actionType' }, { status: 400 });
        }

        console.log(`[API] Executing Action: ${actionType} for User: ${userId} in Tenant: ${tenantId}`);
        if (justification) {
            console.log(`[API] Justification: ${justification}`);
        }

        // Execute via Registry
        const result = await executeAction(actionType, { 
            type: actionType, 
            label: 'API Request', 
            description: 'Triggered via Native Auth API', 
            payload, 
            requiresConfirmation: true,
            // @ts-ignore
            justification 
        }, { userId, empresaClienteId });

        return NextResponse.json({ success: true, result });

    } catch (e: any) {
        console.error("[API] Action Failed:", e);
        return NextResponse.json({ error: e.message || 'Internal Server Error' }, { status: 500 });
    }
}
