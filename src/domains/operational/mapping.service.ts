import prisma from '@/lib/prisma'
import { AuditService } from '@/domains/audit/audit.service'
import { ExecutionService } from '@/domains/operational/execution.service'

/**
 * Serviço de Dominio para Vinculo Serviço <-> Estrutura.
 * Gerencia GHEs e a Matriz de Aplicação de Serviços.
 */
export const MappingService = {
    /**
     * Cria um novo Grupo Homogêneo de Exposição (GHE).
     */
    async createGHE(data: {
        unidadeId: string;
        name: string;
        description?: string;
        authorId: string
    }) {
        const ghe = await prisma.gHE.create({
            data: {
                unidadeId: data.unidadeId,
                name: data.name,
                description: data.description
            }
        })

        await AuditService.logAction({
            authorId: data.authorId,
            category: 'OPERATIONAL',
            action: 'CREATE_GHE',
            entityType: 'GHE',
            entityId: ghe.id,
            nextState: ghe
        })

        return ghe
    },

    /**
     * Atualiza a composição de um GHE (Membros).
     */
    async updateGHEComposition(data: {
        gheId: string;
        setorIds?: string[];
        postoIds?: string[];
        cargoIds?: string[];
        authorId: string;
    }) {
        // 1. Limpar composições existentes (estratégia de rebuild simples)
        await (prisma as any).gHEComposition.deleteMany({
            where: { gheId: data.gheId }
        })

        // 2. Criar novas composições
        const newComps: any[] = []
        
        if (data.setorIds) {
            data.setorIds.forEach(id => newComps.push({ gheId: data.gheId, sectorId: id }))
        }
        if (data.postoIds) {
            data.postoIds.forEach(id => newComps.push({ gheId: data.gheId, postoId: id }))
        }
        if (data.cargoIds) {
            data.cargoIds.forEach(id => newComps.push({ gheId: data.gheId, cargoId: id }))
        }

        if (newComps.length > 0) {
            await (prisma as any).gHEComposition.createMany({
                data: newComps
            })
        }

        const ghe = await (prisma as any).gHE.findUnique({
            where: { id: data.gheId },
            include: {
                compositions: {
                    include: {
                        sector: true,
                        posto: true,
                        cargo: true
                    }
                }
            }
        })

        await AuditService.logAction({
            authorId: data.authorId,
            category: 'OPERATIONAL',
            action: 'UPDATE_GHE_COMPOSITION',
            entityType: 'GHE',
            entityId: ghe.id,
            nextState: ghe
        })

        return ghe
    },

    /**
     * Aplica um serviço do catálogo a um alvo da estrutura.
     */
    async applyService(data: {
        servicoCatalogoId: string;
        targetType: 'UNIT' | 'SECTOR' | 'WORKSTATION' | 'ROLE' | 'GHE';
        targetId: string;
        rules: any;
        authorId: string;
    }) {
        const mapping = await prisma.servicoAplicado.create({
            data: {
                servicoCatalogoId: data.servicoCatalogoId,
                targetType: data.targetType,
                targetId: data.targetId,
                rules: data.rules
            }
        })

        await AuditService.logAction({
            authorId: data.authorId,
            category: 'OPERATIONAL',
            action: 'APPLY_SERVICE_TO_STRUCTURE',
            entityType: 'ServicoAplicado',
            entityId: mapping.id,
            nextState: mapping
        })

        return mapping
    },

    /**
     * Associa um risco a um alvo com metadados de matriz de risco (NR-01).
     */
    async associateRisk(data: {
        riskId: string;
        targetType: 'SECTOR' | 'POSTO' | 'CARGO';
        targetId: string;
        intensity?: string;
        severity?: number;
        probability?: number;
        controlMeasures?: any[];
        authorId: string;
    }) {
        const exposure = await (prisma as any).riskExposure.create({
            data: {
                riskId: data.riskId,
                sectorId: data.targetType === 'SECTOR' ? data.targetId : null,
                postoId: data.targetType === 'POSTO' ? data.targetId : null,
                cargoId: data.targetType === 'CARGO' ? data.targetId : null,
                intensity: data.intensity,
                severity: data.severity,
                probability: data.probability,
                controlMeasures: data.controlMeasures
            }
        })

        // Notificar Sentinela sobre mudança técnica (Impacto Documental)
        await ExecutionService.registerTechnicalEvent({
            entityType: 'RISK',
            entityId: data.targetId,
            description: `Novo risco associado ao ${data.targetType}: ${data.intensity || 'Agente Identificado'}`,
            authorId: data.authorId,
            impactDetail: { riskId: data.riskId, targetId: data.targetId }
        })

        await AuditService.logAction({
            authorId: data.authorId,
            category: 'OPERATIONAL',
            action: 'ASSOCIATE_RISK',
            entityType: 'RiskExposure',
            entityId: exposure.id,
            nextState: exposure
        })

        return exposure
    },

    /**
     * Clona a inteligência de um GHE para outra unidade.
     */
    async cloneGHE(sourceGheId: string, targetUnidadeId: string, authorId: string) {
        const source = await prisma.gHE.findUnique({
            where: { id: sourceGheId }
        })

        if (!source) throw new Error('GHE de origem não encontrado')

        const newGhe = await prisma.gHE.create({
            data: {
                unidadeId: targetUnidadeId,
                name: `${source.name} (CLONE)`,
                description: source.description
            }
        })

        // Clonar também os serviços aplicados ao GHE
        const services = await prisma.servicoAplicado.findMany({
            where: { targetType: 'GHE', targetId: sourceGheId }
        })

        for (const s of services) {
            await this.applyService({
                servicoCatalogoId: s.servicoCatalogoId,
                targetType: 'GHE',
                targetId: newGhe.id,
                rules: s.rules,
                authorId
            })
        }

        return newGhe
    }
}
