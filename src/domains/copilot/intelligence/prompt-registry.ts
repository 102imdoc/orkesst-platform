
import { CopilotScope, CopilotInteractionType } from '../copilot.service';

export type CopilotIntent = 
    // Bloco 1: Colaborador
    | 'COLLABORATOR_FITNESS_CHECK'
    | 'COLLABORATOR_EPI_CHECK'
    | 'COLLABORATOR_EXAM_EXPLANATION'
    // Bloco 2: Operacional
    | 'OPERATIONAL_RISK_CHANGE'
    | 'OPERATIONAL_ASO_REQUIREMENT'
    | 'OPERATIONAL_EXPIRATION_CHECK'
    // Bloco 3: FinOps
    | 'FINOPS_CONSUMPTION_INCREASE'
    | 'FINOPS_COST_RANKING'
    | 'FINOPS_CONTRACT_LIMIT'
    // Bloco 4: Governança
    | 'GOVERNANCE_RISK_AUDIT';

export interface PromptDefinition {
    intent: CopilotIntent;
    scope: CopilotScope;
    type: CopilotInteractionType;
    costLevel: 'LOW' | 'MEDIUM' | 'HIGH';
    description: string;
    requiredContext: string[]; // Keys required in context object
}

export const COPILOT_PROMPTS: Record<CopilotIntent, PromptDefinition> = {
    // 1. Estou apto para trabalhar hoje?
    'COLLABORATOR_FITNESS_CHECK': {
        intent: 'COLLABORATOR_FITNESS_CHECK',
        scope: 'CONSUMPTION', // Mapped to operational consumption view
        type: 'ANALYSIS',
        costLevel: 'LOW',
        description: 'Verifica status do ASO e riscos imediatos do colaborador.',
        requiredContext: ['employeeId']
    },
    // 2. Meus EPIs estão corretos e válidos?
    'COLLABORATOR_EPI_CHECK': {
        intent: 'COLLABORATOR_EPI_CHECK',
        scope: 'CONSUMPTION',
        type: 'ANALYSIS',
        costLevel: 'LOW',
        description: 'Valida lista de EPIs entregues vs exigidos pelo GHE.',
        requiredContext: ['employeeId']
    },
    // 3. Por que preciso fazer este exame?
    'COLLABORATOR_EXAM_EXPLANATION': {
        intent: 'COLLABORATOR_EXAM_EXPLANATION',
        scope: 'CONSUMPTION',
        type: 'EXPLANATION',
        costLevel: 'LOW',
        description: 'Explica a necessidade técnica/legal de um exame pendente.',
        requiredContext: ['employeeId', 'examId']
    },
    // 4. O que mudou no risco deste posto de trabalho?
    'OPERATIONAL_RISK_CHANGE': {
        intent: 'OPERATIONAL_RISK_CHANGE',
        scope: 'AUDIT',
        type: 'ANALYSIS',
        costLevel: 'MEDIUM',
        description: 'Compara snapshots de risco do posto de trabalho.',
        requiredContext: ['postoId']
    },
    // 5. Esse trabalhador precisa de novo ASO?
    'OPERATIONAL_ASO_REQUIREMENT': {
        intent: 'OPERATIONAL_ASO_REQUIREMENT',
        scope: 'AUDIT',
        type: 'ANALYSIS',
        costLevel: 'MEDIUM',
        description: 'Avalia se mudança de risco dispara ASO de mudança de função.',
        requiredContext: ['employeeId', 'newRiskData']
    },
    // 6. Quais serviços estão vencidos?
    'OPERATIONAL_EXPIRATION_CHECK': {
        intent: 'OPERATIONAL_EXPIRATION_CHECK',
        scope: 'CONSUMPTION',
        type: 'ALERT',
        costLevel: 'MEDIUM',
        description: 'Lista serviços vencidos ou a vencer (ASO, Treinamento) no escopo selecionado.',
        requiredContext: ['targetId', 'targetType'] // Unidade, Setor ou GHE
    },
    // 7. Por que o consumo deste cliente aumentou?
    'FINOPS_CONSUMPTION_INCREASE': {
        intent: 'FINOPS_CONSUMPTION_INCREASE',
        scope: 'FINANCIAL',
        type: 'EXPLANATION',
        costLevel: 'HIGH',
        description: 'Analisa causa raiz de aumento de faturamento.',
        requiredContext: [] // Context is implicit (Tenant)
    },
    // 8. Quais serviços mais geram custo?
    'FINOPS_COST_RANKING': {
        intent: 'FINOPS_COST_RANKING',
        scope: 'FINANCIAL',
        type: 'ANALYSIS',
        costLevel: 'MEDIUM',
        description: 'Ranking Pareto de custos por tipo de serviço.',
        requiredContext: []
    },
    // 9. Se nada mudar, quando este contrato estoura?
    'FINOPS_CONTRACT_LIMIT': {
        intent: 'FINOPS_CONTRACT_LIMIT',
        scope: 'FINANCIAL',
        type: 'SIMULATION',
        costLevel: 'HIGH',
        description: 'Projeção linear de atingimento de clif (limite financeiro).',
        requiredContext: []
    },
    // 10. Quais são os maiores riscos jurídicos ativos?
    'GOVERNANCE_RISK_AUDIT': {
        intent: 'GOVERNANCE_RISK_AUDIT',
        scope: 'AUDIT',
        type: 'ALERT',
        costLevel: 'HIGH',
        description: 'Auditoria executiva de riscos de conformidade ativos.',
        requiredContext: []
    }
};
