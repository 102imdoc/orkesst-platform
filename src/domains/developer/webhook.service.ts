
import { createHmac } from 'crypto';

export type WebhookEvent = 'ASO_DONE' | 'RISK_HIGH' | 'QUOTA_EXCEEDED' | 'BILLING_ISSUED';

export interface WebhookSubscription {
    id: string;
    url: string;
    events: WebhookEvent[];
    secret: string;
    isActive: boolean;
}

export const WebhookService = {
    /**
     * Registra um novo endpoint para receber webhooks.
     */
    async subscribe(userId: string, url: string, events: WebhookEvent[]): Promise<WebhookSubscription> {
        const secret = 'whsec_' + Math.random().toString(36).substring(7); // Mock secret
        
        const subscription: WebhookSubscription = {
            id: `sub-${Date.now()}`,
            url,
            events,
            secret,
            isActive: true
        };

        console.log(`[WebhookService] Subscribed ${url} to events: ${events.join(', ')}`);
        return subscription;
    },

    /**
     * Dispara um evento para todos os subscribers relevantes.
     */
    async dispatch(event: WebhookEvent, payload: any) {
        console.log(`[WebhookService] Dispatching event ${event}...`);
        
        // [MOCK] Buscar subscribers do banco
        // const subscribers = await prisma.webhookSubscription.findMany({ where: { events: { has: event } } });
        
        const subscribers = [
            { id: 'mock-sub-1', url: 'https://webhook.site/mock-endpoint', secret: 'whsec_test', isActive: true, events: [event] }
        ];

        const promises = subscribers.map(sub => this.sendToSubscriber(sub, event, payload));
        await Promise.all(promises);
    },

    async sendToSubscriber(sub: WebhookSubscription, event: WebhookEvent, payload: any) {
        const timestamp = Math.floor(Date.now() / 1000);
        const signaturePayload = `${timestamp}.${JSON.stringify(payload)}`;
        const signature = createHmac('sha256', sub.secret).update(signaturePayload).digest('hex');

        console.log(`[WebhookService] POST ${sub.url}`);
        console.log(`   Headers: X-Orkesst-Signature: t=${timestamp},v1=${signature}`);
        console.log(`   Body:`, JSON.stringify(payload));
        
        // [MOCK] Não fazer fetch real para evitar chamadas externas não autorizadas
        // await fetch(sub.url, { ... });
        return true;
    }
};
