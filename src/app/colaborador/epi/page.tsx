
'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, ShieldCheck, AlertTriangle } from 'lucide-react';
import { EpiPortalCard } from '@/components/modules/operational/EpiPortalCard';
import { ActionConfirmationModal } from '@/components/modules/ai/ActionConfirmationModal';

export default function EpiPage() {
    const [portalData, setPortalData] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [pendingAction, setPendingAction] = useState<any>(null);
    const [isProcessing, setIsProcessing] = useState(false);

    // Simulação de Contexto
    const simulatedUserId = 'worker-1';
    const simulatedTenantId = 'tenant-1';
    const simulatedEmployeeId = 'maria-silva';

    const fetchData = async () => {
        try {
            const res = await fetch(`/api/colaborador/dashboard?employeeId=${simulatedEmployeeId}`);
            if (!res.ok) throw new Error('Falha ao carregar dados do colaborador');
            const data = await res.json();
            setPortalData(data);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleConfirmSignature = async () => {
        if (!pendingAction) return;
        setIsProcessing(true);

        try {
            const res = await fetch('/api/copilot/actions', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    actionType: 'CONFIRM_EPI_DELIVERY',
                    payload: { 
                        eventId: pendingAction.id,
                        signatureHash: `sha256-${Math.random().toString(16).substring(2)}`
                    },
                    context: {
                        userId: simulatedUserId,
                        empresaClienteId: 'epi-test-client'
                    }
                })
            });

            if (res.ok) {
                // Refresh data
                setPortalData((prev: any) => ({
                    ...prev,
                    evidence: {
                        ...prev.evidence,
                        epis: prev.evidence.epis.map((e: any) => 
                            e.id === pendingAction.id ? { ...e, status: 'COMPLETED' } : e
                        )
                    }
                }));
            }
        } finally {
            setIsProcessing(false);
            setPendingAction(null);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-slate-950 flex items-center justify-center">
                <div className="w-8 h-8 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
            </div>
        );
    }

    const epis = portalData?.evidence?.epis || [];

    return (
        <div className="min-h-screen pb-24 p-4 md:p-6 max-w-lg mx-auto flex flex-col gap-6 animate-fade-in bg-slate-950">
            {/* Header */}
            <header className="flex items-center gap-4">
                <Link href="/colaborador" className="p-3 bg-white/5 rounded-xl border border-white/10 text-white hover:bg-white/10 transition-all">
                    <ArrowLeft size={20} />
                </Link>
                <div>
                    <h1 className="text-xl font-black text-white leading-none mb-1">Meus EPIs</h1>
                    <p className="text-xs font-bold text-text-dim uppercase tracking-wider">Cautela Ativa</p>
                </div>
            </header>

            {/* Instruction Banner */}
            <section className="p-5 rounded-3xl bg-primary/10 border border-primary/20 relative overflow-hidden">
                <div className="relative z-10 flex items-start gap-4">
                    <ShieldCheck className="text-primary shrink-0" size={24} />
                    <div>
                        <p className="text-sm font-black text-white mb-1">Confirme sua proteção</p>
                        <p className="text-[11px] text-text-dim leading-relaxed">
                            Verifique os itens entregues e assine digitalmente para confirmar o recebimento e o compromisso de uso.
                        </p>
                    </div>
                </div>
            </section>

            {/* List */}
            <div className="flex flex-col gap-4">
                {epis.length === 0 ? (
                    <div className="p-12 text-center rounded-3xl bg-white/[0.02] border border-white/5">
                        <p className="text-text-dim text-sm font-medium">Nenhum equipamento registrado.</p>
                    </div>
                ) : (
                    epis.map((epi: any, i: number) => (
                        <EpiPortalCard 
                            key={epi.id || `epi-${i}`} 
                            epi={epi} 
                            isProcessing={isProcessing && pendingAction?.id === epi.id}
                            onConfirm={() => setPendingAction(epi)}
                        />
                    ))
                )}
            </div>

            {/* Regulatory Note */}
            <footer className="mt-4 p-4 rounded-2xl bg-amber-500/5 border border-amber-500/10 flex items-start gap-3">
                <AlertTriangle size={16} className="text-amber-500 shrink-0 mt-0.5" />
                <p className="text-[10px] text-amber-500/80 leading-relaxed font-medium">
                    NR-06: Cabe ao empregado utilizar o EPI apenas para a finalidade a que se destina e responsabilizar-se pela sua guarda e conservação.
                </p>
            </footer>

            {/* Confirmation Modal */}
            <ActionConfirmationModal 
                isOpen={!!pendingAction}
                isProcessing={isProcessing}
                onClose={() => setPendingAction(null)}
                onConfirm={handleConfirmSignature}
                action={{
                    type: 'CONFIRM_EPI_DELIVERY',
                    label: 'Confirmar e Assinar Entrega',
                    description: `Você está confirmando que recebeu o EPI ${pendingAction?.name} (CA ${pendingAction?.ca}) em boas condições e foi orientado sobre o seu uso correto conforme a NR-06.`,
                    payload: pendingAction
                }}
            />
        </div>
    );
}
