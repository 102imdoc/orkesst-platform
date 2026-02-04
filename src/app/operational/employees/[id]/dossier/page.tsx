import { LegalDossierService } from '@/domains/audit/legal-dossier.service'
import { ForensicLegalDossier } from '@/components/modules/operational/ForensicLegalDossier'
import { PrintButton } from '@/components/common/PrintButton'

interface PageProps {
    params: Promise<{ id: string }>
}

export default async function DossierPrintPage({ params }: PageProps) {
    const { id } = await params

    // Reconstruct the certified dossier for this employee
    // In a real app, authorId would come from the session
    const dossier = await LegalDossierService.buildCertifiedDossier(id, 'SYSTEM_AUDITOR')

    return (
        <main className="min-h-screen bg-slate-100 py-10 no-scrollbar">
            <div className="no-print mb-8 flex justify-center">
                <PrintButton />
            </div>
            
            <ForensicLegalDossier data={dossier} />

            <style>{`
                @page {
                    size: A4;
                    margin: 0;
                }
                @media print {
                    body {
                        background: white;
                    }
                    main {
                        padding: 0;
                        background: transparent;
                    }
                }
                .no-scrollbar::-webkit-scrollbar {
                    display: none;
                }
                .no-scrollbar {
                    -ms-overflow-style: none;
                    scrollbar-width: none;
                }
            `}</style>
        </main>
    )
}
