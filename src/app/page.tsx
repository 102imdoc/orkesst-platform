import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import LandingPage from '@/app/landing/page';

/**
 * ROOT GATEWAY
 * Handles redirection between Landing Page and Operational Dashboard
 * based on the authenticated session.
 */
export default async function IndexPage() {
    const cookieStore = await cookies();
    const hasSession = cookieStore.has('orkesst-session');

    if (hasSession) {
        // Se houver sessão, ir direto para o cockpit operacional
        redirect('/operational/dashboard');
    }

    // Caso contrário, mostrar a Landing Page comercial
    return <LandingPage />;
}
