
/**
 * XML Builder Service (S-1.2 Standard)
 * Helper to construct clean, valid XML strings without heavy DOM libraries.
 */
export const XmlBuilderService = {
    createTag(name: string, value: string | number | null | undefined, attributes: Record<string, string> = {}): string {
        if (value === null || value === undefined || value === '') return '';
        
        const attrs = Object.entries(attributes)
            .map(([k, v]) => ` ${k}="${v}"`)
            .join('');

        return `<${name}${attrs}>${this.sanitize(value)}</${name}>`;
    },

    createGroup(name: string, content: string, attributes: Record<string, string> = {}): string {
        if (!content) return '';

        const attrs = Object.entries(attributes)
            .map(([k, v]) => ` ${k}="${v}"`)
            .join('');

        return `<${name}${attrs}>${content}</${name}>`;
    },

    sanitize(value: string | number): string {
        return String(value)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&apos;');
    },

    formatDate(date: Date): string {
        return date.toISOString().split('T')[0];
    },

    /**
     * Standard eSocial Envelope
     */
    wrapEvent(evtType: string, id: string, content: string): string {
        const env = process.env.ESOCIAL_ENV === 'PROD' ? '1' : '2'; // 1: Produção, 2: Homologação

        return `
<?xml version="1.0" encoding="UTF-8"?>
<eSocial xmlns="http://www.esocial.gov.br/schema/evt/evt${evtType}/v_S_01_02_00">
    <evt${evtType} Id="${id}">
        <ideEvento>
            <indRetif>1</indRetif>
            <tpAmb>${env}</tpAmb>
            <procEmi>1</procEmi>
            <verProc>1.0.0</verProc>
        </ideEvento>
        <ideEmpregador>
            <tpInsc>1</tpInsc>
            <nrInsc>00000000000000</nrInsc>
        </ideEmpregador>
        ${content}
    </evt${evtType}>
</eSocial>
`.trim();
    }
};
