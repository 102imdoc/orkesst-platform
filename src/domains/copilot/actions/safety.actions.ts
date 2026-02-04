
import { registerAction } from './action.registry';
import prisma from '@/lib/prisma';
import { AuditService } from '@/domains/audit/audit.service';

/**
 * [Phase 51] Safety Actions Implementation
 */

// 1. REGISTER_EPI_DELIVERY
registerAction('REGISTER_EPI_DELIVERY', async (action, context) => {
    const { employeeId, epiId, ca, quantity, reason } = action.payload;
    const { userId, empresaClienteId } = context;

    if (!employeeId || !ca) {
        throw new Error("Missing required payload fields: employeeId or ca");
    }

    // 1. Create Operational Event (The Trace)
    const event = await prisma.operationalEvent.create({
        data: {
            empresaClienteId,
            employeeId,
            type: 'EPI_DELIVERY',
            status: 'COMPLETED',
            eventDate: new Date(),
            metadata: {
                epiId,
                ca,
                quantity: quantity || 1,
                reason: reason || 'Renovação Periódica',
                assistedBy: 'Orkesst Copilot'
            }
        }
    });

    // 2. Register Audit Log (Legal Defensibility)
    await prisma.auditLog.create({
        data: {
            empresaClienteId,
            userId,
            action: 'EPI_DELIVERY_ai_assisted',
            entityType: 'OperationalEvent',
            entityId: event.id,
            details: `Entrega de EPI registrada via Copilot. CA: ${ca}. Colaborador: ${employeeId}`,
            severity: 'INFO'
        }
    });

    // 3. Update Employee Record (Optional: In a real system, we might update a summary field)
    // For now, the existence of the event is the proof.

    return {
        eventId: event.id,
        message: `Entrega de EPI (CA: ${ca}) registrada com sucesso na ficha do colaborador.`
    };
});

// 2. SCHEDULE_COMPLEMENTARY_EXAM
registerAction('SCHEDULE_COMPLEMENTARY_EXAM', async (action, context) => {
    const { employeeId, examId, examName, priority, reason } = action.payload;
    const { userId, empresaClienteId } = context;

    if (!employeeId || !examName) {
        throw new Error("Missing required payload fields: employeeId or examName");
    }

    // 1. Create Operational Event (The Request)
    const event = await prisma.operationalEvent.create({
        data: {
            empresaClienteId,
            employeeId,
            type: 'EXAM_SCHEDULED',
            status: 'PENDING',
            eventDate: new Date(),
            metadata: {
                examId,
                examName,
                priority: priority || 'NORMAL',
                reason: reason || 'Monitoramento Periódico',
                assistedBy: 'Orkesst Copilot'
            }
        }
    });

    // 2. Register Audit Log
    await prisma.auditLog.create({
        data: {
            empresaClienteId,
            userId,
            action: 'EXAM_SCHEDULE_ai_assisted',
            entityType: 'OperationalEvent',
            entityId: event.id,
            details: `Exame complementar '${examName}' agendado via Copilot. Colaborador: ${employeeId}`,
            severity: 'INFO'
        }
    });

    return {
        eventId: event.id,
        message: `Exame '${examName}' foi solicitado e aguarda agendamento pela clínica.`
    };
});

// 3. CONFIRM_EPI_DELIVERY (Worker Self-Service)
registerAction('CONFIRM_EPI_DELIVERY', async (action, context) => {
    const { eventId, signatureHash } = action.payload;
    const { userId, empresaClienteId } = context;

    if (!eventId) {
        throw new Error("Missing required payload fields: eventId");
    }

    // 1. Fetch and Validate Event
    const event = await prisma.operationalEvent.findUnique({
        where: { id: eventId }
    });

    if (!event || event.type !== 'EPI_DELIVERY' || event.empresaClienteId !== empresaClienteId) {
        throw new Error("Evento de EPI não encontrado ou acesso negado.");
    }

    if (event.status === 'COMPLETED') {
        throw new Error("Este EPI já foi confirmado anteriormente.");
    }

    // 2. Update Event to COMPLETED
    const updatedEvent = await prisma.operationalEvent.update({
        where: { id: eventId },
        data: {
            status: 'COMPLETED',
            eventDate: new Date(), // Confirmed NOW
            metadata: {
                ...(event.metadata as any),
                confirmedBy: userId,
                signatureHash: signatureHash || 'manual-confirm-portal',
                confirmedAt: new Date().toISOString()
            }
        }
    });

    // 3. Register Audit Log (Worker's Signature)
    await prisma.auditLog.create({
        data: {
            empresaClienteId,
            userId,
            action: 'EPI_CONFIRMATION_worker',
            entityType: 'OperationalEvent',
            entityId: eventId,
            details: `Trabalhador ${userId} assinou digitalmente o recebimento do EPI (Evento: ${eventId}).`,
            severity: 'INFO'
        }
    });

    return {
        success: true,
        message: "EPI confirmado e assinado com sucesso."
    };
});
// 4. REQUEST_COMPLEMENTARY_EXAM
registerAction('REQUEST_COMPLEMENTARY_EXAM', async (action, context) => {
    const { employeeId, examCode, origin, asoId } = action.payload;
    const { userId, empresaClienteId } = context;

    if (!employeeId || !examCode) {
        throw new Error("Missing required payload fields: employeeId or examCode");
    }

    const { ExamExecutionService } = await import('@/domains/operational/exam-execution.service');

    const exam = await ExamExecutionService.requestExam({
        employeeId,
        examCode,
        asoId,
        origin: origin || 'AI_COPILOT',
        authorId: userId
    });

    return {
        success: true,
        message: `Solicitação do exame '${exam.examName}' (Código: ${examCode}) registrada com sucesso.`,
        examId: exam.id
    };
});
