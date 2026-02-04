export interface CreditNoteProps {
    id?: string;
    invoiceId: string;
    amount: number;
    reasonCode: 'OPERATIONAL_ERROR' | 'COURTESY' | 'RENEGOTIATION' | 'OTHER';
    description?: string;
    issuedById: string;
    status?: 'ACTIVE' | 'APPLIED' | 'EXPIRED';
    appliedInvoiceId?: string;
    rawContext?: any;
    issuedAt?: Date;
    createdAt?: Date;
}

/**
 * [F1] Entidade CreditNote (Nota de Crédito)
 * Representa um crédito financeiro formal concedido ao cliente.
 * Princípio: Ajuste sem apagar o passado.
 */
export class CreditNote {
    constructor(private readonly props: CreditNoteProps) {
        if (props.amount <= 0) {
            throw new Error('Credit note amount must be positive.');
        }
    }

    get id() { return this.props.id; }
    get invoiceId() { return this.props.invoiceId; }
    get amount() { return this.props.amount; }
    get reasonCode() { return this.props.reasonCode; }
    get description() { return this.props.description; }
    get issuedById() { return this.props.issuedById; }
    get status() { return this.props.status || 'ACTIVE'; }
    get appliedInvoiceId() { return this.props.appliedInvoiceId; }
    get rawContext() { return this.props.rawContext; }
    get issuedAt() { return this.props.issuedAt || new Date(); }

    static create(props: CreditNoteProps): CreditNote {
        return new CreditNote({
            ...props,
            status: props.status || 'ACTIVE',
            issuedAt: props.issuedAt || new Date()
        });
    }

    toJSON() {
        return { ...this.props };
    }
}
