export interface CreateChargeDTO {
    externalCustomerId: string;
    amount: number;
    dueDate: Date;
    description: string;
    externalReference: string; // ID da entidade interna (ex: Invoice ID)
}
