export interface InvoicePaymentProps {
    id?: string;
    invoiceId: string;
    amount: number;
    method: string;
    externalReference?: string | null;
    paidAt: Date;
    provider: string;
    metadata?: any;
    createdAt?: Date;
}

/**
 * Entidade InvoicePayment: Fato financeiro imutável.
 * Representa um recebimento individual vinculado a uma fatura.
 * [D1] Registro para conciliação granular e auditoria.
 */
export class InvoicePayment {
    constructor(private readonly props: InvoicePaymentProps) { }

    get invoiceId() { return this.props.invoiceId; }
    get amount() { return this.props.amount; }
    get method() { return this.props.method; }
    get externalReference() { return this.props.externalReference; }
    get paidAt() { return this.props.paidAt; }
    get provider() { return this.props.provider; }
    get metadata() { return this.props.metadata; }

    /**
     * Converte a entrada do webhook ou portal para as propriedades da entidade.
     */
    static create(props: InvoicePaymentProps): InvoicePayment {
        return new InvoicePayment({
            ...props,
            method: props.method.toUpperCase(),
            paidAt: props.paidAt || new Date()
        });
    }

    toJSON() {
        return { ...this.props };
    }
}
