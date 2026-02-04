import { NextRequest, NextResponse } from 'next/server';
export const dynamic = 'force-dynamic';

import { IssueInvoiceToGatewayService } from '@/domains/billing/issue-invoice.service';



/**
 * [B3] API de Emissão de Cobrança
 * POST /api/billing/issue
 * 
 * Controller fino: Valida entrada básica e delega para o domínio.
 */
export async function POST(req: NextRequest) {
    try {
    const issueService = IssueInvoiceToGatewayService;

        const body = await req.json();
        const { invoiceId } = body;

        if (!invoiceId) {
            return NextResponse.json({ error: 'invoiceId is required' }, { status: 400 });
        }

        // [B3] Delegação para o Serviço Orquestrador (Coração do Bloco B)
        const updatedInvoice = await issueService.execute(invoiceId);

        return NextResponse.json({
            success: true,
            invoice: {
                id: updatedInvoice.id,
                status: updatedInvoice.status
            }
        });
    } catch (error: any) {
        console.error('[Billing API] Error issuing invoice:', error.message);

        // Tratamento de erros de domínio
        return NextResponse.json(
            { error: error.message || 'Internal Server Error' },
            { status: 400 } // Geralmente erro de pré-condição no Bloco B
        );
    }
}
