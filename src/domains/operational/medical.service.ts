import prisma from '@/lib/prisma'
import { DocumentService } from './document.service'
import { PcmsoService } from './pcmso.service'

/**
 * MedicalService (OP-CLINICAL-ENGINE)
 * Governa a execução clínica, registro de prontuários e emissão de ASOs.
 */
export const MedicalService = {
    /**
     * Registra o resultado de um exame ocupacional.
     */
    async registerExamResult(data: {
        employeeId: string;
        examCode: string;
        result: 'NORMAL' | 'ALTERADO';
        finding?: string;
        examDate: string;
        doctorId: string;
    }) {
        const examRecord = await (prisma as any).operationalEvent.create({
            data: {
                type: 'EXAM',
                employeeId: data.employeeId,
                eventDate: new Date(data.examDate),
                authorId: data.doctorId,
                status: 'COMPLETED',
                metadata: {
                    examCode: data.examCode,
                    result: data.result,
                    finding: data.finding,
                    doctorId: data.doctorId
                }
            }
        })

        return examRecord
    },

    /**
     * Gera o ASO (Atestado de Saúde Ocupacional) imutável.
     */
    async generateASO(data: {
        employeeId: string;
        type: 'ADMISSION' | 'PERIODIC' | 'CHANGE' | 'RETURN' | 'DISMISSAL';
        finalResult: 'APTO' | 'INAPTO';
        doctorCrm: string;
        doctorState: string;
        authorId: string;
    }) {
        // 1. Validar se todos os exames exigidos pelo PCMSO para o GHE ativo foram realizados
        const employee = await (prisma as any).employee.findUnique({
            where: { id: data.employeeId },
            include: { 
                history: { 
                    where: { endDate: null },
                    include: { ghe: true },
                    take: 1
                }
            }
        })

        if (!employee) throw new Error('Colaborador não encontrado.')
        
        const currentHistory = employee.history[0]
        if (!currentHistory?.gheId) throw new Error('Colaborador sem GHE ativo.')
        
        const requiredExams = await PcmsoService.getRequiredExamsByGhe(currentHistory.gheId)
        const recentExams = await (prisma as any).operationalEvent.findMany({
            where: { 
                employeeId: data.employeeId,
                type: 'EXAM',
                eventDate: { gte: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000) } // últimos 90 dias
            }
        })

        const missingExams = requiredExams.filter(req => 
            !recentExams.some((rec: any) => rec.metadata?.examCode === req.code)
        )

        // 2. Criar registro de ASO no sistema
        // 2. Criar registro de ASO no sistema via OperationalEvent
        const aso = await (prisma as any).operationalEvent.create({
            data: {
                type: 'ASO',
                employeeId: data.employeeId,
                eventDate: new Date(),
                authorId: data.authorId,
                status: 'COMPLETED',
                metadata: {
                    asoType: data.type,
                    result: data.finalResult,
                    crm: data.doctorCrm,
                    crmUf: data.doctorState,
                    validUntil: await this.calculateValidUntil(data.employeeId, data.type)
                }
            }
        })

        // 3. Gerar DocumentVersion Imutável (Legal Asset)
        const doc = await (prisma as any).document.create({
            data: { 
                empresaClienteId: employee.empresaClienteId,
                type: 'ASO',
                name: `ASO ${data.type} - ${employee.name}`,
                status: 'ACTIVE'
            }
        })

        await DocumentService.createVersion({
            documentId: doc.id,
            content: {
                asoId: aso.id,
                employee: { name: employee.name, cpf: employee.cpf },
                ghe: currentHistory.ghe.name,
                exams: recentExams.map((e: any) => ({ code: e.metadata?.examCode, date: e.eventDate, result: e.metadata?.result })),
                missingExams: missingExams.map(m => m.name),
                doctor: { crm: data.doctorCrm, uf: data.doctorState },
                result: data.finalResult
            },
            authorId: data.authorId,
            changeReason: `Emissão de ASO ${data.type}`
        })

        return {
            aso,
            complianceAlert: missingExams.length > 0 ? `ASO emitido com ${missingExams.length} exames do PCMSO pendentes.` : null
        }
    },

    /**
     * Calcula a validade do ASO com base na NR-07 e na idade do colaborador.
     */
    async calculateValidUntil(employeeId: string, type: string) {
        if (type === 'DISMISSAL') return new Date() // Imediato
        
        const months = await PcmsoService.calculatePeriodicity(employeeId, 'EXAM-CLIN-01')
        const date = new Date()
        date.setMonth(date.getMonth() + months)
        return date
    }
}
