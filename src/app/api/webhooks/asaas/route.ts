import { NextRequest, NextResponse } from 'next/server';
export const dynamic = 'force-dynamic';

import { ProcessAsaasWebhookService } from '@/domains/billing-gateway/asaas-webhook.service';
import prisma from '@/lib/prisma';



/**
 * [C1] Endpoint de Webhook ASAAS
 * POST /api/webhooks/asaas
 * 
 * Controller fino: Valida assinatura, persiste log bruto e delega.
 */
export async function POST(req: NextRequest) {
    try {
    const webhookService = ProcessAsaasWebhookService;

        const body = await req.json();
        const signature = req.headers.get('asaas-access-token');

        // [C1] Validação de Assinatura (Segurança Básica)
        // Em prod, o token viria de uma variável de ambiente por clínica ou global
        const WEBHOOK_TOKEN = process.env.ASAAS_WEBHOOK_TOKEN;
        if (WEBHOOK_TOKEN && signature !== WEBHOOK_TOKEN) {
            console.warn('[ASAAS Webhook] Invalid signature received.');
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        // [C1/C5] Persistência bruta e delegação
        // A inteligência de idempotência e processamento está no serviço
        await webhookService.execute(body);

        return NextResponse.json({ received: true });
    } catch (error: any) {
        console.error('[ASAAS Webhook] Critical Error:', error.message);

        // Retornamos 200/202 para o gateway não ficar tentando reenvios infinitos 
        // se o erro for de lógica, mas aqui retornamos 500 para sinalizar falha técnica
        return NextResponse.json(
            { error: 'Internal Server Error' },
            { status: 500 }
        );
    }
}
