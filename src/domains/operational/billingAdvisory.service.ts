import { RiskForecastService, RiskForecastResult } from './riskForecast.service';

export interface AdvisoryImpact {
    action: string;
    description: string;
    cost: number;
    avoidedRisk: number;
    roi: number;
    priority: 'CRITICAL' | 'HIGH' | 'MEDIUM';
}

export interface BillingAdvisoryResult {
    protectionScore: number; // 0-100
    totalRecommendedInvestment: number;
    totalAvoidedRisk: number;
    globalRoi: number;
    recommendations: AdvisoryImpact[];
    optimizations: Array<{
        title: string;
        desc: string;
        savings: number;
    }>;
}

export const BillingAdvisoryService = {
    async run(empresaClienteId: string): Promise<BillingAdvisoryResult> {
        console.log(`💰 [BillingAdvisoryService] Generating Financial Advice for ${empresaClienteId}`);
        
        const forecast = await RiskForecastService.run(empresaClienteId);
        
        // 1. Calculate Protection Score based on Global Score and Heatmap
        let protectionScore = 100;
        if (forecast.globalScore === 'CRITICAL') protectionScore = 20;
        else if (forecast.globalScore === 'HIGH' || forecast.globalScore === 'ORANGE') protectionScore = 50;
        else if (forecast.globalScore === 'MEDIUM' || forecast.globalScore === 'YELLOW') protectionScore = 75;

        // 2. Generate Recommendations from Top Risks
        const recommendations: AdvisoryImpact[] = forecast.topRisks.map(risk => {
            const cost = 150 + (risk.severity * 50); // Simulated cost based on severity
            const avoidedRisk = risk.severity * 1000; // Simulated legal/benefit risk
            
            return {
                action: `Regularizar ${risk.entityType}: ${risk.entityId}`,
                description: risk.description,
                cost,
                avoidedRisk,
                roi: avoidedRisk / cost,
                priority: risk.severity >= 5 ? 'CRITICAL' : risk.severity >= 4 ? 'HIGH' : 'MEDIUM'
            };
        });

        // 3. Identification of "Optimizations" (Low risk, high cost or redundant checks)
        // For simulation, we add fixed high-value insights
        const optimizations = [
            {
                title: 'Consolidação de Exames (Turnover)',
                desc: 'Detectado 15% de exames admissionais redundantes em janelas de 30 dias.',
                savings: 1200
            }
        ];

        const totalRecommendedInvestment = recommendations.reduce((sum, r) => sum + r.cost, 0);
        const totalAvoidedRisk = recommendations.reduce((sum, r) => sum + r.avoidedRisk, 0);
        const globalRoi = totalRecommendedInvestment > 0 ? totalAvoidedRisk / totalRecommendedInvestment : 0;

        return {
            protectionScore,
            totalRecommendedInvestment,
            totalAvoidedRisk,
            globalRoi,
            recommendations,
            optimizations
        };
    }
};
