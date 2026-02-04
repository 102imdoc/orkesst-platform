(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["chunks/[root-of-the-server]__4bf02a58._.js",
"[externals]/node:buffer [external] (node:buffer, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("node:buffer", () => require("node:buffer"));

module.exports = mod;
}),
"[externals]/node:async_hooks [external] (node:async_hooks, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("node:async_hooks", () => require("node:async_hooks"));

module.exports = mod;
}),
"[project]/src/lib/auth-service.ts [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AuthService",
    ()=>AuthService
]);
/**
 * ORKESST NATIVE AUTH SERVICE (V1.3)
 * Unified authentication using Web Crypto API.
 */ const SECRET_KEY_STR = process.env.JWT_SECRET || 'orkesst-super-secret-key-v1-pilot';
const AuthService = {
    /**
     * Hashes a password using PBKDF2 (Web Crypto).
     */ async hashPassword (password) {
        const encoder = new TextEncoder();
        const salt = crypto.getRandomValues(new Uint8Array(16));
        const iterations = 10000;
        const passwordKey = await crypto.subtle.importKey('raw', encoder.encode(password), {
            name: 'PBKDF2'
        }, false, [
            'deriveBits'
        ]);
        const hashBuffer = await crypto.subtle.deriveBits({
            name: 'PBKDF2',
            salt: salt,
            iterations: iterations,
            hash: 'SHA-512'
        }, passwordKey, 512 // key length bits (64 bytes)
        );
        const saltHex = Array.from(salt).map((b)=>b.toString(16).padStart(2, '0')).join('');
        const hashHex = Array.from(new Uint8Array(hashBuffer)).map((b)=>b.toString(16).padStart(2, '0')).join('');
        return `${saltHex}:${hashHex}`;
    },
    /**
     * Verifies a password against a stored hash.
     */ async verifyPassword (password, storedHash) {
        try {
            const [saltHex, hashHex] = storedHash.split(':');
            if (!saltHex || !hashHex) return false;
            const salt = new Uint8Array(saltHex.match(/.{1,2}/g).map((byte)=>parseInt(byte, 16)));
            const encoder = new TextEncoder();
            const passwordKey = await crypto.subtle.importKey('raw', encoder.encode(password), {
                name: 'PBKDF2'
            }, false, [
                'deriveBits'
            ]);
            const hashBuffer = await crypto.subtle.deriveBits({
                name: 'PBKDF2',
                salt: salt,
                iterations: 10000,
                hash: 'SHA-512'
            }, passwordKey, 512);
            const verifyHashHex = Array.from(new Uint8Array(hashBuffer)).map((b)=>b.toString(16).padStart(2, '0')).join('');
            return hashHex === verifyHashHex;
        } catch (e) {
            console.error('[AuthService] Verify Password Error:', e);
            return false;
        }
    },
    /**
     * Signs a simplified JWT payload using HMAC SHA-256.
     */ async signToken (payload, expiresInDays = 7) {
        const encoder = new TextEncoder();
        const header = btoa(JSON.stringify({
            alg: 'HS256',
            typ: 'JWT'
        })).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
        const exp = Math.floor(Date.now() / 1000) + expiresInDays * 24 * 60 * 60;
        const body = btoa(JSON.stringify({
            ...payload,
            exp
        })).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
        const content = `${header}.${body}`;
        const key = await crypto.subtle.importKey('raw', encoder.encode(SECRET_KEY_STR), {
            name: 'HMAC',
            hash: 'SHA-256'
        }, false, [
            'sign'
        ]);
        const signatureBuffer = await crypto.subtle.sign('HMAC', key, encoder.encode(content));
        const signature = btoa(String.fromCharCode(...new Uint8Array(signatureBuffer))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
        return `${content}.${signature}`;
    },
    /**
     * Verifies and decodes a simplified JWT.
     */ async decodeToken (token) {
        try {
            const parts = token.split('.');
            if (parts.length !== 3) return null;
            const [header, body, signature] = parts;
            const content = `${header}.${body}`;
            const encoder = new TextEncoder();
            const key = await crypto.subtle.importKey('raw', encoder.encode(SECRET_KEY_STR), {
                name: 'HMAC',
                hash: 'SHA-256'
            }, false, [
                'verify'
            ]);
            // Base64Url to Base64
            const b64Signature = signature.replace(/-/g, '+').replace(/_/g, '/');
            const sigBinary = new Uint8Array(atob(b64Signature).split('').map((c)=>c.charCodeAt(0)));
            const isValid = await crypto.subtle.verify('HMAC', key, sigBinary, encoder.encode(content));
            if (!isValid) return null;
            const payload = JSON.parse(atob(body.replace(/-/g, '+').replace(/_/g, '/')));
            if (payload.exp && Date.now() / 1000 > payload.exp) return null;
            return payload;
        } catch (e) {
            return null;
        }
    }
};
}),
"[project]/src/middleware.ts [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "config",
    ()=>config,
    "middleware",
    ()=>middleware
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$esm$2f$api$2f$server$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/esm/api/server.js [middleware-edge] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$esm$2f$server$2f$web$2f$exports$2f$index$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/esm/server/web/exports/index.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2d$service$2e$ts__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/auth-service.ts [middleware-edge] (ecmascript)");
;
;
async function middleware(request) {
    const { pathname } = request.nextUrl;
    // 1. Ignorar arquivos estáticos e assets
    if (pathname.startsWith('/_next') || pathname.startsWith('/api/public') || pathname.startsWith('/login') || pathname === '/landing' || pathname === '/' || pathname === '/api/operational/companies/company-preview/risk-forecast' || pathname === '/api/operational/scenarios' || pathname.includes('.')) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$esm$2f$server$2f$web$2f$exports$2f$index$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["NextResponse"].next();
    }
    // 2. Extração da Sessão Segura
    const sessionToken = request.cookies.get('orkesst-session')?.value;
    let session = null;
    if (sessionToken) {
        session = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2d$service$2e$ts__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["AuthService"].decodeToken(sessionToken);
    }
    // 3. Verificação de Autenticação
    if (!session && !pathname.startsWith('/demo')) {
        // Se não houver sessão e não for rota demo, redirecionar para login
        console.warn(`[Middleware] Acesso negado: Rota protegida ${pathname} sem sessão.`);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$esm$2f$server$2f$web$2f$exports$2f$index$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["NextResponse"].redirect(new URL('/login', request.url));
    }
    // 4. Injeção de Contexto de Tenant e Segurança
    // [Hardening] Derivamos o tenantId DIRETAMENTE da sessão, ignorando headers do client.
    const tenantId = session?.tenantId || 'tenant_orkesst_001';
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set('x-orkesst-tenant-id', tenantId);
    if (session?.userId) {
        requestHeaders.set('x-orkesst-user-id', session.userId);
    }
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$esm$2f$server$2f$web$2f$exports$2f$index$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["NextResponse"].next({
        request: {
            headers: requestHeaders
        }
    });
}
const config = {
    matcher: [
        '/operational/:path*',
        '/api/operational/:path*',
        '/api/copilot/:path*',
        '/colaborador/:path*'
    ]
};
}),
]);

//# sourceMappingURL=%5Broot-of-the-server%5D__4bf02a58._.js.map