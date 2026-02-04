
/**
 * Circuit Breaker Pattern Implementation
 * Proteção contra falhas em cascata para integrações externas (Asaas, AI Providers).
 */

type CircuitState = 'CLOSED' | 'OPEN' | 'HALF_OPEN';

interface CircuitOptions {
    failureThreshold: number; // Quantos erros antes de abrir
    resetTimeout: number;     // Tempo (ms) para tentar novamente (HALF_OPEN)
}

export class CircuitBreaker {
    private state: CircuitState = 'CLOSED';
    private failureCount = 0;
    private lastFailureTime = 0;
    private readonly name: string;
    private readonly options: CircuitOptions;

    constructor(name: string, options: CircuitOptions = { failureThreshold: 3, resetTimeout: 30000 }) {
        this.name = name;
        this.options = options;
    }

    async execute<T>(action: () => Promise<T>, fallback?: () => Promise<T>): Promise<T> {
        if (this.state === 'OPEN') {
            if (Date.now() - this.lastFailureTime > this.options.resetTimeout) {
                this.state = 'HALF_OPEN';
                console.log(`[CircuitBreaker:${this.name}] Switching to HALF_OPEN (Trial Mode)`);
            } else {
                console.warn(`[CircuitBreaker:${this.name}] Blocked execution (State: OPEN). Returning fallback.`);
                if (fallback) return fallback();
                throw new Error(`CircuitBreaker '${this.name}' is OPEN`);
            }
        }

        try {
            const result = await action();
            this.onSuccess();
            return result;
        } catch (error) {
            this.onFailure(error);
            if (fallback) return fallback();
            throw error;
        }
    }

    private onSuccess() {
        if (this.state === 'HALF_OPEN') {
            this.state = 'CLOSED';
            this.failureCount = 0;
            console.log(`[CircuitBreaker:${this.name}] Recovered! Switching to CLOSED.`);
        }
        this.failureCount = 0; // Reset count on success in CLOSED state too
    }

    private onFailure(error: any) {
        this.failureCount++;
        this.lastFailureTime = Date.now();
        console.error(`[CircuitBreaker:${this.name}] Failure detected (${this.failureCount}/${this.options.failureThreshold}). Error:`, error);

        if (this.failureCount >= this.options.failureThreshold) {
            this.state = 'OPEN';
            console.error(`[CircuitBreaker:${this.name}] Threshold Reached! Circuit is now OPEN.`);
        }
    }

    getState(): CircuitState {
        return this.state;
    }

    getMetrics() {
        return {
            name: this.name,
            state: this.state,
            failures: this.failureCount,
            lastFailure: this.lastFailureTime ? new Date(this.lastFailureTime).toISOString() : null
        };
    }
}
