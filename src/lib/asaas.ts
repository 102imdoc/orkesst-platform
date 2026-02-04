const ASAAS_API_KEY = process.env.ASAAS_API_KEY;
const ASAAS_API_URL = process.env.ASAAS_API_URL || 'https://sandbox.asaas.com/api/v3';

export interface AsaasPaymentRequest {
    customer: string;
    billingType: 'BOLETO' | 'CREDIT_CARD' | 'PIX' | 'UNDEFINED';
    value: number;
    dueDate: string;
    description?: string;
    externalReference?: string;
}

export interface AsaasPaymentResponse {
    id: string;
    status: string;
    invoiceUrl: string;
    bankSlipUrl?: string;
    pixQrCode?: string;
    billingType: string;
    value: number;
    dueDate: string;
}

const headers: HeadersInit = {
    'access_token': ASAAS_API_KEY || '',
    'Content-Type': 'application/json',
};

const internalRequest = async <T>(endpoint: string, options?: RequestInit): Promise<T> => {
    const response = await fetch(`${ASAAS_API_URL}${endpoint}`, {
        ...options,
        headers: {
            ...headers,
            ...options?.headers,
        },
    });

    if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(`ASAAS API Error: ${response.status} - ${JSON.stringify(errorData)}`);
    }

    return response.json();
};

export const AsaasClient = {
    createPayment: async (data: AsaasPaymentRequest): Promise<AsaasPaymentResponse> => {
        return internalRequest<AsaasPaymentResponse>('/payments', {
            method: 'POST',
            body: JSON.stringify(data),
        });
    },

    getPayment: async (id: string): Promise<AsaasPaymentResponse> => {
        return internalRequest<AsaasPaymentResponse>(`/payments/${id}`, {
            method: 'GET',
        });
    },

    listCustomers: async (email?: string): Promise<{ data: any[] }> => {
        const query = email ? `?email=${encodeURIComponent(email)}` : '';
        return internalRequest<{ data: any[] }>(`/customers${query}`, {
            method: 'GET',
        });
    },

    createCustomer: async (data: { name: string; cpfCnpj: string; email?: string }): Promise<any> => {
        return internalRequest<any>('/customers', {
            method: 'POST',
            body: JSON.stringify(data),
        });
    }
}
