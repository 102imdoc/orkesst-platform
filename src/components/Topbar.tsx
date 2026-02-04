import { Search, Bell, User, ChevronDown, Monitor, Building2, Users, ShieldAlert, LogOut } from 'lucide-react'
import { useSession } from '@/contexts/SessionContext'
import { useBranding } from '@/contexts/BrandingContext'
import { UserRole } from '@/domains/authorization/types'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useState } from 'react'
import { NotificationCenter } from './NotificationCenter'

export function Topbar() {
    const { user, authenticated, loading } = useSession();
    const { branding } = useBranding();
    const [isPersonaMenuOpen, setIsPersonaMenuOpen] = useState(false)
    const pathname = usePathname()
    const router = useRouter()
    
    const isColaborador = pathname?.startsWith('/colaborador')

    const handleLogout = async () => {
        try {
            const res = await fetch('/api/auth/logout', { method: 'POST' });
            if (res.ok) {
                router.push('/login');
                router.refresh();
            }
        } catch (error) {
            console.error('[Topbar] Logout failed:', error);
            // Fallback for demo
            window.location.href = '/login';
        }
    };

    const roleLabels: Record<UserRole, string> = {
        'ORKESST_ADMIN': 'Plataforma Orkesst',
        'TENANT_OWNER': 'Proprietário',
        'TENANT_ADMIN': 'Administrador',
        'CLIENT_RH': 'Gestor RH',
        'CLIENT_ADMIN': 'Admin Cliente',
        'EMPLOYEE_SELF': 'Colaborador',
        'ORKESST_SUPPORT': 'Suporte',
        'ORKESST_AUDITOR': 'Auditor',
        'TENANT_TECHNICIAN': 'Técnico',
        'TENANT_MEDIC': 'Médico',
        'TENANT_FINANCE': 'Financeiro',
        'TENANT_VIEWER': 'Visualizador',
        'CLIENT_SESMT': 'SESMT',
        'CLIENT_MANAGER': 'Gestor',
        'CLIENT_VIEWER': 'Visualizador',
        'EMPLOYEE_REPORTER': 'Relator',
        'EMPLOYEE_HEALTH': 'Saúde'
    };

    const roleLabel = user?.role ? roleLabels[user.role] : 'Usuário';

    return (
        <header className="topbar glass">
            {!isColaborador && (
                <div className="search-container">
                    <Search size={18} className="search-icon" />
                    <input type="text" placeholder="Buscar contratos, faturas ou auditoria..." />
                </div>
            )}

            <div className="topbar-left">
          <div className="brand-badge">
            <div className="brand-icon">O</div>
            <div className="brand-text">
                <span className="brand-main">Orkesst</span>
                <span className="brand-sub">Forensic</span>
            </div>
          </div>
          <div className="v-divider" />
          <nav className="topbar-nav"></nav>
            </div>

            <div className="topbar-actions">
                {/* User Info & Identity */}
                <div className="user-profile-section">
                    <div className="user-identity">
                        <span className="user-name">{user?.name || 'Orkesst Pilot'}</span>
                        <span className="user-role-badge">{roleLabel}</span>
                    </div>
                    <div className="user-avatar-circle">
                        {user?.name?.charAt(0) || 'O'}
                    </div>
                </div>

                <div className="status-badge-container">
                    <div className="pulse-dot"></div>
                    <span>Bio-Security <span className="status-online">Ativo</span></span>
                </div>

                <div className="notification-wrapper">
                    <NotificationCenter />
                </div>

                <div className="logout-wrapper">
                    <button 
                        onClick={handleLogout}
                        className="icon-btn logout-btn"
                        title="Sair do Sistema"
                    >
                        <LogOut size={18} />
                        <span>Sair</span>
                    </button>
                </div>
            </div>

            <style jsx>{`
        .topbar {
          height: var(--topbar-height);
          border-radius: 0;
          border-left: none;
          border-right: none;
          border-top: none;
          padding: 0 32px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          z-index: 40;
        }

        .search-container {
          position: relative;
          width: 380px;
        }

        .search-icon {
          position: absolute;
          left: 12px;
          top: 50%;
          transform: translateY(-50%);
          color: var(--text-dim);
        }

        input {
          width: 100%;
          background: var(--bg-hover);
          border: 1px solid var(--border-glass);
          border-radius: 10px;
          padding: 10px 10px 10px 40px;
          color: var(--text-main);
          font-size: 0.9rem;
          outline: none;
          transition: border-color 0.2s;
        }

        input:focus {
          border-color: var(--border-focus);
        }

        .topbar-actions {
          display: flex;
          align-items: center;
          gap: 20px;
        }

        .user-profile-section {
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 4px 12px;
            background: rgba(255, 255, 255, 0.03);
            border-radius: 12px;
            border: 1px solid var(--border-glass);
        }

        .user-identity {
            display: flex;
            flex-direction: column;
            align-items: flex-end;
        }

        .user-name {
            font-size: 0.85rem;
            font-weight: 700;
            color: var(--text-main);
        }

        .user-role-badge {
            font-size: 0.65rem;
            font-weight: 600;
            color: var(--primary);
            text-transform: uppercase;
            letter-spacing: 0.05em;
            background: var(--primary-glow);
            padding: 1px 6px;
            border-radius: 4px;
        }

        .user-avatar-circle {
            width: 32px;
            height: 32px;
            background: linear-gradient(135deg, var(--primary), #8b5cf6);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: 800;
            font-size: 0.85rem;
            color: white;
            box-shadow: 0 4px 12px rgba(99, 102, 241, 0.3);
        }

        .status-badge-container {
            background: rgba(0, 0, 0, 0.2);
            padding: 6px 14px;
            border-radius: 8px;
            font-size: 0.8rem;
            color: var(--text-muted);
            display: flex;
            align-items: center;
            gap: 8px;
            border: 1px solid var(--border-glass);
        }

        .pulse-dot {
            width: 8px;
            height: 8px;
            background: var(--accent);
            border-radius: 50%;
            position: relative;
        }

        .pulse-dot::after {
            content: '';
            position: absolute;
            inset: 0;
            border-radius: 50%;
            background: var(--accent);
            animation: pulse 2s infinite;
        }

        @keyframes pulse {
            0% { transform: scale(1); opacity: 0.8; }
            100% { transform: scale(3); opacity: 0; }
        }

        .status-online {
          color: var(--accent);
          font-weight: 700;
          text-transform: uppercase;
        }

        .logout-wrapper {
            margin-left: 8px;
        }

        .logout-btn {
            display: flex;
            align-items: center;
            gap: 8px;
            padding: 8px 12px;
            background: rgba(239, 68, 68, 0.1);
            color: #f87171;
            border: 1px solid rgba(239, 68, 68, 0.2);
            border-radius: 8px;
            font-size: 0.75rem;
            font-weight: 600;
            transition: all 0.2s;
        }

        .logout-btn:hover {
            background: rgba(239, 68, 68, 0.2);
            border-color: #f87171;
            transform: translateY(-1px);
        }

        .icon-btn {
          cursor: pointer;
        }
      `}</style>
        </header>
    )
}
