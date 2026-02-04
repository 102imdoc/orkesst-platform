
import { NextRequest, NextResponse } from 'next/server';
import { ExamExecutionService } from '@/domains/operational/exam-execution.service';

/**
 * PATCH /api/operational/exams/[id]/complete
 * Endpoint for clinical clinics or supervisors to finalize an exam result.
 */
export async function PATCH(
    req: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        const { id } = params;
        const body = await req.json();
        const { result, conductedAt, attachments, authorId } = body;

        if (!result || !conductedAt) {
            return NextResponse.json({ error: 'Missing required fields: result, conductedAt' }, { status: 400 });
        }

        const updatedExam = await ExamExecutionService.completeExam({
            examExecutionId: id,
            result,
            conductedAt,
            attachments,
            authorId: authorId || 'sys-clinic'
        });

        return NextResponse.json({ success: true, exam: updatedExam });
    } catch (e: any) {
        console.error("[API] Exam Completion Failed:", e);
        return NextResponse.json({ error: e.message || 'Internal Server Error' }, { status: 500 });
    }
}
