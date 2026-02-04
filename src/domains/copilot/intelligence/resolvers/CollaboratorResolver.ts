
import { CopilotContextFrame } from '@/domains/ai/services/copilot-context.service';

export const CollaboratorResolver = {
    // 1. Estou apto para trabalhar hoje?
    async resolveFitnessCheck(frame: CopilotContextFrame) {
        // [Phase 48] Real Data from getEmployeeDashboard
        const target = frame.operational?.employeeTarget;
        if (!target || !target.health) return "Não consegui acessar seus dados de saúde ocupacional.";

        const { asoStatus, lastAsoDate } = target.health;
        const risks = target.risks || [];

        const isApto = asoStatus === 'VALID';
        const statusLabel = isApto ? 'APTO' : 'INAPTO (Pendente/Vencido)';
        const lastDate = lastAsoDate ? new Date(lastAsoDate).toLocaleDateString('pt-BR') : 'N/A';

        // Simple heuristic for validity (assuming 1 year for now, real logic in PCMSO service)
        const validUntil = lastAsoDate ? new Date(new Date(lastAsoDate).getTime() + (365 * 24 * 60 * 60 * 1000)).toLocaleDateString('pt-BR') : '---';

        const response: any = {
            answer: `Você está **${statusLabel}**.
Último ASO: ${lastDate} (Válido até aprox. ${validUntil}).
Seu cargo envolve exposição a: ${risks.length > 0 ? risks.map((r: any) => r.agent || r.type).join(', ') : 'Nenhum risco cadastrado'}.
${!isApto ? '⚠️ Procure o RH imediatamente.' : 'Nenhuma pendência impede sua atividade hoje.'}`
        };

        if (!isApto) {
            response.suggestedActions = [
                {
                    type: 'REQUEST_ASO_RENEWAL',
                    label: 'Solicitar Renovação',
                    description: 'Inicia o processo de renovação do ASO.',
                    payload: { employeeId: target.id },
                    requiresConfirmation: true
                }
            ];

            // If there are risks, suggest scheduling the exam too
            if (risks.length > 0) {
                response.suggestedActions.push({
                    type: 'REQUEST_COMPLEMENTARY_EXAM',
                    label: 'Solicitar Exames Regulares',
                    description: 'Solicita a bateria de exames complementares prevista no seu PCMSO.',
                    payload: { 
                        employeeId: target.id,
                        examCode: 'EXAM-CLIN-01', // Starting with clinical
                        origin: 'PCMSO_AUTO'
                    },
                    requiresConfirmation: true
                });
            }
        }

        return response;
    },

    // 2. Meus EPIs estão corretos e válidos?
    async resolveEpiCheck(frame: CopilotContextFrame) {
        const target = frame.operational?.employeeTarget;
        if (!target) return "Dados de EPI indisponíveis.";

        const epis = target.evidence?.epis || [];
        
        // Check for expiring EPIs
        const expiring = epis.filter((e: any) => {
             if (!e.lifeDays || !e.deliveryDate) return false;
             const expiry = new Date(new Date(e.deliveryDate).getTime() + (e.lifeDays * 24 * 60 * 60 * 1000));
             const daysLeft = Math.ceil((expiry.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
             return daysLeft < 30; // Warn if < 30 days
        });

        let answer = `Você possui ${epis.length} EPIs em sua cautela. `;
        
        const response: any = { answer };

        if (expiring.length > 0) {
            response.answer += `\n⚠️ Atenção: ${expiring.length} EPI(s) vencem em breve (ex: ${expiring[0].epi}).`;
            
            // Suggest Action for the first expiring EPI
            response.suggestedActions = [{
                type: 'REGISTER_EPI_DELIVERY',
                label: 'Registrar Entrega de EPI',
                description: `Registra a renovação do EPI: ${expiring[0].epi}.`,
                payload: { 
                    employeeId: target.id,
                    epiId: expiring[0].id || 'unknown',
                    ca: expiring[0].ca || '0000',
                    quantity: 1,
                    reason: 'Renovação por vencimento'
                },
                requiresConfirmation: true
            }];
        } else {
            response.answer += "Todos dentro do prazo de validade estimado.";
        }

        return response;
    },

    // 3. Por que preciso fazer este exame?
    async resolveExamExplanation(frame: CopilotContextFrame, context: any) {
        const target = frame.operational?.employeeTarget;
        const examName = context?.examName || "este exame"; // Context provided by UI trigger
        
        // Try to find the risk that triggers exams
        // In real PCMSO engine, we map Exam -> Risk. Here we infer from Risk list.
        const risks = target?.risks || [];
        
        if (risks.length > 0) {
            const riskNames = risks.map((r: any) => r.agent).join(', ');
            const response: any = {
                answer: `O exame '${examName}' é exigido devido à sua exposição aos riscos: **${riskNames}**, conforme definido no PCMSO e na NR-07.`
            };

            response.suggestedActions = [{
                type: 'REQUEST_COMPLEMENTARY_EXAM',
                label: `Solicitar ${examName}`,
                description: 'Inicia o processo formal de requisição deste exame técnico.',
                payload: { 
                    employeeId: target.id,
                    examCode: context?.examCode || 'EXAM-GENERIC-01',
                    origin: 'AI_EXPLANATION'
                },
                requiresConfirmation: true
            }];
            return response;
        }

        return `O exame '${examName}' faz parte do protocolo padrão do seu cargo para monitoramento preventivo.`;
    }
};
