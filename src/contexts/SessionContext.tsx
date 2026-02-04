'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { UserRole } from '@/domains/authorization/types';

interface UserSession {
    id: string;
    email: string;
    name: string;
    role: UserRole;
    tenantId: string;
    pilotMode?: boolean;
}

interface SessionContextType {
    user: UserSession | null;
    loading: boolean;
    authenticated: boolean;
    refresh: () => Promise<void>;
}

const SessionContext = createContext<SessionContextType | undefined>(undefined);

export function SessionProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<UserSession | null>(null);
    const [loading, setLoading] = useState(true);
    const [authenticated, setAuthenticated] = useState(false);

    const fetchSession = async () => {
        try {
            const res = await fetch('/api/auth/me');
            if (res.ok) {
                const data = await res.json();
                const user = data.user;
                
                // Pilot Detection Logic
                if (user) {
                    user.pilotMode = user.tenantId === 'pilot-tenant-v1';
                }

                setUser(user);
                setAuthenticated(true);
            } else {
                setUser(null);
                setAuthenticated(false);
            }
        } catch (error) {
            console.error('[SessionContext] Error fetching session:', error);
            setUser(null);
            setAuthenticated(false);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchSession();
    }, []);

    return (
        <SessionContext.Provider value={{ user, loading, authenticated, refresh: fetchSession }}>
            {children}
        </SessionContext.Provider>
    );
}

export function useSession() {
    const context = useContext(SessionContext);
    if (context === undefined) {
        throw new Error('useSession must be used within a SessionProvider');
    }
    return context;
}
