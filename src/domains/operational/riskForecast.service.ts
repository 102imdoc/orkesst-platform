import prisma from '@/lib/prisma';
import { PcmsoService } from './pcmso.service';

export type RiskForecastResult = {
    globalScore: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
    trend: "IMPROVING" | "STABLE" | "WORSENING";
    unitHeatmap: any[];
    topRisks: any[];
    financialImpact: {
        regularizationCost: number;
        nonComplianceRisk: number;
        roi: number;
    };
    timeline: any[];
};

export const RiskForecastService = {
    async run(empresaClienteId: string): Promise<RiskForecastResult> {
        console.log(`[RiskForecastService] Generating forecast for company ${empresaClienteId}...`);

        // 1. Fetch all employees in the company
        const employees = await (prisma as any).employee.findMany({
            where: { empresaClienteId }
        });

        const topRisks: any[] = [];
        const unitsData: Record<string, any> = {};
        const now = new Date();

        let criticalCount = 0;
        let highCount = 0;

        for (const emp of employees) {
            // [Phase 58] Manual relation fetch for Mock Prisma
            const histories = await (prisma as any).employmentHistory.findMany({
                where: { employeeId: emp.id, endDate: null }
            });
            const history = histories[0];
            
            if (!history) continue;

            const unit = await (prisma as any).unidade.findUnique({ where: { id: history.unidadeId } });
            if (!unit) continue;

            const unitId = unit.id;
            const unitName = unit.name;

            if (!unitsData[unitId]) {
                unitsData[unitId] = {
                    id: unitId,
                    name: unitName,
                    scores: { '0-15d': 'GREEN', '16-30d': 'GREEN', '31-60d': 'GREEN' }
                };
            }

            // Sync GHE for PCMSO
            const ghe = await (prisma as any).ghe.findUnique({ where: { id: history.gheId } });
            const gheName = ghe?.name || 'GHE Desconhecido';

            // Check EPIs and ASOs for this employee
            const exams = history.gheId ? await PcmsoService.getRequiredExamsByGhe(history.gheId, emp.id) : [];
            
            for (const exam of exams) {
                if (exam.mitigationGap) {
                    // Current gap is already bad
                    unitsData[unitId].scores['0-15d'] = 'RED';
                    criticalCount++;
                    
                    topRisks.push({
                        entityType: 'GHE',
                        entityId: history.gheId,
                        description: `${gheName} — ${exam.name}`,
                        cause: `Mitigação Inválida: ${exam.mitigationGap}`,
                        expectedImpact: 'Inaptidão Imediata',
                        affectedEmployees: 1, // Simplified
                        deadline: new Date(),
                        severity: 5
                    });
                }
            }

            // Predictive part: Scan for expiries in the next 60 days
            const epiDeliveries = await (prisma as any).epiDelivery.findMany({
                where: { employeeId: emp.id }
            });

            for (const delivery of epiDeliveries) {
                if (!delivery.expiryDate) continue;
                const expiry = new Date(delivery.expiryDate);
                const diffDays = Math.ceil((expiry.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));

                if (diffDays > 0 && diffDays <= 60) {
                    const window = diffDays <= 15 ? '0-15d' : (diffDays <= 30 ? '16-30d' : '31-60d');
                    const color = diffDays <= 15 ? 'RED' : (diffDays <= 30 ? 'ORANGE' : 'YELLOW');
                    
                    // Update heatmap if current color is more severe
                    const currentScore = unitsData[unitId].scores[window];
                    if (color === 'RED' || (color === 'ORANGE' && currentScore !== 'RED')) {
                        unitsData[unitId].scores[window] = color;
                    }

                    if (diffDays <= 30) highCount++;

                    topRisks.push({
                        entityType: 'EMPLOYEE',
                        entityId: emp.id,
                        description: `${emp.name} — Vencimento de EPI`,
                        cause: `EPI vence em ${diffDays} dias`,
                        expectedImpact: 'Bloqueio de Aptidão',
                        affectedEmployees: 1,
                        deadline: expiry,
                        severity: diffDays <= 15 ? 4 : 3
                    });
                }
            }
        }

        // Global Score Logic
        let globalScore: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL" = "LOW";
        if (criticalCount > 0) globalScore = "CRITICAL";
        else if (highCount > 5) globalScore = "HIGH";
        else if (highCount > 0) globalScore = "MEDIUM";

        // Financial Impact (Mock logic for now)
        const regularizationCost = (criticalCount + highCount) * 450;
        const nonComplianceRisk = (criticalCount * 5000) + (highCount * 1500);

        return {
            globalScore,
            trend: "WORSENING", // Mock
            unitHeatmap: Object.values(unitsData),
            topRisks: topRisks.sort((a, b) => b.severity - a.severity).slice(0, 10),
            financialImpact: {
                regularizationCost,
                nonComplianceRisk,
                roi: nonComplianceRisk / (regularizationCost || 1)
            },
            timeline: [
                { date: now.toISOString(), event: "Hoje", status: "Monitorado" },
                { date: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString(), event: "Pico de Vencimentos", status: "Alerta" }
            ]
        };
    }
};
