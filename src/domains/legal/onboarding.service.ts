import prisma from '@/lib/prisma';
import { AuditService } from '../audit/audit.service';

const CURRENT_TERM_VERSION = 'v1.0-legal-ready';
const CURRENT_POLICY_VERSION = 'v1.0-ai-policy';
/**
 */
export const LegalOnboardingService = {
    acceptTerms: async (dto: {
        userId: string;
        empresaClienteId: string;
        ipAddress?: string;
        userAgent?: string;
    }) => {
        console.log(`[Legal] User ${dto.userId} accepting terms for Empresa ${dto.empresaClienteId}`);
        const acceptance = await (prisma as any).termAcceptance.create({
            data: {
                userId: dto.userId,
                empresaClienteId: dto.empresaClienteId,
                termVersion: CURRENT_TERM_VERSION,
                policyVersion: CURRENT_POLICY_VERSION,
                ipAddress: dto.ipAddress,
                userAgent: dto.userAgent
            }
        });
        const activeContractVersion = await (prisma as any).contratoVersion.findFirst({
            where: {
                contrato: { empresaClienteId: dto.empresaClienteId },
                validTo: null
            },
            orderBy: { createdAt: 'desc' }
        });
        if (activeContractVersion) {
            await (prisma as any).contratoVersion.update({
                where: { id: activeContractVersion.id },
                data: { termAcceptanceId: acceptance.id }
            });
            await AuditService.logTechnical({
                authorId: dto.userId,
                action: 'LEGAL_TERMS_ACCEPTED',
                entityType: 'TermAcceptance',
                entityId: acceptance.id,
                reason: `Aceite da versão ${CURRENT_TERM_VERSION}`,
                metadata: {
                    ip: dto.ipAddress,
                    contractVersionId: activeContractVersion.id
                }
            });
        }
        return acceptance;
    },
    hasAcceptedCurrentTerms: async (contratoVersionId: string): Promise<boolean> => {
        const version = await (prisma as any).contratoVersion.findUnique({
            where: { id: contratoVersionId },
            include: { termAcceptance: true }
        });
        if (!version || !version.termAcceptance) return false;
        return (
            version.termAcceptance.termVersion === CURRENT_TERM_VERSION &&
            version.termAcceptance.policyVersion === CURRENT_POLICY_VERSION
        );
    }
}
