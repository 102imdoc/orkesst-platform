/**
 * ORKESST NATIVE AUTH SERVICE (V1.3)
 * Unified authentication using Web Crypto API.
 */

const SECRET_KEY_STR = process.env.JWT_SECRET || 'orkesst-super-secret-key-v1-pilot';

export const AuthService = {
    /**
     * Hashes a password using PBKDF2 (Web Crypto).
     */
    async hashPassword(password: string): Promise<string> {
        const encoder = new TextEncoder();
        const salt = crypto.getRandomValues(new Uint8Array(16));
        const iterations = 10000;
        
        const passwordKey = await crypto.subtle.importKey(
            'raw',
            encoder.encode(password),
            { name: 'PBKDF2' },
            false,
            ['deriveBits']
        );

        const hashBuffer = await crypto.subtle.deriveBits(
            {
                name: 'PBKDF2',
                salt: salt,
                iterations: iterations,
                hash: 'SHA-512'
            },
            passwordKey,
            512 // key length bits (64 bytes)
        );

        const saltHex = Array.from(salt).map(b => b.toString(16).padStart(2, '0')).join('');
        const hashHex = Array.from(new Uint8Array(hashBuffer)).map(b => b.toString(16).padStart(2, '0')).join('');
        
        return `${saltHex}:${hashHex}`;
    },

    /**
     * Verifies a password against a stored hash.
     */
    async verifyPassword(password: string, storedHash: string): Promise<boolean> {
        try {
            const [saltHex, hashHex] = storedHash.split(':');
            if (!saltHex || !hashHex) return false;

            const salt = new Uint8Array(saltHex.match(/.{1,2}/g)!.map(byte => parseInt(byte, 16)));
            const encoder = new TextEncoder();
            
            const passwordKey = await crypto.subtle.importKey(
                'raw',
                encoder.encode(password),
                { name: 'PBKDF2' },
                false,
                ['deriveBits']
            );

            const hashBuffer = await crypto.subtle.deriveBits(
                {
                    name: 'PBKDF2',
                    salt: salt,
                    iterations: 10000,
                    hash: 'SHA-512'
                },
                passwordKey,
                512
            );

            const verifyHashHex = Array.from(new Uint8Array(hashBuffer)).map(b => b.toString(16).padStart(2, '0')).join('');
            return hashHex === verifyHashHex;
        } catch (e) {
            console.error('[AuthService] Verify Password Error:', e);
            return false;
        }
    },

    /**
     * Signs a simplified JWT payload using HMAC SHA-256.
     */
    async signToken(payload: object, expiresInDays: number = 7): Promise<string> {
        const encoder = new TextEncoder();
        
        const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }))
            .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
            
        const exp = Math.floor(Date.now() / 1000) + (expiresInDays * 24 * 60 * 60);
        
        const body = btoa(JSON.stringify({ ...payload, exp }))
            .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
        
        const content = `${header}.${body}`;
        
        const key = await crypto.subtle.importKey(
            'raw',
            encoder.encode(SECRET_KEY_STR),
            { name: 'HMAC', hash: 'SHA-256' },
            false,
            ['sign']
        );

        const signatureBuffer = await crypto.subtle.sign(
            'HMAC',
            key,
            encoder.encode(content)
        );

        const signature = btoa(String.fromCharCode(...new Uint8Array(signatureBuffer)))
            .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
            
        return `${content}.${signature}`;
    },

    /**
     * Verifies and decodes a simplified JWT.
     */
    async decodeToken(token: string): Promise<any | null> {
        try {
            const parts = token.split('.');
            if (parts.length !== 3) return null;
            
            const [header, body, signature] = parts;
            const content = `${header}.${body}`;
            const encoder = new TextEncoder();
            
            const key = await crypto.subtle.importKey(
                'raw',
                encoder.encode(SECRET_KEY_STR),
                { name: 'HMAC', hash: 'SHA-256' },
                false,
                ['verify']
            );

            // Base64Url to Base64
            const b64Signature = signature.replace(/-/g, '+').replace(/_/g, '/');
            const sigBinary = new Uint8Array(atob(b64Signature).split('').map(c => c.charCodeAt(0)));
            
            const isValid = await crypto.subtle.verify(
                'HMAC',
                key,
                sigBinary,
                encoder.encode(content)
            );

            if (!isValid) return null;

            const payload = JSON.parse(atob(body.replace(/-/g, '+').replace(/_/g, '/')));
            
            if (payload.exp && Date.now() / 1000 > payload.exp) return null;

            return payload;
        } catch (e) {
            return null;
        }
    }
};
