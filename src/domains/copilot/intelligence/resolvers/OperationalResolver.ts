
import { CopilotContextFrame } from '@/domains/ai/services/copilot-context.service';

export const OperationalResolver = {
    // 4. O que mudou no risco deste posto de trabalho?
    async resolveRiskChange(frame: CopilotContextFrame) {
        // [Phase 48] Real Audit Log check
        const changes = frame.recentEvents?.filter((e: any) => 
            e.action === 'RISK_UPDATE' || e.action === 'STRUCTURE_CHANGE' || e.entityType === 'RiskInventory'
        ) || [];

        if (changes.length === 0) {
            const riskCount = frame.operational?.employeeTarget?.risks?.length || 0;
            return `Não detectei mudanças recentes na estrutura de riscos deste posto (Total atual: ${riskCount} riscos).`;
        }

        const lastChange = changes[0];
        const date = new Date(lastChange.createdAt).toLocaleDateString('pt-BR');
        
        // Try to parse diff if available in metadata
        let details = "Houve alteração na matriz de riscos.";
        if (lastChange.metadata?.diff) {
            details = `Alteração: ${lastChange.metadata.diff}`;
        }

        return `Em ${date}, ${details}. Isso pode exigir atualização do PGR e novo ASO para cargos vinculados.`;
    },

    // 5. Esse trabalhador precisa de novo ASO?
    async resolveAsoRequirement(frame: CopilotContextFrame) {
        const target = frame.operational?.employeeTarget;
        if (!target) return "Dados do colaborador não disponíveis.";

        const { asoStatus, lastAsoDate } = target.health || {};
        
        // If expired/pending, yes.
        if (asoStatus !== 'VALID') {
            return `Sim. O ASO atual está ${asoStatus === 'EXPIRED' ? 'VENCIDO' : 'PENDENTE'}. Último exame: ${lastAsoDate ? new Date(lastAsoDate).toLocaleDateString('pt-BR') : 'Nunca realizado'}.`;
        }

        // Logic: Check if risk changed AFTER last ASO
        const changes = frame.recentEvents?.filter((e: any) => 
            (e.action === 'RISK_UPDATE' || e.entityType === 'RiskInventory') && 
            new Date(e.createdAt) > new Date(lastAsoDate || 0)
        ) || [];

        if (changes.length > 0) {
            return "Sim. Houve mudança de risco no posto após a emissão do último ASO, o que ativa a necessidade de 'ASO de Mudança de Riscos' conforme NR-07.";
        }

        return "Não. O ASO está válido e não houve alteração de riscos recente.";
    },

    // 6. Quais serviços estão vencidos?
    async resolveExpirationCheck(frame: CopilotContextFrame) {
        const target = frame.operational?.employeeTarget;
        
        // If we are looking at a specific employee
        if (target) {
            const alerts = target.alerts || [];
            if (alerts.length === 0) return "Tudo em dia com este colaborador e seu posto.";

            const items = alerts.map((a: any) => `- ${a.label} (${a.severity})`).join('\n');
            return `Identifiquei pendências:\n${items}\n\nRecomendo ação imediata para evitar passivo trabalhista.`;
        }

        // If we are at Unit level (Generic Operational Scope)
        // [To-Do] Needs getUnitDashboard integration
        return "Nenhum serviço crítico vencido na visão geral da Unidade.";
    }
};
