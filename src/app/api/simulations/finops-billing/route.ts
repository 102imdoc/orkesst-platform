
import { NextResponse } from 'next/server';
import { GovernanceTraceService } from '@/domains/audit/governance-trace.service';
import { BillingService } from '@/domains/billing/services/billing.service';

export const dynamic = 'force-dynamic';

/**
 * SIMULAÇÃO: Stress Test de FinOps & Billing (API Route)
 * GET /api/simulations/finops-billing
 */
export async function GET() {
    console.log('💰 Iniciando Simulação FinOps (API)...');
    const logs: string[] = [];
    const log = (msg: string) => { console.log(msg); logs.push(msg); };

    try {
        const EMPLOYEES = ['emp_123', 'emp_456', 'emp_789'];
        const USER = 'user_sim_finops';
        let totalSimulatedCost = 0;

        // 1. GERAR CONSUMO (IA Traces)
        log('🤖 Gerando Tráfego de IA (Forensic Traces)...');
        
        for (const empId of EMPLOYEES) {
            const prompt = "Analise este ASO e compare com o PCMSO da Unidade Alpha para verificar inconsistências no risco Ruído.";
            const response = "Análise Forense: O ASO indica aptidão, mas o PCMSO exige audiometria semestral (S-2220 inconsistente). Risco Ruído acima de 85dB requer PCA.";
            
            // Logar
            const record = await GovernanceTraceService.logAiInteraction(USER, empId, prompt, response);
            
            const meta: any = record.metadata;
            if (meta?.cost) {
                const msg = `   💲 Custo Capturado: ${meta.cost.currency} ${meta.cost.value} (${meta.tokens.total} tokens, User: ${empId})`;
                log(msg);
                totalSimulatedCost += meta.cost.value;
            }
        }

        log(`\n📊 Total de Custo Gerado na Sessão: R$ ${totalSimulatedCost.toFixed(4)}`);

        // 2. CONSOLIDAR FATURA
        log('\n🧾 Consolidando Fatura Mensal (BillingService)...');
        const snapshot = await BillingService.consolidateUsage('2026-01');
        log(`   Snapshot Calculado: Total Billed R$ ${snapshot.totalBilled}`);

        // 3. DISPARAR COBRANÇA
        log('\n💳 Disparando Gateway de Pagamento (Asaas)...');
        const invoice = await BillingService.triggerInvoice('cli_orkesst_demo', snapshot.totalBilled);
        log(`   ✅ Fatura Criada: ${invoice.invoiceId} [${invoice.status}]`);
        log(`   🔗 Link de Pagamento: ${invoice.paymentLink}`);

        return NextResponse.json({
            success: true,
            logs,
            invoice,
            snapshot
        });

    } catch (error: any) {
        console.error('❌ Erro na simulação FinOps:', error);
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}
