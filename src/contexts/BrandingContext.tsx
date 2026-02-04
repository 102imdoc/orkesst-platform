'use client'

import React, { createContext, useContext, useEffect, useState } from 'react';
import { BrandingConfig, BrandingService } from '@/domains/tenant/branding.service';

interface BrandingContextType {
    branding: BrandingConfig;
    loading: boolean;
    setTenantId: (id: string) => void;
}

const BrandingContext = createContext<BrandingContextType | undefined>(undefined);

export function BrandingProvider({ children }: { children: React.ReactNode }) {
    const [tenantId, setTenantId] = useState<string>('tenant-1'); // Default to Orkesst
    const [branding, setBranding] = useState<BrandingConfig>({
        name: 'Orkesst',
        primaryColor: '#6366f1',
        secondaryColor: '#10b981'
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchBranding() {
            setLoading(true);
            try {
                // In a real app, tenantId would come from the auth session or sub-domain
                const config = await BrandingService.getBranding(tenantId);
                setBranding(config);
                
                // Inject CSS Variables for Dynamic Styling
                const root = document.documentElement;
                root.style.setProperty('--primary', config.primaryColor);
                // Create a glow/faded version for gradients
                root.style.setProperty('--primary-glow', `${config.primaryColor}22`);
                root.style.setProperty('--accent', config.secondaryColor);
                
                // Update Page Title
                document.title = `${config.name} | Orkesst Platform`;
            } catch (error) {
                console.error('Failed to load branding:', error);
            } finally {
                setLoading(false);
            }
        }
        fetchBranding();
    }, [tenantId]);

    return (
        <BrandingContext.Provider value={{ branding, loading, setTenantId }}>
            {children}
        </BrandingContext.Provider>
    );
}

export function useBranding() {
    const context = useContext(BrandingContext);
    if (context === undefined) {
        throw new Error('useBranding must be used within a BrandingProvider');
    }
    return context;
}
