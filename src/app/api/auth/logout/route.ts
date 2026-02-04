import { type NextRequest, NextResponse } from 'next/server';

/**
 * ORKESST NATIVE LOGOUT API (V1.1)
 * Clears the session cookie.
 */
export async function POST(request: NextRequest) {
    const response = NextResponse.json({ success: true, message: 'Logout realizado com sucesso.' });
    
    // Remover o cookie de sessão
    response.cookies.delete('orkesst-session');
    
    return response;
}

// Também permitir GET para facilitar o uso em links se necessário (embora POST seja mais seguro)
export async function GET(request: NextRequest) {
    const response = NextResponse.redirect(new URL('/login', request.url));
    response.cookies.delete('orkesst-session');
    return response;
}
