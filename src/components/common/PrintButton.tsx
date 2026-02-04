
'use client';

import { Printer } from 'lucide-react';

export function PrintButton() {
    return (
        <button 
            className="fixed bottom-8 right-8 print:hidden bg-indigo-600 text-white px-6 py-3 rounded shadow-lg font-bold hover:bg-indigo-700 transition flex items-center gap-2"
            onClick={() => window.print()}
        >
            <Printer size={20} />
            Imprimir PDF
        </button>
    )
}
