
const { createHmac } = require('crypto');

// MOCK SERVICE (Replicating exact logic from webpack.service.ts)
const WebhookService = {
    async subscribe(userId, url, events) {
        const secret = 'whsec_' + Math.random().toString(36).substring(7);
        const subscription = {
            id: `sub-${Date.now()}`,
            url,
            events,
            secret,
            isActive: true
        };
        console.log(`[WebhookService] Subscribed ${url}`);
        return subscription;
    },

    async dispatch(event, payload) {
        console.log(`[WebhookService] Dispatching event ${event}...`);
        
        // Mock Subscriber
        const subscribers = [
            { id: 'mock-sub-1', url: 'https://webhook.site/mock-endpoint', secret: 'whsec_test', isActive: true, events: [event] }
        ];

        const promises = subscribers.map(sub => this.sendToSubscriber(sub, event, payload));
        await Promise.all(promises);
    },

    async sendToSubscriber(sub, event, payload) {
        const timestamp = Math.floor(Date.now() / 1000);
        const signaturePayload = `${timestamp}.${JSON.stringify(payload)}`;
        const signature = createHmac('sha256', sub.secret).update(signaturePayload).digest('hex');

        console.log(`[WebhookService] POST ${sub.url}`);
        console.log(`   Headers: X-Orkesst-Signature: t=${timestamp},v1=${signature}`);
        console.log(`   Body:`, JSON.stringify(payload));
        return true;
    }
};

// SIMULATION
async function run() {
    try {
        console.log('--- STARTING WEBHOOK FLOW ---');
        
        // 1. Subscribe
        const sub = await WebhookService.subscribe('dev-user-1', 'https://my-api.com/hooks', ['ASO_DONE']);
        console.log('Subscription created:', sub.id);

        // 2. Trigger Event (Simulating ASO completion)
        const eventPayload = {
            id: 'evt-123',
            type: 'ASO_DONE',
            employeeId: 'emp-001',
            status: 'COMPLETED'
        };

        await WebhookService.dispatch('ASO_DONE', eventPayload);
        
        console.log('--- SUCCESS ---');
    } catch (e) {
        console.error('--- FAILURE ---', e);
    }
}

run();
