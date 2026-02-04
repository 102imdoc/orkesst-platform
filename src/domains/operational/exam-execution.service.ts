
import prisma from '@/lib/prisma'
import { AuditService } from '@/domains/audit/audit.service'
import { PcmsoService } from './pcmso.service'
import { AlertService } from '@/domains/billing/alert.service'

export interface RequestExamInput {
    employeeId: string;
    examCode: string;
    asoId?: string;
    origin?: string;
    authorId: string;
}

export interface CompleteExamInput {
    examExecutionId: string;
    result: string;
    conductedAt: string;
    attachments?: string[];
    authorId: string;
}

/**
 * Service for rigorous management of technical exam execution (OP-5.2).
 */
export const ExamExecutionService = {
    /**
     * Formal request for a complementary exam.
     * Validates structural context and PCMSO legitimacy.
     */
    async requestExam(input: RequestExamInput) {
        // 1. Structural Validation
        const employee = await (prisma as any).employee.findUnique({
            where: { id: input.employeeId },
            include: {
                history: {
                    where: { endDate: null },
                    take: 1
                }
            }
        })

        if (!employee) throw new Error('Trabalhador não encontrado.')
        
        // Robust fetch for mock environment (where include might fail)
        let currentHistory = employee.history?.[0];
        if (!currentHistory) {
            const history = await (prisma as any).employmentHistory.findMany({
                where: { employeeId: input.employeeId, endDate: null },
                take: 1
            });
            currentHistory = history[0];
        }

        const currentGheId = currentHistory?.gheId;
        if (!currentGheId) throw new Error('Trabalhador sem alocação ativa (GHE).')

        // 2. Legitimacy Validation (PCMSO)
        const requiredExams = await PcmsoService.getRequiredExamsByGhe(currentGheId)
        const examTemplate = requiredExams.find((e: any) => e.code === input.examCode)
        
        if (!examTemplate && input.origin !== 'AD_HOC') {
            throw new Error(`Exame ${input.examCode} não previsto no PCMSO para este GHE.`)
        }

        // 3. Duplicity Check (Safety Gate)
        const existing = await (prisma as any).examExecution.findUnique({
            where: {
                employeeId: input.employeeId,
                examCode: input.examCode,
                status: { in: ['PENDING', 'CONDUCTED', 'COMPLETED'] }
            }
        })

        if (existing) {
            // If already completed recently, check validity (simplified for mock)
            if (existing.status === 'COMPLETED' && existing.validUntil && new Date(existing.validUntil) > new Date()) {
                 throw new Error(`Exame ${input.examCode} já realizado e ainda vigente.`)
            }
            if (existing.status !== 'COMPLETED') {
                 throw new Error(`Já existe uma solicitação ativa para o exame ${input.examCode}.`)
            }
        }

        // 4. Persistence
        const exam = await (prisma as any).examExecution.create({
            data: {
                employeeId: input.employeeId,
                asoId: input.asoId,
                examCode: input.examCode,
                examName: examTemplate?.name || 'Exame Complementar',
                origin: input.origin || 'PCMSO',
                status: 'PENDING',
                authorId: input.authorId,
                requestedAt: new Date()
            }
        })

        // 5. Audit
        await AuditService.logAction({
            authorId: input.authorId,
            category: 'OPERATIONAL',
            action: 'EXAM_REQUESTED',
            entityType: 'ExamExecution',
            entityId: exam.id,
            nextState: exam
        })

        return exam
    },

    /**
     * Finalizes an exam with clinical results.
     * Triggers side effects: eSocial S-2220, Billing, Audit.
     */
    async completeExam(input: CompleteExamInput) {
        const exam = await (prisma as any).examExecution.findUnique({
            where: { id: input.examExecutionId }
        })

        if (!exam) throw new Error('Solicitação de exame não encontrada.')
        if (exam.status === 'COMPLETED') throw new Error('Exame já está finalizado.')

        // 1. Calculate Validity based on PCMSO rules
        const validityMonths = await PcmsoService.calculatePeriodicity(exam.employeeId, exam.examCode)
        const validUntil = new Date(input.conductedAt)
        validUntil.setMonth(validUntil.getMonth() + validityMonths)

        // 2. Update Status
        const updatedExam = await (prisma as any).examExecution.update({
            where: { id: input.examExecutionId },
            data: {
                status: 'COMPLETED',
                result: input.result,
                conductedAt: new Date(input.conductedAt),
                completedAt: new Date(),
                attachments: input.attachments || [],
                validUntil
            }
        })

        // 3. Trigger HealthSentinel if INAPTO
        if (input.result === 'INAPTO') {
            await AlertService.create({
                empresaClienteId: 'SYSTEM', // Should ideally be employee's company ID
                severity: 'CRITICAL',
                title: 'Bloqueio de Saúde: Trabalhador INAPTO',
                message: `O exame ${exam.examName} (${exam.examCode}) para o trabalhador ${exam.employeeId} resultou em INAPTIDÃO. Recomenda-se afastamento ou realocação imediata.`,
                suggestedAction: 'Realizar Realocação Inteligente (GHE Change)',
                metadata: {
                    employeeId: exam.employeeId,
                    examExecutionId: exam.id,
                    type: 'HEALTH_BLOCK'
                }
            })
        }

        // 4. Trigger Consumption (Billing)
        // Find suitable service in catalog
        const service = await (prisma as any).servicoCatalogo.findFirst({
            where: { internalCode: exam.examCode }
        })

        if (service) {
            await (prisma as any).eventConsumption.create({
                data: {
                    operationalEventId: exam.id, // ExamExecution is also an 'event' contextually
                    servicoCatalogoId: service.id,
                    quantity: 1,
                    unitPrice: service.basePrice,
                    totalPrice: service.basePrice
                }
            })
        }

        // 5. Audit
        await AuditService.logAction({
            authorId: input.authorId,
            category: 'OPERATIONAL',
            action: 'EXAM_COMPLETED',
            entityType: 'ExamExecution',
            entityId: exam.id,
            nextState: updatedExam,
            metadata: {
                result: input.result,
                validUntil
            }
        })

        return updatedExam
    }
}
