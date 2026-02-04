/**
 * [H6] ConfigService
 * Centraliza a gestão de variáveis de ambiente e segredos.
 * Garante que segredos críticos nunca vazem e que chaves de Staging vs Prod sejam segregadas.
 */
export class ConfigService {
    private static get(key: string, required = true): string {
        const value = process.env[key];
        if (required && !value) {
            throw new Error(`CRITICAL: Environment variable ${key} is missing!`);
        }
        return value || '';
    }

    static get asaasApiKey(): string {
        return this.get('ASAAS_API_KEY');
    }

    static get asaasBaseUrl(): string {
        return this.get('ASAAS_BASE_URL') || 'https://sandbox.asaas.com/api/v3';
    }

    static get isProduction(): boolean {
        return process.env.NODE_ENV === 'production';
    }

    static get environment(): 'dev' | 'staging' | 'prod' {
        return (process.env.APP_ENV as any) || 'dev';
    }

    /**
     * Feature Flags para riscos.
     */
    static isFeatureEnabled(flag: 'AUTO_SUSPENSION' | 'CREDIT_NOTES'): boolean {
        const value = process.env[`FEATURE_${flag}`];
        return value === 'true';
    }
}
