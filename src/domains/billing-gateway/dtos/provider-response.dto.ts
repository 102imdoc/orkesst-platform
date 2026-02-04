export interface ProviderResponseDTO {
    externalId: string;
    externalStatus: string;
    invoiceUrl?: string;
    paymentMethod?: string;
    amountExpected?: number;
    amountReceived?: number;
    rawPayload: any;
}
