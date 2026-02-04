import { NextRequest, NextResponse } from 'next/server';
export const dynamic = 'force-dynamic';

import { LegalOnboardingService } from '@/domains/legal/onboarding.service';

/**

 * [HF-3] Endpoint para aceite de termos legais.
 */
export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const legalService = LegalOnboardingService;


        const { userId, empresaClienteId } = body;

        if (!userId || !empresaClienteId) {
            return NextResponse.json({ error: 'userId e empresaClienteId são obrigatórios.' }, { status: 400 });
        }

        const ipAddress = req.headers.get('x-forwarded-for') || 'unknown';
        const userAgent = req.headers.get('user-agent') || 'unknown';

        const acceptance = await legalService.acceptTerms({
            userId,
            empresaClienteId,
            ipAddress,
            userAgent
        });

        return NextResponse.json({
            success: true,
            acceptanceId: acceptance.id,
            message: 'Termos aceitos com sucesso. IA e Copilot ativados para este contrato.'
        });

    } catch (error: any) {
        console.error('[LegalAPI] Error accepting terms:', error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
