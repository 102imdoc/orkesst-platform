import { type NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { AuthService } from '@/lib/auth-service';

/**
 * ORKESST NATIVE LOGIN API (V1.1)
 * Handles user authentication, password verification, and session cookie generation.
 */
export async function POST(request: NextRequest) {
    try {
        const { email, password } = await request.json();

        if (!email || !password) {
            return NextResponse.json({ error: 'Email e senha são obrigatórios.' }, { status: 400 });
        }

        // 1. Encontrar o usuário
        const user = await prisma.user.findFirst({
            where: { email: email.toLowerCase() }
        });

        if (!user) {
            console.warn(`[Login] Usuário não encontrado: ${email}`);
            return NextResponse.json({ error: 'Credenciais inválidas.' }, { status: 401 });
        }

        // 2. Verificar senha
        const isPasswordValid = await AuthService.verifyPassword(password, user.password);
        if (!isPasswordValid) {
            console.warn(`[Login] Senha incorreta para: ${email}`);
            return NextResponse.json({ error: 'Credenciais inválidas.' }, { status: 401 });
        }

        // 3. Obter associação de tenant (Membership)
        // Para este MVP Pilot, assumimos que o usuário tem pelo menos um membership ativo.
        const membership = await prisma.tenantmembership.findFirst({
            where: { userId: user.id }
        });

        if (!membership) {
            console.warn(`[Login] Usuário sem TenantMembership: ${user.id}`);
            return NextResponse.json({ error: 'Usuário não possui acesso a nenhuma clínica.' }, { status: 403 });
        }

        // 4. Gerar JWT
        const sessionPayload = {
            userId: user.id,
            tenantId: membership.tenantId,
            role: membership.role,
            email: user.email,
            name: user.name || user.email.split('@')[0]
        };

        const sessionToken = await AuthService.signToken(sessionPayload);

        // 5. Configurar Resposta com Cookie HttpOnly
        const response = NextResponse.json({
            success: true,
            user: {
                id: user.id,
                email: user.email,
                name: sessionPayload.name,
                role: membership.role,
                tenantId: membership.tenantId
            }
        });

        // Configurar cookie seguro
        response.cookies.set('orkesst-session', sessionToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            maxAge: 7 * 24 * 60 * 60, // 7 dias
            domain: '.orkesst.com.br',
            path: '/'
        });

        console.log(`[Login] Sucesso: ${email} autenticado em ${membership.tenantId}`);
        return response;

    } catch (e: any) {
        console.error('[Login] Erro crítico:', e);
        return NextResponse.json({ error: 'Erro interno ao processar login.' }, { status: 500 });
    }
}
