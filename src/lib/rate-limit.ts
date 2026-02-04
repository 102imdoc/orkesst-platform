import prisma from './prisma';
import { SignalService } from '../domains/billing/signal.service';

const signalService = SignalService;

interface RateLimitConfig {
    points: number;
    duration: number; // segundos
}

/**
 * [H2] RateLimitService
 * Gerencia limites semânticos por clínica e serviço.
 * Evita loops de IA, flood de APIs e estouro de quotas técnicas.
 */
export class RateLimitService {
    // Simulação de store (em prod: Redis)
    private static store = new Map<string, { points: number; resetAt: number }>();

    /**
     * Verifica se uma ação está dentro do limite.
     */
    async checkLimit(empresaClienteId: string, serviceKey: string, config: RateLimitConfig) {
        const key = `${empresaClienteId}:${serviceKey}`;
        const now = Date.now();
        const bucket = RateLimitService.store.get(key);

        if (!bucket || now > bucket.resetAt) {
            RateLimitService.store.set(key, {
                points: config.points - 1,
                resetAt: now + (config.duration * 1000)
            });
            return true;
        }

        if (bucket.points > 0) {
            bucket.points--;
            return true;
        }

        // LIMITE ATINGIDO
        console.warn(`[RateLimit] Limit reached for ${key}. Points: ${config.points} in ${config.duration}s`);

        // [G2] Emitir Sinal de Alerta
        await signalService.emit({
            type: 'QUOTA_THRESHOLD',
            severity: 'MEDIUM',
            empresaClienteId,
            context: { serviceKey, limit: config.points }
        });

        return false;
    }

    /**
     * Helper para limites de domínio comuns.
     */
    async checkESocialLimit(empresaClienteId: string) {
        return this.checkLimit(empresaClienteId, 'ESOCIAL_SEND', { points: 50, duration: 60 });
    }

    async checkAIInsightLimit(empresaClienteId: string) {
        return this.checkLimit(empresaClienteId, 'AI_INSIGHT', { points: 10, duration: 3600 });
    }
}
