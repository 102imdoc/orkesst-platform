/**
 * [IA-1] AIUsageType Entity (Domain Model)
 * Representa a classificação semântica de um uso de IA.
 * Princípio: O tipo define o risco, o custo e a governança.
 */

export enum AIUsageRiskLevel {
    LOW = 'LOW',
    MEDIUM = 'MEDIUM',
    HIGH = 'HIGH',
    CRITICAL = 'CRITICAL'
}

export interface AIUsageTypeProperties {
    name: string;
    description?: string;
    riskLevel: AIUsageRiskLevel;
    canBeAutomated: boolean;
    requiresApproval: boolean;
}

export class AIUsageType {
    constructor(private props: AIUsageTypeProperties) {
        if (!props.name) throw new Error("AIUsageType must have a name.");
    }

    // Regra de Ouro: O tipo define se pode ser automatizado
    canExecute(isAutomated: boolean): boolean {
        if (isAutomated && !this.props.canBeAutomated) {
            return false; // Bloqueado: Risco exige supervisão humana
        }
        return true;
    }

    // Regra de Ouro: O tipo define se exige aprovação financeira/operacional
    needsApproval(): boolean {
        return this.props.requiresApproval;
    }

    get risk(): AIUsageRiskLevel {
        return this.props.riskLevel;
    }

    get name(): string {
        return this.props.name;
    }

    toJSON() {
        return { ...this.props };
    }
}
