import { type NextRequest, NextResponse } from 'next/server';
import { AuthService } from '@/lib/auth-service';

/**
 * Middleware de Segurança Orkesst (OP-SHIELD-V1.2)
 * [P0] Hardening: Sessão real baseada em JWT e isolamento de Tenant.
 */
export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // 1. Ignorar arquivos estáticos e assets
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api/public') ||
    pathname.startsWith('/login') ||
    pathname === '/landing' ||
    pathname === '/' ||
    pathname === '/api/operational/companies/company-preview/risk-forecast' ||
    pathname === '/api/operational/scenarios' ||
    pathname.includes('.')
  ) {
    return NextResponse.next()
  }

  // 2. Extração da Sessão Segura
  const sessionToken = request.cookies.get('orkesst-session')?.value
  let session = null

  if (sessionToken) {
      session = await AuthService.decodeToken(sessionToken)
  }

  // 3. Verificação de Autenticação
  if (!session && !pathname.startsWith('/demo')) {
      // Se não houver sessão e não for rota demo, redirecionar para login
      console.warn(`[Middleware] Acesso negado: Rota protegida ${pathname} sem sessão.`);
      return NextResponse.redirect(new URL('/login', request.url))
  }

  // 4. Injeção de Contexto de Tenant e Segurança
  // [Hardening] Derivamos o tenantId DIRETAMENTE da sessão, ignorando headers do client.
  const tenantId = session?.tenantId || 'tenant_orkesst_001'
  
  const requestHeaders = new Headers(request.headers)
  requestHeaders.set('x-orkesst-tenant-id', tenantId)
  
  if (session?.userId) {
      requestHeaders.set('x-orkesst-user-id', session.userId)
  }

  return NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  })
}

// Configuração de rotas protegidas
export const config = {
  matcher: [
    '/operational/:path*',
    '/api/operational/:path*',
    '/api/copilot/:path*',
    '/colaborador/:path*'
  ],
}
