
'use client'

import { useState, useEffect } from 'react';
import { Bell, Check, Info, AlertTriangle, AlertCircle } from 'lucide-react';
// import { toast } from 'sonner'; // Removed due to install block

// Mock Types
type Notification = {
    id: string;
    title: string;
    message: string;
    severity: 'INFO' | 'WARNING' | 'CRITICAL';
    time: string;
    read: boolean;
};

export function NotificationCenter() {
    const [isOpen, setIsOpen] = useState(false);
    const [notifications, setNotifications] = useState<Notification[]>([
        { id: '1', title: 'Cota de IA', message: '85% consumido. Considere upgrade.', severity: 'WARNING', time: 'Agora', read: false },
        { id: '2', title: 'Novo ASO', message: 'ASO de Maria Silva emitido com sucesso.', severity: 'INFO', time: '2h atrás', read: false },
        { id: '3', title: 'Erro de Sincronia', message: 'Falha ao conectar com eSocial.', severity: 'CRITICAL', time: '1d atrás', read: true }
    ]);

    const unreadCount = notifications.filter(n => !n.read).length;

    const markAsRead = (id: string) => {
        setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
    };

    const getIcon = (severity: string) => {
        switch(severity) {
            case 'CRITICAL': return <AlertCircle className="text-red-500" size={16} />;
            case 'WARNING': return <AlertTriangle className="text-amber-500" size={16} />;
            default: return <Info className="text-blue-500" size={16} />;
        }
    };

    return (
        <div className="relative">
            <button 
                className="btn-icon relative"
                onClick={() => setIsOpen(!isOpen)}
            >
                <Bell size={20} className="text-muted" />
                {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-[10px] flex items-center justify-center text-white font-bold">
                        {unreadCount}
                    </span>
                )}
            </button>

            {isOpen && (
                <>
                    <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
                    <div className="absolute right-0 mt-2 w-80 bg-surface border border-border-glass rounded-xl shadow-xl z-50 overflow-hidden animate-in fade-in slide-in-from-top-2">
                        <div className="p-3 border-b border-border-glass bg-surface-hover flex justify-between items-center">
                            <h4 className="font-semibold text-sm">Notificações</h4>
                            <span className="text-xs text-muted">{unreadCount} não lidas</span>
                        </div>
                        <div className="max-h-[300px] overflow-y-auto">
                            {notifications.length === 0 ? (
                                <div className="p-4 text-center text-muted text-sm">Nenhuma notificação.</div>
                            ) : (
                                notifications.map(notif => (
                                    <div 
                                        key={notif.id} 
                                        className={`p-3 border-b border-border-glass flex gap-3 hover:bg-surface-hover transition-colors ${notif.read ? 'opacity-60' : 'bg-surface-active'}`}
                                        onClick={() => markAsRead(notif.id)}
                                    >
                                        <div className="mt-1">
                                            {getIcon(notif.severity)}
                                        </div>
                                        <div className="flex-1">
                                            <div className="flex justify-between items-start">
                                                <h5 className="text-sm font-medium leading-tight">{notif.title}</h5>
                                                <span className="text-[10px] text-muted whitespace-nowrap ml-2">{notif.time}</span>
                                            </div>
                                            <p className="text-xs text-muted mt-1 leading-snug">{notif.message}</p>
                                        </div>
                                        {!notif.read && (
                                            <div className="w-2 h-2 bg-primary rounded-full mt-1.5" />
                                        )}
                                    </div>
                                ))
                            )}
                        </div>
                        <div className="p-2 border-t border-border-glass text-center">
                            <button className="text-xs text-primary hover:underline">Ver todas</button>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}
