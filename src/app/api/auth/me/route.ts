import { type NextRequest, NextResponse } from 'next/server';
import { AuthService } from '@/lib/auth-service';

/**
 * ORKESST SESSION API (V1.1)
 * Returns the current authenticated user session.
 */
export async function GET(request: NextRequest) {
    const token = request.cookies.get('orkesst-session')?.value;

    if (!token) {
        return NextResponse.json({ authenticated: false }, { status: 401 });
    }

    const payload = await AuthService.decodeToken(token);

    if (!payload) {
        return NextResponse.json({ authenticated: false }, { status: 401 });
    }

    return NextResponse.json({
        authenticated: true,
        user: {
            id: payload.userId,
            tenantId: payload.tenantId,
            role: payload.role,
            email: payload.email,
            name: payload.name
        }
    });
}
