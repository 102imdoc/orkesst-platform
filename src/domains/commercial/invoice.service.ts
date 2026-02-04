
export interface InvoiceItem {
    description: string;
    quantity: number;
    unitPrice: number;
    total: number;
    category: 'AI_TOKEN' | 'EXAM' | 'SUBSCRIPTION' | 'ESOCIAL_EVENT';
}

export interface Invoice {
    id: string;
    issueDate: Date;
    dueDate: Date;
    clientName: string;
    clientCnpj: string;
    items: InvoiceItem[];
    subtotal: number;
    taxes: {
        iss: number;
        cofins: number;
        total: number;
    };
    total: number;
    status: 'DRAFT' | 'ISSUED' | 'PAID';
}

export const InvoiceService = {
    /**
     * Aggregates raw consumption events into a formal Invoice.
     */
    generateDraftInvoice(clientName: string, clientCnpj: string, events: any[]): Invoice {
        const items: InvoiceItem[] = events.map(event => {
            // Mock transformation from event to invoice item
            const price = parseFloat(event.impact.replace('R$ ', '').replace(',', '.')) || 0;
            return {
                description: `${event.type} - ${event.origin}`,
                quantity: 1,
                unitPrice: price,
                total: price,
                category: this.mapCategory(event.type)
            };
        });

        const subtotal = items.reduce((acc, item) => acc + item.total, 0);
        
        // Simulating Taxes (Brazil Simples Nacional / Lucro Presumido approx)
        const iss = subtotal * 0.05; // 5%
        const cofins = subtotal * 0.03; // 3%
        
        return {
            id: `INV-${new Date().getFullYear()}-${Math.floor(Math.random() * 10000)}`,
            issueDate: new Date(),
            dueDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000), // +15 days
            clientName,
            clientCnpj,
            items,
            subtotal,
            taxes: {
                iss,
                cofins,
                total: iss + cofins
            },
            total: subtotal + iss + cofins,
            status: 'DRAFT'
        };
    },

    mapCategory(type: string): InvoiceItem['category'] {
        if (type.includes('IA') || type.includes('AI')) return 'AI_TOKEN';
        if (type.includes('S-22')) return 'ESOCIAL_EVENT';
        if (type.includes('PCMSO') || type.includes('ASO')) return 'EXAM';
        return 'SUBSCRIPTION';
    }
};
