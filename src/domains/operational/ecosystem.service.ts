import prisma from '@/lib/prisma';
import { RiskForecastService } from './riskForecast.service';
import { SimulationService } from './simulation.service';

export interface GlobalPulse {
    ecosystemScore: string;
    totalCompanies: number;
    atRiskCompanies: number;
    totalFinancialExposure: number;
    clientHealth: Array<{
        companyId: string;
        name: string;
        score: string;
        trend: string;
        exposure: number;
    }>;
}

export const EcosystemService = {
    async getGlobalPulse(): Promise<GlobalPulse> {
        console.log('📡 [EcosystemService] Calculating Global Pulse...');
        
        const companies = await (prisma as any).empresaCliente.findMany({});
        const clientHealth: any[] = [];
        let totalExposure = 0;
        let atRiskCount = 0;

        for (const company of companies) {
            try {
                const forecast = await RiskForecastService.run(company.id);
                
                clientHealth.push({
                    companyId: company.id,
                    name: company.name || 'Empresa Sem Nome',
                    score: forecast.globalScore,
                    trend: forecast.trend,
                    exposure: forecast.financialImpact.nonComplianceRisk
                });

                totalExposure += forecast.financialImpact.nonComplianceRisk;
                if (['RED', 'CRITICAL', 'ORANGE', 'HIGH'].includes(forecast.globalScore)) {
                    atRiskCount++;
                }
            } catch (error) {
                console.error(`[EcosystemService] Error processing company ${company.id}:`, error);
            }
        }

        // Calculate Global Ecosystem Score
        let ecosystemScore = 'STABLE';
        const riskRatio = companies.length > 0 ? atRiskCount / companies.length : 0;
        
        if (riskRatio > 0.5) ecosystemScore = 'CRITICAL';
        else if (riskRatio > 0.2) ecosystemScore = 'WARNING';
        else if (riskRatio > 0) ecosystemScore = 'ATTENTION';

        return {
            ecosystemScore,
            totalCompanies: companies.length,
            atRiskCompanies: atRiskCount,
            totalFinancialExposure: totalExposure,
            clientHealth
        };
    },

    async runNocMovie() {
        console.log('🎬 [EcosystemService] Starting NOC Movie...');
        
        // Clean environment
        await (prisma as any).empresaCliente.deleteMany({});
        
        // 1. Create a "Green" company
        const c1 = await (prisma as any).empresaCliente.create({ data: { name: 'Companhia Delta (Estável)' } });
        // (Base state in RiskForecast usually results in GREEN if no expiries)
        
        // 2. Create a "Yellow" company (Future Risk Movie Scenario)
        const c2 = await (prisma as any).empresaCliente.create({ data: { name: 'Manufatura Beta (Alerta)' } });
        await SimulationService.runFutureRiskMovie(c2.id, 'noc-sys');

        // 3. Create a "Red" company (Critical Gap)
        const c3 = await (prisma as any).empresaCliente.create({ data: { name: 'Construção Alpha (Crítico)' } });
        // We'll simulate a critical state for C3 by adding an employee with noise but no EPI
        const unitRed = await (prisma as any).unidade.create({ data: { name: 'Canteiro Central', empresaClienteId: c3.id } });
        const empRed = await (prisma as any).employee.create({ data: { name: 'Ricardo Exposto', empresaClienteId: c3.id } });
        
        // Setup GHE Noise for C3
        const riskNoc = await (prisma as any).riskInventory.upsert({
            where: { id: 'risk-ruido-noc' },
            update: { agent: 'RUÍDO 100dB', type: 'FISICO' },
            create: { id: 'risk-ruido-noc', agent: 'RUÍDO 100dB', type: 'FISICO' }
        });
        const postoNoc = await (prisma as any).postoTrabalho.create({ data: { name: 'Área de Britagem', empresaClienteId: c3.id } });
        await (prisma as any).riskExposure.create({ data: { postoTrabalhoId: postoNoc.id, riskId: riskNoc.id, severity: 5, probability: 5 } });
        const gheNoc = await (prisma as any).ghe.create({ data: { name: 'Operação Britadeira', empresaClienteId: c3.id } });
        await (prisma as any).gHEComposition.create({ data: { gheId: gheNoc.id, postoId: postoNoc.id, cargoId: 'cargo-1' } });
        
        await (prisma as any).employmentHistory.create({
            data: { employeeId: empRed.id, unidadeId: unitRed.id, gheId: gheNoc.id, startDate: new Date(), endDate: null, authorId: 'noc-sys' }
        });

        return { success: true, companies: [c1.id, c2.id, c3.id] };
    }
};
