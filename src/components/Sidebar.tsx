'use client'

import {
    BarChart3,
    FileText,
    ShieldCheck,
    Settings,
    LogOut,
    Layers,
    Activity,
    CreditCard,
    Users,
    MapPin,
    AlertCircle,
    ClipboardCheck,
    Command
} from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useBranding } from '@/contexts/BrandingContext'

const navigation = [
    {
        title: 'Geral',
        items: [
            { icon: BarChart3, label: 'Dashboard', href: '/' },
            { icon: Command, label: 'Insight Engine', href: '/dashboard/insights' },
        ]
    },
    {
        title: 'SST Operacional',
        items: [
            { icon: Users, label: 'Colaboradores', href: '/operational/employees' },
            { icon: MapPin, label: 'Mapeamento GHE', href: '/operational/mapping' },
            { icon: ClipboardCheck, label: 'Catálogo SST', href: '/catalog' },
        ]
    },
    {
        title: 'Comercial & FinOps',
        items: [
            { icon: FileText, label: 'Contratos', href: '/contracts' },
            { icon: CreditCard, label: 'Faturamento', href: '/billing' },
            { icon: Activity, label: 'Consumo IA', href: '/consumption' },
        ]
    },
    {
        title: 'Governança & Riscos',
        items: [
            { icon: ShieldCheck, label: 'Compliance Hub', href: '/admin/compliance' },
            { icon: AlertCircle, label: 'Saúde do Sistema', href: '/admin/system-health' },
            { icon: Layers, label: 'Auditoria Logs', href: '/audit' },
        ]
    }
]

export function Sidebar() {
    const pathname = usePathname()
    const { branding } = useBranding()

    if (pathname?.startsWith('/colaborador')) return null

    return (
        <aside className="sidebar glass">
            <div className="logo-section">
                <div className="logo-icon">
                    {branding.logoUrl ? (
                        <img src={branding.logoUrl} alt={branding.name} className="w-full h-full object-cover rounded-md" />
                    ) : (
                        branding.name.charAt(0)
                    )}
                </div>
                <span className="logo-text">{branding.name}</span>
            </div>

            <nav className="nav-menu">
                {navigation.map((group) => (
                    <div key={group.title} className="nav-group">
                        <h3 className="nav-group-title">{group.title}</h3>
                        {group.items.map((item) => {
                            const Icon = item.icon
                            const isActive = pathname === item.href || (item.href !== '/' && pathname?.startsWith(item.href))

                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className={`nav-item ${isActive ? 'active' : ''}`}
                                >
                                    <Icon size={18} />
                                    <span>{item.label}</span>
                                </Link>
                            )
                        })}
                    </div>
                ))}
            </nav>

            <div className="sidebar-footer">
                <div className="user-profile">
                    <div className="avatar" style={{ background: 'var(--primary-glow)', color: 'var(--primary)', borderColor: 'var(--primary)' }}>
                        JD
                    </div>
                    <div className="user-info">
                        <p className="user-name">John Doe</p>
                        <p className="user-role">Master Analytics</p>
                    </div>
                </div>
                <button className="logout-btn">
                    <LogOut size={18} />
                </button>
            </div>

            <style jsx>{`
        .sidebar {
          width: var(--sidebar-width);
          height: 100vh;
          border-radius: 0;
          border-left: none;
          border-top: none;
          border-bottom: none;
          display: flex;
          flex-direction: column;
          z-index: 50;
        }

        .logo-section {
          padding: 32px 24px;
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .logo-icon {
          width: 32px;
          height: 32px;
          background: var(--primary);
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 800;
          box-shadow: 0 0 15px var(--primary-glow);
        }

        .logo-text {
          font-size: 1.1rem;
          font-weight: 700;
          letter-spacing: -0.5px;
        }

        .nav-menu {
          flex: 1;
          padding: 0 16px;
          display: flex;
          flex-direction: column;
          gap: 20px;
          overflow-y: auto;
        }

        .nav-group {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .nav-group-title {
          padding: 0 16px 8px;
          font-size: 0.65rem;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 1.2px;
          color: var(--text-dim);
          opacity: 0.7;
        }

        .nav-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 10px 16px;
          border-radius: 10px;
          color: var(--text-muted);
          transition: all 0.2s ease;
          font-size: 0.9rem;
          font-weight: 500;
          border: 1px solid transparent;
        }

        .nav-item:hover {
          background: var(--bg-hover);
          color: var(--text-main);
        }

        .nav-item.active {
          background: var(--primary-glow);
          color: var(--primary);
          border: 1px solid var(--primary-glow);
          font-weight: 600;
        }

        .sidebar-footer {
          padding: 24px;
          border-top: 1px solid var(--border-glass);
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .user-profile {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .avatar {
          width: 36px;
          height: 36px;
          background: var(--bg-hover);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.8rem;
          font-weight: 600;
          border: 1px solid var(--border-glass);
        }

        .user-name {
          font-size: 0.85rem;
          font-weight: 600;
        }

        .user-role {
          font-size: 0.75rem;
          color: var(--text-dim);
        }

        .logout-btn {
          background: transparent;
          border: none;
          color: var(--text-dim);
          cursor: pointer;
          transition: color 0.2s;
        }

        .logout-btn:hover {
          color: var(--accent);
        }
      `}</style>
        </aside>
    )
}
