
import prisma from '@/lib/prisma';

export type NotificationChannel = 'IN_APP' | 'EMAIL' | 'WHATSAPP';
export type NotificationSeverity = 'INFO' | 'WARNING' | 'CRITICAL';

export interface NotificationPayload {
    userId: string;
    title: string;
    message: string;
    severity?: NotificationSeverity;
    channels?: NotificationChannel[];
    metadata?: any;
}

export const NotificationService = {
    /**
     * Envia uma notificação para os canais selecionados.
     */
    async send(payload: NotificationPayload) {
        const channels = payload.channels || ['IN_APP'];
        const severity = payload.severity || 'INFO';

        console.log(`[NotificationService] Dispatching [${severity}] "${payload.title}" to [${channels.join(', ')}]`);

        const promises = channels.map(channel => this.dispatchToChannel(channel, payload));
        await Promise.all(promises);

        return true;
    },

    async dispatchToChannel(channel: NotificationChannel, payload: NotificationPayload) {
        switch (channel) {
            case 'IN_APP':
                // Persistir no banco para o Notification Center
                // [MOCK] Usando tabela de Alert ou criar nova Notification
                // Por enquanto simulamos criando um log ou alerta
                /*
                await prisma.alert.create({
                    data: { ... }
                })
                */
               console.log(`[NotificationService] IN_APP: Saved to database for user ${payload.userId}`);
               break;

            case 'EMAIL':
                console.log(`[NotificationService] EMAIL: Sent to user ${payload.userId} (Mock Resend/SendGrid)`);
                break;

            case 'WHATSAPP':
                console.log(`[NotificationService] WHATSAPP: Sent via Gupshup/Twilio to ${payload.userId}`);
                break;
        }
    },

    /**
     * Recupera notificações não lidas para o usuário.
     */
    async getUnread(userId: string) {
        // [MOCK] Retorna lista estática por enquanto até termos a tabela final
        return [
            { id: 'n1', title: 'Cota de IA Crítica', message: 'Você utilizou 85% do seu plano.', severity: 'WARNING', time: '10 min atrás' },
            { id: 'n2', title: 'Fatura Disponível', message: 'Sua fatura de Janeiro foi fechada.', severity: 'INFO', time: '1 hora atrás' }
        ];
    }
};
