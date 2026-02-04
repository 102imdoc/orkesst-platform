
import prisma from '@/lib/prisma';
import { CircuitBreaker } from '@/lib/reliability/circuit_breaker';

export interface HealthCheckResult {
    status: 'HEALTHY' | 'DEGRADED' | 'DOWN';
    checks: Record<string, 'UP' | 'DOWN' | 'SLOW'>;
    timestamp: Date;
    uptime: number;
}

// Breaker para proteger o próprio health check de sobrecarregar banco instável
const dbBreaker = new CircuitBreaker('HealthCheck_DB', { failureThreshold: 5, resetTimeout: 10000 });

export const DiagnosticService = {
    async checkDatabase(): Promise<'UP' | 'DOWN' | 'SLOW'> {
        const start = Date.now();
        try {
            await dbBreaker.execute(async () => {
                // Mock ping or simple query
                await (prisma as any).$queryRaw`SELECT 1`; 
            });
            const duration = Date.now() - start;
            return duration > 500 ? 'SLOW' : 'UP';
        } catch (error) {
            return 'DOWN';
        }
    },

    async checkIntegrations(): Promise<Record<string, 'UP' | 'DOWN'>> {
        // [MOCK] Simulação de verificação de serviços externos
        return {
            'ASAAS_PAYMENTS': 'UP',
            'OPENAI_GATEWAY': 'UP',
            'WHATSAPP_API': 'UP'
        };
    },

    async getSystemHealth(): Promise<HealthCheckResult> {
        const dbStatus = await this.checkDatabase();
        const integrations = await this.checkIntegrations();
        
        const isHealthy = dbStatus === 'UP' && Object.values(integrations).every(s => s === 'UP');
        const isDown = dbStatus === 'DOWN';

        return {
            status: isHealthy ? 'HEALTHY' : isDown ? 'DOWN' : 'DEGRADED',
            checks: {
                DATABASE: dbStatus,
                ...integrations
            },
            timestamp: new Date(),
            uptime: process.uptime()
        };
    }
};
