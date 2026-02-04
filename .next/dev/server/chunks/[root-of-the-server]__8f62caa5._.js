module.exports = [
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[project]/src/lib/auth-service.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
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
"[project]/src/app/api/auth/me/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2d$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/auth-service.ts [app-route] (ecmascript)");
;
;
async function GET(request) {
    const token = request.cookies.get('orkesst-session')?.value;
    if (!token) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            authenticated: false
        }, {
            status: 401
        });
    }
    const payload = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2d$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["AuthService"].decodeToken(token);
    if (!payload) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            authenticated: false
        }, {
            status: 401
        });
    }
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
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
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__8f62caa5._.js.map