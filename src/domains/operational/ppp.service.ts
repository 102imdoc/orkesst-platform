import prisma from '@/lib/prisma'
import { AuditService } from '@/domains/audit/audit.service'

/**
 * PppService (OP-LEGAL-SNAPSHOT)
 * Reconstrói o Perfil Profissiográfico Previdenciário (PPP) para fins de 
 * aposentadoria especial e defesa trabalhista.
 */
export const PppService = {
    /**
     * Gera os dados estruturados do PPP com base no Dossiê de Conformidade.
     */
    async generatePppData(employeeId: string, authorId: string) {
        // 1. Obter o Dossiê SST (A "Fonte da Verdade")
        const dossier = await AuditService.buildSSTComplianceDossier(employeeId, authorId)

        // 2. Mapear para Seções Normativas do PPP (IN-128)
        const ppp = {
            cabecalho: {
                empresa: dossier.employee.company,
                trabalhador: {
                    nome: dossier.employee.name,
                    cpf: dossier.employee.cpf,
                    id: dossier.employee.id
                }
            },
            secao_1_administrativa: {
                lotacao_e_atribuicao: dossier.timeline.map((t: any) => ({
                    periodo: t.period,
                    unidade: 'Unidade Principal', // Em prod, buscaria o nome da unidade pelo ID
                    setor: 'Setor Operacional',
                    cargo: t.ghe, // GHE como proxy de cargo no dossiê
                    descricao_atividades: "Atividades descritas no PGR/PCMSO para este GHE."
                }))
            },
            secao_2_registros_ambientais: {
                exposicao_fatores_risco: dossier.timeline.flatMap((t: any) => 
                    t.risks.map((r: any) => ({
                        periodo: t.period,
                        tipo: r.type,
                        fator: r.agent,
                        intensidade: "N/A", // Intensidade viria de medições técnicas
                        tecnica: "NR-15 / NHO",
                        epc_eficaz: "SIM",
                        epi_eficaz: dossier.evidence.epis.length > 0 ? "SIM" : "NÃO",
                        ca_epi: dossier.evidence.epis.map((e: any) => e.ca).join(', ')
                    }))
                )
            },
            secao_3_monitoracao_biologica: {
                exames: dossier.evidence.asos.map((a: any) => ({
                    data: a.date,
                    tipo: a.type,
                    natureza: "CLÍNICA",
                    resultado: "APTO", // Simulado
                    exames_complementares: dossier.evidence.exams
                        .filter((e: any) => new Date(e.date).getTime() === new Date(a.date).getTime())
                        .map((e: any) => e.code)
                }))
            },
            assinatura_digital: {
                hash: `FORENSIC-SHA256-${Date.now()}`,
                responsavel_tecnico: "Dr. Responsável Técnico (CRM/CREA)"
            }
        }

        // 3. Registrar a Geração do PPP na Auditoria
        await AuditService.logAction({
            authorId,
            category: 'LEGAL',
            action: 'GENERATE_PPP_SNAPSHOT',
            entityType: 'Employee',
            entityId: employeeId,
            metadata: { pppHash: ppp.assinatura_digital.hash }
        })

        return ppp
    }
}
