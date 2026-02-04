import prisma from '@/lib/prisma'
import { AuditService } from '@/domains/audit/audit.service'

/**
 * Serviço de Dominio para a Estrutura da Empresa (Organograma SST).
 * Responsavel por manter a integridade da "Arvore de Risco".
 */
export const StructureService = {
    /**
     * Retorna a estrutura completa de uma empresa cliente em formato de arvore.
     */
    async getFullStructure(empresaClienteId: string) {
        return await prisma.unidade.findMany({
            where: { empresaClienteId, status: 'ACTIVE' },
            include: {
                setores: {
                    where: { status: 'ACTIVE' },
                    include: {
                        postosTrabalho: {
                            where: { status: 'ACTIVE' },
                            include: {
                                cargos: {
                                    where: { status: 'ACTIVE' }
                                }
                            }
                        }
                    }
                }
            },
            orderBy: { name: 'asc' }
        })
    },

    /**
     * Adiciona uma nova Unidade.
     */
    async createUnidade(data: { empresaClienteId: string; name: string; cnpj?: string; address?: string; authorId: string }) {
        const unidad = await prisma.unidade.create({
            data: {
                empresaClienteId: data.empresaClienteId,
                name: data.name,
                cnpj: data.cnpj,
                address: data.address
            }
        })

        await AuditService.logAction({
            authorId: data.authorId,
            category: 'OPERATIONAL',
            action: 'CREATE_UNIT',
            entityType: 'Unidade',
            entityId: unidad.id,
            nextState: unidad
        })

        return unidad
    },

    /**
     * Adiciona um novo Setor a uma Unidade.
     */
    async createSetor(data: { unidadeId: string; name: string; description?: string; authorId: string }) {
        const setor = await prisma.setor.create({
            data: {
                unidadeId: data.unidadeId,
                name: data.name,
                description: data.description
            }
        })

        await AuditService.logAction({
            authorId: data.authorId,
            category: 'OPERATIONAL',
            action: 'CREATE_SECTOR',
            entityType: 'Setor',
            entityId: setor.id,
            nextState: setor
        })

        return setor
    },

    /**
     * Adiciona um novo Posto de Trabalho a um Setor.
     */
    async createPostoTrabalho(data: {
        setorId: string;
        name: string;
        description?: string;
        floorType?: string;
        lighting?: string;
        ventilation?: string;
        activities?: any;
        machines?: any;
        authorId: string;
    }) {
        const posto = await prisma.postoTrabalho.create({
            data: {
                setorId: data.setorId,
                name: data.name,
                description: data.description,
                floorType: data.floorType,
                lighting: data.lighting,
                ventilation: data.ventilation,
                activities: data.activities,
                machines: data.machines
            }
        })

        await AuditService.logAction({
            authorId: data.authorId,
            category: 'OPERATIONAL',
            action: 'CREATE_WORKSTATION',
            entityType: 'PostoTrabalho',
            entityId: posto.id,
            nextState: posto
        })

        return posto
    },

    /**
     * Adiciona um novo Cargo (Função) a um Posto de Trabalho.
     */
    async createCargo(data: { postoTrabalhoId: string; name: string; cbo?: string; description?: string; authorId: string }) {
        const cargo = await prisma.cargo.create({
            data: {
                postoTrabalhoId: data.postoTrabalhoId,
                name: data.name,
                cbo: data.cbo,
                description: data.description
            }
        })

        await AuditService.logAction({
            authorId: data.authorId,
            category: 'OPERATIONAL',
            action: 'CREATE_ROLE',
            entityType: 'Cargo',
            entityId: cargo.id,
            nextState: cargo
        })

        return cargo
    },

    /**
     * Soft delete de um Cargo.
     */
    async deleteCargo(id: string, authorId: string) {
        const cargo = await prisma.cargo.update({
            where: { id },
            data: { status: 'INACTIVE' }
        })

        await AuditService.logAction({
            authorId,
            category: 'OPERATIONAL',
            action: 'DELETE_ROLE',
            entityType: 'Cargo',
            entityId: id,
            previousState: { status: 'ACTIVE' },
            nextState: { status: 'INACTIVE' }
        })

        return cargo
    },

    /**
     * Gera um snapshot da estrutura atual para fins de conformidade (PGR/eSocial).
     */
    async createSnapshot(empresaClienteId: string, versionLabel: string, reason: string, authorId: string) {
        const structure = await this.getFullStructure(empresaClienteId)

        return await prisma.structureSnapshot.create({
            data: {
                empresaClienteId,
                versionLabel,
                reason,
                authorId,
                snapshotData: structure as any
            }
        })
    }
}
