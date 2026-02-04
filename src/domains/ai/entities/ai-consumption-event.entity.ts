/**
 * [IA-3] AIConsumptionEvent Entity (Domain Model)
 * Representa um fato de consumo de IA, unificando contexto técnico e financeiro.
 * Princípio: Imutabilidade do custo capturado e rastreabilidade total.
 */

export enum AIConsumptionStatus {
    AUTHORIZED = 'AUTHORIZED',
    EXECUTED = 'EXECUTED',
    PENDING_BILLING = 'PENDING_BILLING',
    FAILED = 'FAILED',
    VOIDED = 'VOIDED',
    LOCKED = 'LOCKED'
}

export interface AIConsumptionEventProperties {
    id?: string;
    aiUsageTypeId: string;
    contratoVersionId: string;
    authorId: string; // User UUID or Agent UUID
    isAutomated: boolean;
    context: any; // sourceModule, contextType, contextId
    estimatedCost: number;
    capturedCost: number;
    costModelVersion: number;
    status: AIConsumptionStatus;
    occurredAt: Date;
}

export class AIConsumptionEvent {
    constructor(private props: AIConsumptionEventProperties) {
        if (!props.authorId) throw new Error("AIConsumptionEvent must have an authorId.");
    }

    /**
     * Regra de Ouro: O custo nunca é recalculado após o nascimento.
     * Se falhar tecnicamente, o custo capturado pode ser zerado via markFailed.
     */
    get cost(): number {
        return this.props.capturedCost;
    }

    get status(): AIConsumptionStatus {
        return this.props.status;
    }

    /**
     * [IA-3] Transição para EXECUTED (Sucesso técnico).
     */
    markExecuted() {
        if (this.props.status !== AIConsumptionStatus.AUTHORIZED) {
            throw new Error(`Cannot mark as EXECUTED from status ${this.props.status}`);
        }
        this.props.status = AIConsumptionStatus.EXECUTED;
    }

    /**
     * [IA-3] Transição para FAILED (Falha técnica).
     * Regra: Falha técnica sistêmica -> Custo zero.
     */
    markFailed(isUserError: boolean) {
        if (this.props.status !== AIConsumptionStatus.AUTHORIZED) {
            throw new Error(`Cannot mark as FAILED from status ${this.props.status}`);
        }
        this.props.status = AIConsumptionStatus.FAILED;

        if (!isUserError) {
            this.props.capturedCost = 0; // "Falha técnica não quebra o cliente"
        }
    }

    toJSON() {
        return { ...this.props };
    }
}
