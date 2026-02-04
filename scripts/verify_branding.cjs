const { BrandingService } = require('./src/domains/tenant/branding.service');

async function testBranding() {
    console.log('--- Testing Branding Logic ---');

    const apta = await BrandingService.getBranding('tenant-1');
    console.log('Tenant 1 (Orkesst):', JSON.stringify(apta, null, 2));
    if (apta.name !== 'Orkesst Solutions') throw new Error('Orkesst name mismatch');

    const master = await BrandingService.getBranding('tenant-2');
    console.log('Tenant 2 (SST Master):', JSON.stringify(master, null, 2));
    if (master.name !== 'SST Master Pro' || master.primaryColor !== '#e11d48') {
        throw new Error('Master Branding mismatch');
    }

    const fallback = await BrandingService.getBranding('non-existent');
    console.log('Fallback:', JSON.stringify(fallback, null, 2));
    if (fallback.name !== 'Orkesst All in One') throw new Error('Fallback failed');

    console.log('\n✅ Branding Logic Verified!');
}

testBranding().catch(err => {
    console.error('❌ Verification failed:', err);
    process.exit(1);
});
