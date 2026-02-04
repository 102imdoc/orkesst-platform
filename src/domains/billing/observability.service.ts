import prisma from '@/lib/prisma';

/**
 * [G1] FinancialObservabilityService
 * Agregador de métricas semânticas de domínio focado em decisão executiva.
 */
export class FinancialObservabilityService {
    /**
     * Consolida KPIs financeiros para uma clínica.
     */
    async getExecutiveKPIs(empresaClienteId: string) {
        console.log(`[FinancialObservabilityService] Calculating KPIs for Client ${empresaClienteId}`);

        const now = new Date();
        const currentMonth = now.getMonth() + 1;
        const currentYear = now.getFullYear();

        // 1. Métricas de Receita (Mês Atual)
        const monthlyInvoices = await (prisma as any).invoice.findMany({
            where: {
                contrato: { empresaClienteId },
                competenceMonth: currentMonth,
                competenceYear: currentYear,
                status: { not: 'CANCELED' }
            },
            include: { payments: true }
        });

        const faturamentoEmitido = monthlyInvoices.reduce((acc: number, inv: any) => acc + Number(inv.totalAmount), 0);
        const faturamentoRecebido = monthlyInvoices.reduce((acc: number, inv: any) =>
            acc + (inv.payments as any[]).reduce((pAcc, p) => pAcc + Number(p.amount), 0), 0
        );

        // 2. Métricas de Risco (Geral)
        const overdueInvoices = await (prisma as any).invoice.findMany({
            where: {
                contrato: { empresaClienteId },
                status: 'OVERDUE'
            }
        });

        const faturamentoEmRisco = overdueInvoices.reduce((acc: number, inv: any) => acc + Number(inv.totalAmount), 0);

        // 3. Contratos próximos do limite financeiro (80%+)
        const riskyContracts = await (prisma as any).contrato.findMany({
            where: {
                empresaClienteId,
                status: 'ACTIVE'
            },
            include: {
                versions: { where: { validTo: null } },
                invoices: { where: { status: { in: ['OPEN', 'EXTERNAL_PENDING', 'PAID_PARTIAL', 'OVERDUE'] } } }
            }
        });

        const contractsWithExposure = riskyContracts.map((c: any) => {
            const version = c.versions[0];
            const limit = Number(version?.totalFinancialLimit || 0);
            const exposure = c.invoices.reduce((acc: number, inv: any) => acc + Number(inv.totalAmount), 0);
            const ratio = limit > 0 ? (exposure / limit) : 0;

            return {
                id: c.id,
                name: c.name,
                limit,
                exposure,
                ratio
            };
        }).filter((c: any) => c.ratio >= 0.8);

        // 4. Operação: Eventos Pendentes (Pending Billing)
        const pendingEventsCount = await (prisma as any).consumptionEvent.count({
            where: {
                contratoVersion: { contrato: { empresaClienteId } } as any,
                status: 'PENDING_BILLING'
            }
        });

        return {
            revenue: {
                monthlyIssued: faturamentoEmitido,
                monthlyReceived: faturamentoRecebido,
                collectionRate: faturamentoEmitido > 0 ? (faturamentoRecebido / faturamentoEmitido) : 0
            },
            risk: {
                totalOverdue: faturamentoEmRisco,
                overdueCount: overdueInvoices.length,
                criticalContracts: contractsWithExposure
            },
            operation: {
                pendingBillingEvents: pendingEventsCount
            },
            timestamp: new Date()
        };
    }
}
