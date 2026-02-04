import type { Metadata } from 'next'
// @ts-ignore
import '@fontsource/inter'
// @ts-ignore
import './globals.css'
import { BrandingProvider } from '@/contexts/BrandingContext'
import { SessionProvider } from '@/contexts/SessionContext'
import { AppShell } from '@/components/AppShell'

export const metadata: Metadata = {
    title: 'Orkesst | Forensic Governance',
    description: 'Plataforma de Orquestração Estratégica de SST',
}

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="pt-BR">
            <body className="antialiased">
                <BrandingProvider>
                    <SessionProvider>
                        <AppShell>
                            {children}
                        </AppShell>
                    </SessionProvider>
                </BrandingProvider>

                <style dangerouslySetInnerHTML={{
                    __html: `
          .layout-root {
            display: flex;
            height: 100vh;
            width: 100vw;
            background: #020617;
            color: #f8fafc;
            overflow: hidden;
          }
          .main-content {
            flex: 1;
            display: flex;
            flex-direction: column;
            overflow: hidden;
            position: relative;
          }
          .page-container {
            flex: 1;
            overflow-y: auto;
            position: relative;
            background: radial-gradient(circle at top right, rgba(139, 92, 246, 0.05), transparent 400px),
                        radial-gradient(circle at bottom left, rgba(6, 182, 212, 0.05), transparent 400px);
          }
        `}} />
            </body>
        </html>
    )
}
