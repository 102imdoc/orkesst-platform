import type { CreateChargeDTO } from './dtos/create-charge.dto';
import type { ProviderResponseDTO } from './dtos/provider-response.dto';

export interface BillingProvider {
    createCustomer(data: { name: string; cpfCnpj: string; email?: string }): Promise<{ externalId: string }>;
    createCharge(data: CreateChargeDTO): Promise<ProviderResponseDTO>;
    getChargeStatus(externalId: string): Promise<ProviderResponseDTO>;
}
