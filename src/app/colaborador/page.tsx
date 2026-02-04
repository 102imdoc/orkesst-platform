
import Link from 'next/link'
import { ShieldCheck, FileText, GraduationCap, MapPin, Bell, AlertTriangle, ChevronRight, Activity, ThermometerSun } from 'lucide-react'
import { getEmployeePortalData } from '../operational/employees/[id]/services/getEmployeePortalData'
import { CopilotInsightCard } from '@/components/modules/ai/CopilotInsightCard'

export default async function ColaboradorPortal() {
  // Simulação de Contexto (Em prod viria da sessão do Usuário Autenticado)
  const simulatedUserId = 'worker-1'
  const simulatedTenantId = 'tenant-1'
  const simulatedEmployeeId = 'maria-silva' // Padronizado para bater com a URL e MockStore

  let portalData;
  let error;

  try {
    portalData = await getEmployeePortalData(simulatedEmployeeId, {
        userId: simulatedUserId,
        tenantId: simulatedTenantId
    })
  } catch (e: any) {
    error = e.message
  }

  if (error) {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center gap-6 bg-slate-950">
            <div className="w-20 h-20 rounded-full bg-error/10 flex items-center justify-center border border-error/20">
                <AlertTriangle size={32} className="text-error" />
            </div>
            <div>
                <h2 className="text-2xl font-black text-white mb-2">Acesso Restrito</h2>
                <p className="text-text-dim max-w-sm">{error}</p>
            </div>
            <button className="px-6 py-3 bg-white/5 border border-white/10 rounded-xl text-white font-bold hover:bg-white/10 transition-all">
                Solicitar Suporte
            </button>
        </div>
    )
  }

  const { evidence, timeline, employee, status } = portalData!;
  const employeeName = employee.name;
  const epis = evidence.epis || [];
  const exams = evidence.exams || [];
  const eventHistory = timeline || [];
  const lastAsoDate = portalData?.health?.lastAsoDate;
  const unitName = (portalData as any).structure?.unidade?.name || 'Unidade Geral';

  const firstName = employeeName.split(' ')[0];
  const hasPendingExams = exams.some((e: any) => e.status === 'PENDING');
  const hasPendingEpis = epis.some((e: any) => e.status === 'PENDING');

  return (
    <div className="min-h-screen pb-24 p-4 md:p-6 max-w-lg mx-auto flex flex-col gap-8 animate-fade-in">
        {/* ... header ... */}
        {/* [Phase 47] Proactive Copilot Insight */}
        <div className="mb-2">
            <CopilotInsightCard 
                intent="COLLABORATOR_FITNESS_CHECK" 
                context={{ employeeId: simulatedEmployeeId }}
                title="Status de Aptidão (IA)"
                variant={status.aso === 'VALID' && !hasPendingExams ? "success" : "warning"}
            />
        </div>

        {/* Primary Status Card (ASO) */}
        <Link href="/colaborador/aso" className="group">
            <section className={`p-6 rounded-3xl border transition-all relative overflow-hidden ${
                status.aso === 'VALID' && !hasPendingExams 
                ? 'bg-success/5 border-success/20 hover:bg-success/10' 
                : 'bg-warning/5 border-warning/20 hover:bg-warning/10'
            }`}>
                {/* Background Decorator */}
                <div className="absolute -right-4 -top-4 opacity-[0.05] group-hover:scale-110 transition-transform duration-700">
                    <Activity size={120} />
                </div>

                <div className="relative z-10 flex flex-col gap-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                            <div className={`w-2.5 h-2.5 rounded-full shadow-lg ${
                                status.aso === 'VALID' && !hasPendingExams ? 'bg-success shadow-glow-success' : 'bg-warning shadow-glow-warning animate-pulse'
                            }`}></div>
                            <span className={`text-sm font-black uppercase tracking-wider ${
                                status.aso === 'VALID' && !hasPendingExams ? 'text-success' : 'text-warning'
                            }`}>
                                {status.aso === 'VALID' && !hasPendingExams ? 'Saúde em Dia' : 'Atenção Necessária'}
                            </span>
                        </div>
                        <ChevronRight size={18} className="text-white/30 group-hover:translate-x-1 transition-transform" />
                    </div>

                    <div>
                        <p className="text-2xl font-black text-white leading-tight mb-2">
                            {status.aso === 'VALID' && !hasPendingExams ? 'Você está APTO para o trabalho.' : hasPendingExams ? 'Exames complementares pendentes.' : 'Seu exame periódico venceu.'}
                        </p>
                        <p className="text-xs text-text-dim font-medium leading-relaxed max-w-[90%]">
                            {lastAsoDate 
                                ? <>Último ASO em <span className="text-white font-bold">{new Date(lastAsoDate).toLocaleDateString('pt-BR')}</span>.</> 
                                : 'Nenhum ASO registrado.'}
                            {(status.aso !== 'VALID' || hasPendingExams) && ' Regularize sua situação com o SESMT.'}
                        </p>
                    </div>
                </div>
            </section>
        </Link>

        {/* Quick Actions Grid */}
        <section className="grid grid-cols-2 gap-4">
            <Link href="/colaborador/epi" className={`group p-5 bg-white/[0.02] border rounded-3xl transition-all relative overflow-hidden ${
                hasPendingEpis ? 'border-warning/30 bg-warning/5 hover:bg-warning/10' : 'border-white/5 hover:bg-white/[0.04]'
            }`}>
                <div className={`absolute top-4 right-4 px-2 py-0.5 rounded-lg text-[10px] font-black text-white backdrop-blur-md ${
                     hasPendingEpis ? 'bg-warning shadow-glow-warning' : 'bg-white/10'
                }`}>
                    {epis.length}
                </div>
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform ${
                    hasPendingEpis ? 'bg-warning/10 text-warning' : 'bg-primary/10 text-primary'
                }`}>
                    <ShieldCheck size={20} />
                </div>
                <p className="text-sm font-bold text-white mb-0.5">Meus EPIs</p>
                <p className="text-[10px] text-text-dim">
                    {hasPendingEpis ? 'Confirmar recebimento' : 'Ver cautela ativa'}
                </p>
                {hasPendingEpis && (
                    <div className="absolute bottom-0 right-0 w-8 h-8 bg-warning/20 rounded-tl-2xl flex items-center justify-center text-warning">
                        <AlertTriangle size={14} className="animate-pulse" />
                    </div>
                )}
            </Link>

            <Link href="/colaborador/exames" className={`group p-5 bg-white/[0.02] border rounded-3xl transition-all relative overflow-hidden ${
                hasPendingExams ? 'border-warning/30 bg-warning/5 hover:bg-warning/10' : 'border-white/5 hover:bg-white/[0.04]'
            }`}>
                <div className={`absolute top-4 right-4 px-2 py-0.5 rounded-lg text-[10px] font-black text-white backdrop-blur-md ${
                     hasPendingExams ? 'bg-warning shadow-glow-warning' : 'bg-white/10'
                }`}>
                    {exams.length}
                </div>
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform ${
                    hasPendingExams ? 'bg-warning/10 text-warning' : 'bg-secondary/10 text-secondary'
                }`}>
                    <Activity size={20} />
                </div>
                <p className="text-sm font-bold text-white mb-0.5">Exames</p>
                <p className="text-[10px] text-text-dim">
                    {hasPendingExams ? 'Pendências técnicas' : 'Histórico clínico'}
                </p>
                {hasPendingExams && (
                    <div className="absolute bottom-0 right-0 w-8 h-8 bg-warning/20 rounded-tl-2xl flex items-center justify-center text-warning">
                        <AlertTriangle size={14} className="animate-pulse" />
                    </div>
                )}
            </Link>

            <div className="group p-5 bg-white/[0.02] border border-white/5 rounded-3xl hover:bg-white/[0.04] transition-all relative overflow-hidden opacity-60 cursor-not-allowed">
                <div className="absolute top-4 right-4 bg-white/5 px-2 py-0.5 rounded-lg text-[10px] font-black text-text-dim backdrop-blur-md">
                    0
                </div>
                <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary mb-4">
                    <GraduationCap size={20} />
                </div>
                <p className="text-sm font-bold text-white mb-0.5">Treinos</p>
                <p className="text-[10px] text-text-dim">Capacitação</p>
            </div>

            <div className="group p-5 bg-white/[0.02] border border-white/5 rounded-3xl hover:bg-white/[0.04] transition-all relative overflow-hidden opacity-60 cursor-not-allowed">
                 <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-500 mb-4">
                    <FileText size={20} />
                </div>
                <p className="text-sm font-bold text-white mb-0.5">Docs</p>
                <p className="text-[10px] text-text-dim">Holerites e Contratos</p>
            </div>

            <div className="group p-5 bg-white/[0.02] border border-white/5 rounded-3xl hover:bg-white/[0.04] transition-all relative overflow-hidden opacity-60 cursor-not-allowed">
                 <div className="w-10 h-10 rounded-xl bg-pink-500/10 flex items-center justify-center text-pink-500 mb-4">
                    <MapPin size={20} />
                </div>
                <p className="text-sm font-bold text-white mb-0.5">Posto</p>
                <p className="text-[10px] text-text-dim">{unitName}</p>
            </div>
        </section>

        {/* Environment Alert (Mock) */}
        <section className="p-5 rounded-2xl bg-gradient-to-r from-slate-900 to-slate-800 border border-white/5 relative overflow-hidden">
             <div className="absolute top-0 right-0 p-4 opacity-10">
                <ThermometerSun size={60} />
            </div>
            <div className="relative z-10">
                <p className="text-[10px] font-black text-amber-500 uppercase tracking-widest mb-2 flex items-center gap-2">
                    <AlertTriangle size={12} /> Alerta Ambiental
                </p>
                <p className="text-xs text-slate-300 leading-relaxed font-medium">
                    Previsão de <span className="text-white font-bold">alta temperatura</span> (32°C) na sua unidade hoje.
                    Hidrate-se e faça pausas térmicas conforme NR-15.
                </p>
            </div>
        </section>

        {/* Footer Help */}
        <footer className="text-center mt-auto">
            <button className="text-xs font-bold text-text-dim hover:text-white transition-colors underline decoration-white/20 underline-offset-4">
                Precisa de ajuda com o SESMT?
            </button>
        </footer>
    </div>
  )
}
