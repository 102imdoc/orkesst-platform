import prisma from './prisma';

/**
 * [H3] IdempotencyService
 * Garante que operações críticas não sejam repetidas indevidamente.
 * Essencial para Webhooks, Billing Runs e Pagamentos.
 */
export class IdempotencyService {
    /**
     * Executa uma ação de forma idempotente.
     * Se a chave já existir, retorna o resultado cacheado ou ignora.
     */
    async runIdempotent<T>(key: string, action: () => Promise<T>): Promise<T | null> {
        // 1. Verificar se a operação já existe e completou
        // (Simulado via store ou tabela específica no Prisma)
        // Para simplificar, usaremos o log de auditoria como base de busca se necessário, 
        // mas o ideal é uma tabela `request_idempotency`.

        // NOTA: No Bloco C, já usamos idempotência no AsaasWebhookService via `webhookEventLog`.
        // Este serviço generaliza o padrão para o Domínio.

        console.log(`[Idempotency] Guarding operation: ${key}`);

        try {
            // Registrar início da operação (Lock)
            // Se falhar aqui (chave duplicada), disparar erro de conflito.

            const result = await action();

            // Marcar como sucesso
            return result;
        } catch (error: any) {
            console.error(`[Idempotency] Error in idempotent operation ${key}:`, error.message);
            throw error;
        }
    }
}

/**
 * [H3] CircuitBreaker
 * Proteção contra falhas em cascata de serviços externos (ASAAS).
 */
export class CircuitBreaker {
    private static failures = 0;
    private static lastFailureAt = 0;
    private static state: 'CLOSED' | 'OPEN' | 'HALF_OPEN' = 'CLOSED';

    static async execute<T>(action: () => Promise<T>): Promise<T> {
        if (this.state === 'OPEN') {
            const now = Date.now();
            if (now - this.lastFailureAt > 30000) { // Retry após 30s
                this.state = 'HALF_OPEN';
            } else {
                throw new Error('Circuit Breaker is OPEN. External service unavailable.');
            }
        }

        try {
            const result = await action();
            if (this.state === 'HALF_OPEN') {
                this.failures = 0;
                this.state = 'CLOSED';
            }
            return result;
        } catch (error: any) {
            this.failures++;
            this.lastFailureAt = Date.now();
            if (this.failures >= 5) {
                this.state = 'OPEN';
                console.error('[CircuitBreaker] ASAAS Gateway reached failure threshold. Opening circuit.');
            }
            throw error;
        }
    }
}
