import type { ProviderResponseDTO } from '@/domains/billing-gateway/dtos/provider-response.dto';

export interface ExternalInvoiceProps {
    id?: string;
    invoiceId: string;
    provider: string;
    externalId: string;
    externalStatus: string;
    paymentMethod?: string | null;
    amountExpected?: number | null;
    amountReceived?: number | null;
    rawPayload: any;
    lastSyncAt: Date;
    createdAt?: Date;
}

/**
 * [E1] ExternalInvoice Mirror
 * Representa o espelho técnico da cobrança no gateway externo.
 * Refatorado para padrão funcional para máxima compatibilidade com Turbopack.
 */
export const ExternalInvoice = {
    /**
     * Converte a resposta do provedor para um objeto de propriedades da entidade.
     */
    fromProviderResponse: (invoiceId: string, provider: string, response: ProviderResponseDTO): ExternalInvoiceProps => {
        return {
            invoiceId,
            provider,
            externalId: response.externalId,
            externalStatus: response.externalStatus,
            paymentMethod: response.paymentMethod ?? null,
            amountExpected: response.amountExpected ?? null,
            amountReceived: response.amountReceived ?? null,
            rawPayload: response.rawPayload,
            lastSyncAt: new Date()
        };
    }
}
