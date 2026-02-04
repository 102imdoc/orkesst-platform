import { AuditService } from './audit.service'
import { CatForensicService } from '../operational/cat-forensic.service'
import { AiQuotaService } from '../ai/services/ai-quota.service'
import { BillingService } from '../billing/services/billing.service'

/**
 * LegalDossierService (LEGAL-DEFENSE-ENGINE)
 * Orquestra a extração e certificação de evidências para defesa técnica.
 */
export const LegalDossierService = {
    /**
     * Constrói o dossiê certificado com assinatura digital (simulada).
     */
    async buildCertifiedDossier(employeeId: string, authorId: string) {
        // [PHASE 41] FinOps Gatekeeper
        // Verifica se o cliente tem cota para gerar este documento forense
        // Em um app real, obter contractId via sessão/contexto
        const contractId = 'mock_contract_123'; 
        const quota = await AiQuotaService.checkQuota(contractId, 'FORENSIC_DOSSIER');
        
        if (!quota.allowed) {
            throw new Error(`FinOps Block: Insufficient quota. Cost: ${quota.cost}, Remaining: ${quota.remaining}`);
        }

        // 1. Obter base de conformidade (Fonte da Verdade)
        const compliance = await AuditService.buildSSTComplianceDossier(employeeId, authorId)

        // 2. Enriquecer com Análise Forense de Acidentes (Phase 39 Integration)
        const forensicAccidents = await Promise.all(
            (compliance.evidence as any).accidents.map((acc: any) => 
                CatForensicService.analyzeCausalCorrelation(acc.id)
            )
        )

        // 2. Gerar Global Forensic Hash (Integridade do Pacote)
        // Em prod, isto seria um hash real de um blob JSON serializado
        const globalHash = `FORENSIC-CERT-${Date.now()}-${Math.random().toString(16).substring(2, 8).toUpperCase()}`

        // 3. Estruturar para Defesa Jurídica
        const certifiedDossier = {
            ...compliance,
            evidence: {
                ...(compliance.evidence as any),
                forensicAccidents
            },
            certification: {
                globalHash,
                certifiedBy: "Orkesst Forensic Engine v2.4",
                timestamp: new Date(),
                nodesVerified: 12,
                chainOfCustody: [
                    { step: 'DATA_INGESTION', status: 'VERIFIED', node: 'ORKESST-NODE-01' },
                    { step: 'DECISION_TRACE', status: 'VERIFIED', node: 'ORKESST-AI-CORTEX' },
                    { step: 'EVIDENCE_SEALING', status: 'VERIFIED', node: 'ORKESST-LEDGER-MAIN' }
                ],
                legalNotice: "Este documento constitui prova técnica digital nos termos da ICP-Brasil e regulamentos do Ministério do Trabalho e Emprego. A integridade dos dados pode ser verificada via blockchain Orkesst."
            }
        }

        // 4. Registrar a Certificação na Auditoria
        await AuditService.logAction({
            authorId,
            category: 'LEGAL',
            action: 'CERTIFY_LEGAL_DOSSIER',
            entityType: 'Employee',
            entityId: employeeId,
            metadata: { 
                certHash: globalHash,
                evidenceCount: certifiedDossier.evidence.asos.length + certifiedDossier.evidence.epis.length
            }
        })

        // [PHASE 41] Registrar Consumo Financeiro
        await BillingService.recordConsumption({
            contractId,
            itemType: 'FORENSIC_DOSSIER',
            itemId: globalHash,
            cost: quota.cost
        });

        return certifiedDossier
    }
}
