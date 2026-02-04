
export interface CopilotAction {
    type: string;        // 'REQUEST_ASO_RENEWAL'
    label: string;       // "Solicitar Renovação"
    description: string; // "Envia solicitação para Clínica"
    payload: any;        // { employeeId: '...' }
    requiresConfirmation: boolean;
}

export interface CopilotResponse {
    answer: string;
    shouldShowWidget?: boolean;
    suggestedActions?: CopilotAction[];
    // ... potentially other fields
}
