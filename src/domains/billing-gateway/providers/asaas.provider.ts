import { AsaasClient } from '@/lib/asaas';
import type { BillingProvider } from '../billing-provider.interface';
import type { CreateChargeDTO } from '../dtos/create-charge.dto';
import type { ProviderResponseDTO } from '../dtos/provider-response.dto';

export const AsaasProvider: BillingProvider = {
    createCustomer: async (data: { name: string; cpfCnpj: string; email?: string }): Promise<{ externalId: string }> => {
        if (data.email) {
            const existing = await AsaasClient.listCustomers(data.email);
            if (existing.data.length > 0 && existing.data[0]) {
                return { externalId: existing.data[0].id };
            }
        }

        const customer = await AsaasClient.createCustomer(data);
        return { externalId: customer.id };
    },

    createCharge: async (data: CreateChargeDTO): Promise<ProviderResponseDTO> => {
        const response = await AsaasClient.createPayment({
            customer: data.externalCustomerId,
            billingType: 'UNDEFINED',
            value: data.amount,
            dueDate: data.dueDate.toISOString().split('T')[0]!,
            description: data.description,
            externalReference: data.externalReference,
        });

        return {
            externalId: response.id,
            externalStatus: response.status,
            invoiceUrl: response.invoiceUrl,
            paymentMethod: response.billingType || 'UNKNOWN',
            amountExpected: response.value,
            amountReceived: response.value,
            rawPayload: response,
        };
    },

    getChargeStatus: async (externalId: string): Promise<ProviderResponseDTO> => {
        const response = await AsaasClient.getPayment(externalId);

        return {
            externalId: response.id,
            externalStatus: response.status,
            invoiceUrl: response.invoiceUrl,
            paymentMethod: response.billingType || 'UNKNOWN',
            amountExpected: response.value,
            amountReceived: response.value,
            rawPayload: response,
        };
    }
}
