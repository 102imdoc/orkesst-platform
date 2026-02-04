import { AsaasProvider } from './providers/asaas.provider';
import type { BillingProvider } from './billing-provider.interface';
import type { CreateChargeDTO } from './dtos/create-charge.dto';
import type { ProviderResponseDTO } from './dtos/provider-response.dto';

const defaultProvider: BillingProvider = AsaasProvider;

export const BillingGatewayService = {
    createCustomer: async (data: { name: string; cpfCnpj: string; email?: string }, provider: BillingProvider = defaultProvider) => {
        try {
            console.log(`[BillingGateway] Creating customer: ${data.name}`);
            return await provider.createCustomer(data);
        } catch (error: any) {
            handleError('createCustomer', error);
            throw error;
        }
    },

    issueCharge: async (data: CreateChargeDTO, provider: BillingProvider = defaultProvider): Promise<ProviderResponseDTO> => {
        try {
            console.log(`[BillingGateway] Issuing charge for reference: ${data.externalReference}`);
            const response = await provider.createCharge(data);
            console.log(`[BillingGateway] Charge issued successfully. External ID: ${response.externalId}`);
            return response;
        } catch (error: any) {
            handleError('issueCharge', error);
            throw error;
        }
    },

    getStatus: async (externalId: string, provider: BillingProvider = defaultProvider): Promise<ProviderResponseDTO> => {
        try {
            return await provider.getChargeStatus(externalId);
        } catch (error: any) {
            handleError('getStatus', error);
            throw error;
        }
    }
}

const handleError = (operation: string, error: any) => {
    console.error(`[BillingGateway] Error in operation ${operation}:`, {
        message: error.message,
        stack: error.stack,
    });
}
