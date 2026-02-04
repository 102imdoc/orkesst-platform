import prisma from '@/lib/prisma';

export interface BrandingConfig {
    name: string;
    logoUrl?: string | null;
    primaryColor: string;
    secondaryColor: string;
}

const DEFAULT_BRANDING: BrandingConfig = {
    name: 'Orkesst All in One',
    primaryColor: '#6366f1', // Indigo
    secondaryColor: '#10b981', // Emerald
};

export class BrandingService {
    static async getBranding(tenantId: string): Promise<BrandingConfig> {
        if (!tenantId) return DEFAULT_BRANDING;

        const tenant = await prisma.tenant.findUnique({
            where: { id: tenantId }
        });

        if (!tenant) return DEFAULT_BRANDING;

        return {
            name: tenant.name || DEFAULT_BRANDING.name,
            logoUrl: tenant.logoUrl,
            primaryColor: tenant.primaryColor || DEFAULT_BRANDING.primaryColor,
            secondaryColor: tenant.secondaryColor || DEFAULT_BRANDING.secondaryColor,
        };
    }
}
