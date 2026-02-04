
import Link from 'next/link'
import { ArrowLeft, Activity, Calendar, Stethoscope, FileCheck, CheckCircle2, XCircle } from 'lucide-react'
import { getEmployeePortalData } from '../../operational/employees/[id]/services/getEmployeePortalData'

export default async function AsoPage() {
    // Simulação de Contexto
    const simulatedUserId = 'worker-1'
    const simulatedTenantId = 'tenant-1'
    const simulatedEmployeeId = 'maria-silva'

    const portalData = await getEmployeePortalData(simulatedEmployeeId, {
        userId: simulatedUserId,
        tenantId: simulatedTenantId
    })

    const { timeline, status } = portalData!;
    const asoEvents = timeline.filter((e: any) => e.type === 'ASO') || [];
    
    // Calcular próximo exame (Mock: pega o mais recente e adiciona 1 ano)
    const lastExam = asoEvents[0];
    const nextExamDate = lastExam ? new Date(new Date(lastExam.date).setFullYear(new Date(lastExam.date).getFullYear() + 1)) : new Date();

    return (
        <div className="min-h-screen pb-24 p-4 md:p-6 max-w-lg mx-auto flex flex-col gap-6 animate-fade-in">
            {/* Header */}
            <header className="flex items-center gap-4">
                <Link href="/colaborador" className="p-3 bg-white/5 rounded-xl border border-white/10 text-white hover:bg-white/10 transition-all">
                    <ArrowLeft size={20} />
                </Link>
                <div>
                    <h1 className="text-xl font-black text-white leading-none mb-1">Minha Saúde</h1>
                    <p className="text-xs font-bold text-text-dim uppercase tracking-wider">Histórico Clínico</p>
                </div>
            </header>

            {/* Status Hero */}
            <section className={`p-8 rounded-3xl border transition-all text-center relative overflow-hidden flex flex-col items-center gap-4 ${
                status.aso === 'VALID' 
                ? 'bg-success/5 border-success/20' 
                : 'bg-warning/5 border-warning/20'
            }`}>
                 <div className={`w-20 h-20 rounded-full flex items-center justify-center mb-2 ${
                    status.aso === 'VALID' ? 'bg-success/10 text-success' : 'bg-warning/10 text-warning'
                 }`}>
                    <Activity size={40} />
                 </div>
                 
                 <div>
                    <h2 className={`text-2xl font-black mb-1 ${
                        status.aso === 'VALID' ? 'text-success' : 'text-warning'
                    }`}>
                        {status.aso === 'VALID' ? 'Apto para Função' : 'Exame Pendente'}
                    </h2>
                    <p className="text-sm text-text-dim max-w-[280px] mx-auto leading-relaxed">
                        {status.aso === 'VALID' 
                            ? 'Seu Atestado de Saúde Ocupacional está válido. Próxima renovação prevista para:' 
                            : 'Seu exame periódico venceu. Entre em contato com o RH imediatamente.'}
                    </p>
                 </div>

                 {status.aso === 'VALID' && (
                    <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/10 mt-2">
                        <Calendar size={14} className="text-text-dim" />
                        <span className="text-sm font-bold text-white">
                            {nextExamDate.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })}
                        </span>
                    </div>
                 )}
            </section>

            {/* Timeline */}
            <section>
                <div className="flex items-center gap-4 mb-6">
                    <div className="h-px flex-1 bg-white/10"></div>
                    <span className="text-[10px] font-black uppercase text-text-dim tracking-widest">Linha do Tempo</span>
                    <div className="h-px flex-1 bg-white/10"></div>
                </div>

                <div className="relative pl-4 border-l border-white/10 space-y-8">
                    {asoEvents.map((event: any, idx: number) => (
                        <div key={idx} className="relative pl-6">
                            {/* Dot */}
                            <div className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-secondary border-[3px] border-slate-950 shadow-glow-secondary"></div>
                            
                            <div className="flex flex-col gap-2">
                                <span className="text-xs font-mono font-bold text-text-dim flex items-center gap-2">
                                    {new Date(event.date).toLocaleDateString('pt-BR')}
                                </span>
                                
                                <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] transition-all group">
                                    <div className="flex justify-between items-start mb-2">
                                        <h3 className="font-bold text-white text-sm">Exame {event.details || 'Periódico'}</h3>
                                        <span className="px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider bg-success/10 text-success border border-success/20">
                                            APTO
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-2 text-xs text-text-dim group-hover:text-white/80 transition-colors">
                                        <Stethoscope size={14} />
                                        <span>Dr. {event.doctor || 'Médico do Trabalho'}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    )
}
