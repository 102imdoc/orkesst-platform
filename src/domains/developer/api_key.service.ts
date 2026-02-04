
import { randomBytes, createHash } from 'crypto';
import prisma from '@/lib/prisma';

export interface ApiKey {
    id: string;
    keyMasked: string; // orkesst_live_...XXXX
    scope: 'READ_ONLY' | 'FULL_ACCESS';
    isActive: boolean;
    createdAt: Date;
    lastUsedAt?: Date;
}

export const ApiKeyService = {
    /**
     * Gera uma nova API Key segura.
     * Retorna a chave completa (apenas uma vez) e o objeto persistido.
     */
    async createKey(userId: string, scope: 'READ_ONLY' | 'FULL_ACCESS' = 'READ_ONLY'): Promise<{ key: string; meta: ApiKey }> {
        const prefix = 'orkesst_live_';
        const randomPart = randomBytes(24).toString('hex');
        const key = `${prefix}${randomPart}`;
        
        // Hash para armazenamento seguro
        const hash = createHash('sha256').update(key).digest('hex');
        const keyMasked = `${prefix}...${randomPart.slice(-4)}`;

        // [MOCK] Persistência
        // await prisma.apiKey.create({ ... })
        const meta: ApiKey = {
            id: `key-${Date.now()}`,
            keyMasked,
            scope,
            isActive: true,
            createdAt: new Date()
        };

        console.log(`[ApiKeyService] Created key for user ${userId}: ${keyMasked}`);
        return { key, meta };
    },

    /**
     * Valida uma chave de API recebida no request.
     */
    async validateKey(key: string): Promise<{ valid: boolean; scope?: string; userId?: string }> {
        if (!key || !key.startsWith('orkesst_live_')) return { valid: false };

        // [MOCK] Simulação de validação
        // const hash = createHash('sha256').update(key).digest('hex');
        // const found = await prisma.apiKey.findFirst({ where: { hash, isActive: true } });
        
        // Para fins de dev, qualquer chave válida no formato passa
        console.log(`[ApiKeyService] Validating key: ${key.slice(0, 15)}...`);
        return { valid: true, scope: 'FULL_ACCESS', userId: 'mock-user-id' };
    },

    /**
     * Revoga uma chave.
     */
    async revokeKey(keyId: string) {
        // [MOCK] prisma.apiKey.update(...)
        console.log(`[ApiKeyService] Revoked key ${keyId}`);
        return true;
    }
};
