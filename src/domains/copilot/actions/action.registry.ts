
import { CopilotAction } from '../types';

type ActionHandler = (action: CopilotAction, context: { userId: string, empresaClienteId: string }) => Promise<any>;

export const ActionRegistry: Record<string, ActionHandler> = {};

export function registerAction(type: string, handler: ActionHandler) {
    ActionRegistry[type] = handler;
}

export async function executeAction(type: string, action: CopilotAction, context: { userId: string, empresaClienteId: string }) {
    const handler = ActionRegistry[type];
    if (!handler) {
        throw new Error(`Action type '${type}' not registered.`);
    }
    
    // [Audit] Pre-execution log could go here
    console.log(`[ActionDispatcher] Executing ${type} by ${context.userId}`);
    
    const result = await handler(action, context);
    
    // [Audit] Post-execution log could go here
    
    return result;
}
