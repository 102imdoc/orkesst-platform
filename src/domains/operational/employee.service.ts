import prisma from '@/lib/prisma'
import { AuditService } from '@/domains/audit/audit.service'

/**
 * Serviço de Dominio para Gestão de Trabalhadores (OP-4).
 * Foco em integridade histórica e técnica.
 */
export const EmployeeService = {
    /**
     * Cria um novo colaborador e inicia seu histórico ocupacional.
     */
    async createEmployee(data: {
        empresaId: string;
        name: string;
        cpf: string;
        admissionDate: string;
        unidadeId: string;
        postoId: string;
        cargoId: string;
        gheId?: string;
        authorId: string;
    }) {
        // 1. Criar o registro do colaborador
        const employee = await (prisma as any).employee.create({
            data: {
                empresaClienteId: data.empresaId,
                name: data.name,
                cpf: data.cpf,
                admissionDate: new Date(data.admissionDate),
                status: 'ACTIVE'
            }
        })

        // 2. Iniciar o histórico de ocupação (Vigência 1)
        const history = await (prisma as any).employmentHistory.create({
            data: {
                employeeId: employee.id,
                startDate: new Date(data.admissionDate),
                unidadeId: data.unidadeId,
                postoId: data.postoId,
                cargoId: data.cargoId,
                gheId: data.gheId,
                changeReason: 'ADMISSION',
                authorId: data.authorId
            }
        })

        await AuditService.logAction({
            authorId: data.authorId,
            category: 'OPERATIONAL',
            action: 'CREATE_EMPLOYEE',
            entityType: 'Employee',
            entityId: employee.id,
            nextState: { employee, history }
        })

        return { employee, history }
    },

    /**
     * Realiza uma movimentação (mudança de posto, cargo ou GHE).
     * Fecha a vigência atual e abre uma nova.
     */
    async moveEmployee(data: {
        employeeId: string;
        unidadeId: string;
        postoId: string;
        cargoId: string;
        gheId?: string;
        startDate: string;
        changeReason: string;
        authorId: string;
    }) {
        // 1. Localizar vigência atual (aquela com endDate null)
        const currentHistory = await (prisma as any).employmentHistory.findFirst({
            where: { employeeId: data.employeeId, endDate: null },
            orderBy: { startDate: 'desc' }
        })

        // 2. Transação para garantir integridade
        return await prisma.$transaction(async (tx) => {
            // Fecha vigência anterior
            if (currentHistory) {
                await (tx as any).employmentHistory.update({
                    where: { id: currentHistory.id },
                    data: { endDate: new Date(data.startDate) }
                })
            }

            // Abre nova vigência
            const nextHistory = await (tx as any).employmentHistory.create({
                data: {
                    employeeId: data.employeeId,
                    startDate: new Date(data.startDate),
                    unidadeId: data.unidadeId,
                    postoId: data.postoId,
                    cargoId: data.cargoId,
                    gheId: data.gheId,
                    changeReason: data.changeReason,
                    authorId: data.authorId
                }
            })

            await AuditService.logAction({
                authorId: data.authorId,
                category: 'OPERATIONAL',
                action: 'EMPLOYEE_MOVEMENT',
                entityType: 'Employee',
                entityId: data.employeeId,
                previousState: currentHistory,
                nextState: nextHistory
            })

            return nextHistory
        })
    },

    /**
     * Busca a linha do tempo completa do trabalhador.
     */
    async getTimeline(employeeId: string) {
        return await (prisma as any).employmentHistory.findMany({
            where: { employeeId },
            orderBy: { startDate: 'desc' }
        })
    },

    /**
     * Lista colaboradores de uma empresa/unidade com ancoragem de Tenant (Level 1).
     */
    async listEmployees(filters: { tenantId: string; empresaId: string; unidadeId?: string }) {
        return await (prisma as any).employee.findMany({
            where: {
                empresaCliente: { tenantId: filters.tenantId },
                empresaClienteId: filters.empresaId,
                history: filters.unidadeId ? {
                    some: { unidadeId: filters.unidadeId, endDate: null }
                } : undefined
            },
            include: {
                history: {
                    where: { endDate: null },
                    take: 1
                }
            }
        })
    }
}
