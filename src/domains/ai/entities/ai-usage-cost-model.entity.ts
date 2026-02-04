/**
 * [IA-2] AIUsageCostModel Entity (Domain Model)
 * Representa o custo canônico (interno) de um uso de IA.
 * Princípio: Imutabilidade, Versionamento e Previsibilidade.
 */

export interface AICostModelProperties {
    id?: string;
    aiUsageTypeId: string;
    unitCost: number | any;
    costUnit: string; // OPERATION, DOCUMENT, ANALYSIS, TOKEN
    marginFactor: number | any;
    version: number;
    isActive: boolean;
    validFrom: Date;
    validTo?: Date | null;
}

export class AIUsageCostModel {
    constructor(private props: AICostModelProperties) {
        if (this.props.version <= 0) throw new Error("Cost model version must be positive.");
        if (Number(this.props.unitCost) < 0) throw new Error("Unit cost cannot be negative.");
    }

    // Regra de Ouro: Cálculo do custo real capturado (Custo Base * Margem)
    calculateCapturedCost(quantity: number): number {
        const unitPrice = Number(this.props.unitCost) * Number(this.props.marginFactor);
        return unitPrice * quantity;
    }

    get version(): number {
        return this.props.version;
    }

    get isActive(): boolean {
        return this.props.isActive;
    }

    get unit(): string {
        return this.props.costUnit;
    }

    // Regra de Ouro: Verificação de vigência temporal
    isValidAt(date: Date): boolean {
        const isAfterStart = date >= this.props.validFrom;
        const isBeforeEnd = !this.props.validTo || date <= this.props.validTo;
        return isAfterStart && isBeforeEnd;
    }

    toJSON() {
        return { ...this.props };
    }
}
