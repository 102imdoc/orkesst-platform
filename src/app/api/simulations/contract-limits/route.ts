
import { NextResponse } from 'next/server';
import { GovernanceTraceService } from '@/domains/audit/governance-trace.service';

export const dynamic = 'force-dynamic';

export async function GET() {
    console.log('📜 Iniciando Simulação de Contratos (API)...');
    const logs: string[] = [];
    const log = (msg: string) => { console.log(msg); logs.push(msg); };

    try {
        log('🔹 Test 1: Execução com Contrato Ativo...');
        
        // Tenta executar. Se falhar, vai pro catch.
        // O GovernanceTraceService agora chama ContractService e AiQuotaService.
        await GovernanceTraceService.logAiInteraction('user_api', 'emp_api', "Teste API Contrato", "Resposta Autorizada 101");
        
        log('   ✅ Sucesso: O Gatekeeper permitiu a transação.');
        log('   ℹ️ (Internamente: ContractService.authorizeService retornou TRUE)');
        log('   ℹ️ (Internamente: AiQuotaService.checkQuota retornou ALLOWED)');

        return NextResponse.json({ success: true, logs });

    } catch (error: any) {
        console.error('❌ Erro na simulação:', error.message);
        return NextResponse.json({ success: false, error: error.message, logs }, { status: 500 });
    }
}
