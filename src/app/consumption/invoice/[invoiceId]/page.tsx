
import { InvoiceService } from '@/domains/commercial/invoice.service';
import { PrintButton } from '@/components/common/PrintButton';

interface PageProps {
    params: Promise<{ invoiceId: string }>
}

export default async function InvoicePrintPage({ params }: PageProps) {
    const { invoiceId } = await params;

    // Mock Fetch - In real app, fetch by ID. Here we generate a fresh one for demo.
    const invoice = InvoiceService.generateDraftInvoice(
        "Empresa Cliente Demonstração Ltda",
        "12.345.678/0001-90",
        // Mock events for the receipt
        [
            { type: 'Envio S-2220', origin: 'John Doe', impact: 'R$ 45,00' },
            { type: 'Processamento IA (PGR)', origin: 'OrkesstFlow', impact: 'R$ 12,50' },
            { type: 'Exame ASO', origin: 'Indústrias Metal-X', impact: 'R$ 85,00' }
        ]
    );

    return (
        <div className="invoice-print-container">
            <header className="invoice-header">
                <div className="brand">
                    <h1 className="text-2xl font-bold text-slate-900">Orkesst.</h1>
                    <p className="text-sm text-slate-500">Plataforma Integrada de SST</p>
                </div>
                <div className="meta text-right">
                    <h2 className="text-xl font-semibold text-slate-800">FATURA DE SERVIÇOS</h2>
                    <p className="text-sm text-slate-600">#{invoice.id}</p>
                    <p className="text-xs text-slate-400">Emissão: {invoice.issueDate.toLocaleDateString()}</p>
                </div>
            </header>

            <section className="bill-to my-8 p-6 bg-slate-50 rounded-lg border border-slate-200">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Tomador do Serviço</h3>
                <p className="font-bold text-lg text-slate-800">{invoice.clientName}</p>
                <p className="text-slate-600">CNPJ: {invoice.clientCnpj}</p>
            </section>

            <table className="w-full text-left border-collapse my-8">
                <thead>
                    <tr className="border-b border-slate-200">
                        <th className="py-2 text-sm font-semibold text-slate-600">Descrição</th>
                        <th className="py-2 text-sm font-semibold text-slate-600 text-center">Qtd</th>
                        <th className="py-2 text-sm font-semibold text-slate-600 text-right">Valor Unit.</th>
                        <th className="py-2 text-sm font-semibold text-slate-600 text-right">Total</th>
                    </tr>
                </thead>
                <tbody>
                    {invoice.items.map((item, idx) => (
                        <tr key={idx} className="border-b border-slate-100">
                            <td className="py-3 text-slate-700">{item.description}</td>
                            <td className="py-3 text-slate-700 text-center">{item.quantity}</td>
                            <td className="py-3 text-slate-700 text-right">
                                {item.unitPrice.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                            </td>
                            <td className="py-3 text-slate-800 font-medium text-right">
                                {item.total.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <section className="totals flex justify-end">
                <div className="w-64 space-y-2">
                    <div className="flex justify-between text-slate-500 text-sm">
                        <span>Subtotal</span>
                        <span>{invoice.subtotal.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</span>
                    </div>
                    <div className="flex justify-between text-slate-500 text-sm">
                        <span>Impostos (ISS/COFINS)</span>
                        <span>{invoice.taxes.total.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</span>
                    </div>
                    <div className="flex justify-between text-indigo-600 font-bold text-lg border-t border-indigo-100 pt-2 mt-2">
                        <span>Total a Pagar</span>
                        <span>{invoice.total.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</span>
                    </div>
                </div>
            </section>

            <footer className="mt-12 pt-8 border-t border-slate-200 text-center text-slate-400 text-xs">
                <p>Obrigado por utilizar a Plataforma Orkesst.</p>
                <p>Este documento é um demonstrativo de serviços prestados (Draft).</p>
            </footer>

            {/* Print Trigger Script */}
            <PrintButton />
            
            <style>{`
                @media print {
                    .print\\:hidden { display: none; }
                    body { background: white; }
                    .invoice-print-container { padding: 0; margin: 0; }
                }
                .invoice-print-container {
                    max-width: 800px;
                    margin: 40px auto;
                    padding: 40px;
                    background: white;
                    box-shadow: 0 4px 20px rgba(0,0,0,0.05);
                }
            `}</style>
        </div>
    );
}
