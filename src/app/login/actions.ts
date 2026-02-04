'use server';

import { cookies } from 'next/headers';
import prisma from '@/lib/prisma';
import { AuthService } from '@/lib/auth-service';
import { redirect } from 'next/navigation';

export async function loginAction(formData: FormData) {
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;

    if (!email || !password) {
        return { error: 'E-mail e senha são obrigatórios.' };
    }

    // 1. Find User
    const user = await (prisma as any).user.findUnique({
        where: { email },
        include: {
            memberships: {
                include: { tenant: true }
            }
        }
    });

    if (!user || !user.passwordHash) {
        return { error: 'Credenciais inválidas.' };
    }

    // 2. Verify Password
    const isValid = await AuthService.verifyPassword(password, user.passwordHash);
    if (!isValid) {
        return { error: 'Credenciais inválidas.' };
    }

    // 3. Resolve Primary Tenant (For Pilot, we assume 1st membership)
    const primaryMembership = user.memberships[0];
    if (!primaryMembership) {
        return { error: 'Usuário sem permissões ativas.' };
    }

    // 4. Create Token
    const token = await AuthService.signToken({
        userId: user.id,
        email: user.email,
        tenantId: primaryMembership.tenantId,
        role: primaryMembership.role
    });

    // 5. Set Cookie
    (await cookies()).set('orkesst-session', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 60 * 60 * 24 * 7, // 7 days
        domain: '.orkesst.com.br',
        path: '/'
    });

    // 6. Redirect based on role
    if (primaryMembership.role.startsWith('EMPLOYEE')) {
        redirect('/colaborador');
    } else {
        redirect('/operational');
    }
}

export async function logoutAction() {
    (await cookies()).delete('orkesst-session');
    redirect('/login');
}
