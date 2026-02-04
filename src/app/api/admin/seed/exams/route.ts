
import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(req: NextRequest) {
    console.log("🩺 API Seeding Pending EXAM Scenario...");

    try {
        const employeeId = 'maria-silva';

        // 1. Cleanup existing executions for this employee to have a clean state
        await (prisma as any).examExecution.deleteMany({ where: { employeeId } });

        // 2. Ensure Employee has GHE history
        const employee = await (prisma as any).employee.findUnique({ 
            where: { id: employeeId }
        });

        if (!employee) {
             return NextResponse.json({ success: false, error: 'Employee maria-silva not found' }, { status: 404 });
        }

        const history = await (prisma as any).employmentHistory.findMany({
            where: { employeeId }
        });

        if (history.length === 0) {
            console.log("Adding history for Maria Silva...");
            await (prisma as any).employmentHistory.create({
                data: {
                    employeeId,
                    unidadeId: 'unit-1',
                    gheId: 'ghe-producao', 
                    startDate: new Date(),
                    postoId: 'posto-1',
                    cargoId: 'cargo-1',
                    authorId: 'sys-admin-seeder',
                    status: 'ACTIVE'
                }
            });
        }

        // 3. Create active ExamExecution (The Request)
        const exam = await (prisma as any).examExecution.create({
            data: {
                employeeId,
                examCode: 'EXAM-AUDI-01',
                examName: 'Audiometria Tonal Ocupacional',
                origin: 'PCMSO',
                status: 'PENDING',
                requestedAt: new Date(),
                authorId: 'sys-admin-seeder'
            }
        });

        return NextResponse.json({ 
            success: true, 
            examId: exam.id, 
            message: "Cenário de Exame Pendente (Audiometria) semeado para Maria Silva." 
        });
    } catch (e: any) {
        console.error("❌ API Seed Failed:", e);
        return NextResponse.json({ success: false, error: e.message }, { status: 500 });
    }
}
