'use client'

import { useState, useEffect } from 'react'
import { 
    Activity, 
    ShieldAlert, 
    ShieldCheck,
    AlertTriangle,
    HardHat, 
    FileText, 
    Calendar, 
    Fingerprint, 
    AlertCircle, 
    CheckCircle2, 
    Clock, 
    Stethoscope, 
    Briefcase,
    Zap,
    Download,
    FileSearch,
    BrainCircuit,
    MoreHorizontal,
    X,
    ChevronRight,
    Info,
    ExternalLink,
    History,
    Coins
} from 'lucide-react'
import { EpiDeliveryModal } from './EpiDeliveryModal'
import { DocumentInsightsPanel } from '@/components/modules/operational/DocumentInsightsPanel'
import { MedicalSurveillancePanel } from '@/components/modules/operational/MedicalSurveillancePanel'
import { AsoRequestModal } from '@/components/modules/operational/AsoRequestModal'
import { EpiControlPanel } from '@/components/modules/operational/EpiControlPanel'
import { EsocialControlPanel } from '@/components/modules/operational/EsocialControlPanel'
import { LegalAssetsPanel } from '@/components/modules/operational/LegalAssetsPanel'
import Link from 'next/link'
import ForensicTraceViewer from './ForensicTraceViewer'
import { ForensicCausalOverview } from './ForensicCausalOverview'
import { ForensicCatDossier } from './ForensicCatDossier'
import { ForensicBillingModal } from '../finance/ForensicBillingModal'

interface Employee360ViewProps {
    employeeId: string;
    onClose?: () => void;
}

export function Employee360View({ employeeId, onClose }: Employee360ViewProps) {
    const [data, setData] = useState<any>(null)
    const [loading, setLoading] = useState(true)
    const [activeTab, setActiveTab] = useState<'OVERVIEW' | 'RISKS' | 'VIGILANCE' | 'EPIS' | 'ESOCIAL' | 'DOCS' | 'FORENSIC'>('OVERVIEW')
    const [generating, setGenerating] = useState(false)
    const [generatingPpp, setGeneratingPpp] = useState(false)
    const [isEpiModalOpen, setIsEpiModalOpen] = useState(false)
    const [isAsoModalOpen, setIsAsoModalOpen] = useState(false)
    const [isBillingModalOpen, setIsBillingModalOpen] = useState(false)
    const [compliance, setCompliance] = useState<any>(null)
    const [traces, setTraces] = useState<any[]>([])
    const [injuries, setInjuries] = useState<any[]>([])

    const generatePpp = async () => {
        setGeneratingPpp(true)
        try {
            const res = await fetch(`/api/operational/employees/${employeeId}/ppp`)
            const json = await res.json()
            if (json.cabecalho) {
                console.log('PPP DATA (IN-128 Structure):', json)
                alert('Snapshot do PPP gerado com sucesso! Os dados técnicos foram reconstituídos para defesa jurídica.')
            } else {
                alert(`Erro: ${json.error}`)
            }
        } catch (err) {
            console.error('Erro ao gerar PPP:', err)
        } finally {
            setGeneratingPpp(false)
        }
    }

    const generateProtocol = async () => {
        setGenerating(true)
        try {
            const res = await fetch(`/api/operational/employees/${employeeId}/exams/protocol`, { method: 'POST' })
            const json = await res.json()
            if (json.success) {
                alert('Protocolo de exames gerado com sucesso! Disponível na aba de Documentos.')
                const resDash = await fetch(`/api/operational/employees/${employeeId}/dashboard`)
                const jsonDash = await resDash.json()
                setData(jsonDash)
            } else {
                alert(`Erro: ${json.error}`)
            }
        } catch (err) {
            console.error('Erro ao gerar protocolo:', err)
        } finally {
            setGenerating(false)
        }
    }

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true)
            try {
                const [dashRes, compRes, traceRes, injuryRes] = await Promise.all([
                    fetch(`/api/operational/employees/${employeeId}/dashboard`),
                    fetch(`/api/operational/employees/${employeeId}/compliance`),
                    fetch(`/api/operational/employees/${employeeId}/traces`),
                    fetch(`/api/operational/employees/${employeeId}/cat/forensic`)
                ])
                const dashJson = await dashRes.json()
                const compJson = await compRes.json()
                const traceJson = await traceRes.json()
                const injuryJson = await injuryRes.json()
                
                setData(dashJson)
                setCompliance(compJson)
                setTraces(traceJson)
                setInjuries(injuryJson)
            } catch (err) {
                console.error('Erro ao carregar dados 360:', err)
            } finally {
                setLoading(false)
            }
        }
        fetchData()
    }, [employeeId])

    if (loading) return (
        <div className="loading-state">
            <div className="spinner"></div>
            <p>Consolidando Camadas Técnicas...</p>
        </div>
    )

    if (!data) return <div className="error-state">Falha ao carregar prontuário 360º.</div>

    return (
        <div className="employee-360-view animate-fade-in">
            {/* 1. Header do Colaborador */}
            <header className="profile-header-aggregator glass">
                <div className="profile-main">
                    <div className="large-avatar-glow">
                        {data.employee.name.charAt(0)}
                    </div>
                    <div className="profile-text">
                        <div className="name-row">
                            <h2>{data.employee.name}</h2>
                            <span className={`status-pill ${data.employee.status?.toLowerCase() || 'active'}`}>
                                {data.employee.status || 'Ativo'}
                            </span>
                        </div>
                        <div className="meta-row">
                            <span><Fingerprint size={14} /> {data.employee.cpf}</span>
                            <span><Briefcase size={14} /> {data.employee.company}</span>
                            <span><Calendar size={14} /> Admissão: {new Date(data.employee.admissionDate).toLocaleDateString()}</span>
                        </div>
                    </div>
                </div>
                <div className="header-actions">
                    <button className="btn-base btn-primary-glow" onClick={() => setIsAsoModalOpen(true)} disabled={generating}>
                        <Stethoscope size={18} /> {generating ? 'Gerando...' : 'Gerar Protocolo'}
                    </button>
                    <button className="btn-base btn-secondary-glass" onClick={() => generatePpp()} disabled={generatingPpp}>
                        <Fingerprint size={18} /> {generatingPpp ? 'Reconstituindo...' : 'Gerar PPP'}
                    </button>
                    <button className="btn-base btn-ghost-glass" onClick={() => setIsEpiModalOpen(true)}>
                        <HardHat size={18} /> Registrar EPI
                    </button>
                    <button className="btn-ghost-circle hover-lift"><MoreHorizontal size={18} /></button>
                </div>
            </header>

            {/* 2. Quick Stats Grid */}
            <div className="stats-grid">
                <div className={`stat-card ${data.health.asoStatus === 'VALID' ? 'success' : 'warning'}`}>
                    <div className="stat-icon"><Stethoscope /></div>
                    <div className="stat-content">
                        <label>Status de ASO</label>
                        <strong>{data.health.asoStatus}</strong>
                        <span>Último: {data.health.lastAsoDate ? new Date(data.health.lastAsoDate).toLocaleDateString() : 'N/A'}</span>
                    </div>
                </div>
                <div className={`stat-card ${data.safety.epiCompliance === 'OK' ? 'success' : 'danger'}`}>
                    <div className="stat-icon"><ShieldAlert /></div>
                    <div className="stat-content">
                        <label>EPI / Proteção</label>
                        <strong>{data.safety.epiCompliance}</strong>
                        <span>{data.evidence.epis.length} entregas ativas</span>
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon"><Activity /></div>
                    <div className="stat-content">
                        <label>Riscos Ativos</label>
                        <strong>{data.timeline[0]?.risks.length || 0}</strong>
                        <span>GHE: {data.timeline[0]?.ghe || 'Sem GHE'}</span>
                    </div>
                </div>
                <div className="stat-card info">
                    <div className="stat-icon"><Zap /></div>
                    <div className="stat-content">
                        <label>eSocial (S-2240)</label>
                        <strong>{data.esocial.s2240}</strong>
                        <span>Sincronizado via OP-5</span>
                    </div>
                </div>
            </div>

            {/* 3. Navigation Tabs */}
            <nav className="view-tabs">
                <button className={activeTab === 'OVERVIEW' ? 'active' : ''} onClick={() => setActiveTab('OVERVIEW')}>Resumo</button>
                <button className={activeTab === 'RISKS' ? 'active' : ''} onClick={() => setActiveTab('RISKS')}>Riscos & GHE</button>
                <button className={activeTab === 'VIGILANCE' ? 'active' : ''} onClick={() => setActiveTab('VIGILANCE')}>Vigilância Médica</button>
                <button className={activeTab === 'EPIS' ? 'active' : ''} onClick={() => setActiveTab('EPIS')}>EPIs</button>
                <button className={activeTab === 'ESOCIAL' ? 'active' : ''} onClick={() => setActiveTab('ESOCIAL')}>eSocial</button>
                <button className={activeTab === 'DOCS' ? 'active' : ''} onClick={() => setActiveTab('DOCS')}>Ativos Legais</button>
                <button className={activeTab === 'FORENSIC' ? 'active' : ''} onClick={() => setActiveTab('FORENSIC')}>
                    <History size={14} className="inline mr-1" /> Trilha Forense
                </button>
            </nav>

            {/* 4. Tab Content Area */}
            <main className="tab-content-area glass">
                {activeTab === 'OVERVIEW' && (
                    <div className="overview-tab grid-2">
                        {/* Compliance Section */}
                        {compliance && (
                            <div className={`p-4 rounded-xl border-2 flex flex-col gap-3 transition-all duration-300 ${
                                compliance.status === 'PROTECTED' ? 'bg-emerald-500/10 border-emerald-500/30' :
                                compliance.status === 'WARNING' ? 'bg-amber-500/10 border-amber-500/30' :
                                'bg-rose-500/10 border-rose-500/30'
                            }`} style={{ gridColumn: 'span 2' }}>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        {compliance.status === 'PROTECTED' ? <ShieldCheck className="text-emerald-500" /> : <ShieldAlert className={compliance.status === 'WARNING' ? 'text-amber-500' : 'text-rose-500'} />}
                                        <h3 className="font-bold text-white">Cadeia Causal SST proativa</h3>
                                    </div>
                                    <div className="text-2xl font-black text-white">{compliance.score}%</div>
                                </div>
                                
                                {compliance.gaps.length > 0 ? (
                                    <div className="flex flex-col gap-4">
                                        <div className="flex flex-col gap-2">
                                            {compliance.gaps.map((gap: any, idx: number) => (
                                                <div key={idx} className="flex items-start gap-2 text-xs bg-black/20 p-2 rounded-lg border border-white/5">
                                                    <AlertTriangle size={14} className={gap.severity === 'CRITICAL' ? 'text-rose-500' : 'text-amber-500'} />
                                                    <div>
                                                        <span className="font-bold block">{gap.type}: {gap.risk || ''}</span>
                                                        <span className="text-white/60">{gap.message}</span>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>

                                        {compliance.recommendations?.length > 0 && (
                                            <div className="mt-2 border-t border-white/10 pt-3">
                                                <h4 className="text-[10px] uppercase font-black text-rose-400 mb-2 flex items-center gap-1">
                                                    <Zap size={10} /> Plano de Mitigação Sugerido
                                                </h4>
                                                <div className="flex flex-wrap gap-2">
                                                    {compliance.recommendations.map((rec: string, idx: number) => (
                                                        <span key={idx} className="text-[10px] bg-rose-500/20 text-rose-300 px-2 py-1 rounded-md border border-rose-500/20">
                                                            {rec}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                ) : (
                                    <p className="text-xs text-white/60">Nenhuma lacuna crítica detectada. Cadeia de proteção validada.</p>
                                )}
                            </div>
                        )}
                        <section className="timeline-widget section-box">
                            <div className="section-header">
                                <Clock size={18} /> <h3>Linha do Tempo Ocupacional</h3>
                            </div>
                            <div className="timeline-list">
                                {data.timeline.map((period: any, idx: number) => (
                                    <div key={idx} className="timeline-item-360">
                                        <div className="dot-line">
                                            <div className="dot"></div>
                                            <div className="line"></div>
                                        </div>
                                        <div className="item-details">
                                            <div className="period-badge">{period.period}</div>
                                            <strong>{period.ghe}</strong>
                                            <p>{period.risks.length} agentes de risco vinculados</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>
                        <section className="event-history-widget section-box">
                            <div className="section-header">
                                <Activity size={18} /> <h3>Eventos Recentes</h3>
                            </div>
                            <div className="events-mini-list">
                                {data.events.slice(0, 5).map((ev: any) => (
                                    <div key={ev.id} className="event-item-mini">
                                        <div className={`ev-icon ${ev.type.toLowerCase()}`}>
                                            {ev.type === 'ASO' ? <Stethoscope size={14}/> : <Zap size={14}/>}
                                        </div>
                                        <div className="ev-info">
                                            <span className="type">{ev.type}</span>
                                            <span className="date">{new Date(ev.date).toLocaleDateString()}</span>
                                        </div>
                                        <span className="ev-status">{ev.status}</span>
                                    </div>
                                ))}
                            </div>
                        </section>
                        <section className="insights-widget" style={{ gridColumn: 'span 2' }}>
                            <DocumentInsightsPanel insights={data.insights || []} />
                        </section>
                    </div>
                )}

                {activeTab === 'FORENSIC' && (
                    <div className="forensic-tab flex flex-col gap-6">
                        <ForensicCausalOverview analysis={compliance} />
                        
                        {injuries && injuries.length > 0 && injuries.map((injury, idx) => (
                            <ForensicCatDossier key={idx} analysis={injury} />
                        ))}
                        
                        <div className="bg-success/5 border border-success/20 p-4 rounded-2xl flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="w-2 h-2 rounded-full bg-success animate-pulse shadow-glow-success"></div>
                                <span className="text-[10px] font-black text-white uppercase tracking-[0.2em]">Célula Auditável Ativa</span>
                            </div>
                            <div className="flex items-center gap-4">
                                <span className="text-[8px] font-mono text-success/40">NODE_INTEGRITY: 100% SECURE</span>
                                <button 
                                    onClick={() => setIsBillingModalOpen(true)}
                                    className="flex items-center gap-2 px-3 py-1.5 bg-success/10 border border-success/30 rounded-lg text-success hover:bg-success/20 transition-all group"
                                >
                                    <Coins size={12} className="group-hover:scale-110 transition-transform" />
                                    <span className="text-[9px] font-black uppercase tracking-widest">Gerar Dossiê (50c)</span>
                                </button>
                            </div>
                        </div>
                        <ForensicTraceViewer traces={traces} />
                    </div>
                )}

                {activeTab === 'VIGILANCE' && (
                    <div className="vigilance-tab flex flex-col gap-6">
                        <MedicalSurveillancePanel 
                            exams={data.health.exams.map((e: any, i: number) => ({
                                id: `exam-${i}`,
                                ...e,
                                lastDate: data.evidence.exams?.find((ex: any) => ex.code === e.code)?.date,
                                status: data.evidence.exams?.find((ex: any) => ex.code === e.code) ? 'VALID' : 'GAP'
                            }))} 
                            asoStatus={data.health.asoStatus} 
                        />
                    </div>
                )}

                {activeTab === 'RISKS' && (
                    <div className="risks-tab section-box">
                        <div className="section-header"><AlertCircle /> <h3>Riscos do Posto & GHE Atual</h3></div>
                        <table className="data-table-360">
                            <thead>
                                <tr>
                                    <th>Agente</th>
                                    <th>Tipo</th>
                                    <th>Severidade</th>
                                    <th>Probabilidade</th>
                                    <th>Grau de Risco</th>
                                </tr>
                            </thead>
                            <tbody>
                                {data.timeline[0]?.risks.map((r: any, idx: number) => {
                                    const score = r.severity * r.probability;
                                    const level = score > 15 ? 'CRITICAL' : score > 9 ? 'HIGH' : score > 4 ? 'MEDIUM' : 'LOW';
                                    return (
                                        <tr key={idx}>
                                            <td><strong>{r.agent}</strong></td>
                                            <td><span className="type-tag">{r.type}</span></td>
                                            <td>{r.severity}</td>
                                            <td>{r.probability}</td>
                                            <td>
                                                <span className={`risk-level-badge ${level.toLowerCase()}`}>
                                                    {level} ({score})
                                                </span>
                                            </td>
                                        </tr>
                                    )
                                })}
                            </tbody>
                        </table>
                    </div>
                )}

                {activeTab === 'EPIS' && (
                    <div className="epis-tab flex flex-col gap-6">
                        <EpiControlPanel 
                            epis={data.protection.epis.map((e: any, i: number) => ({
                                id: `epi-${i}`,
                                ...e,
                                status: e.isExpired ? 'VENCIDO' : e.needsReplacement ? 'SUBSTITUICAO' : 'EFETIVO'
                            }))} 
                        />
                    </div>
                )}

                {activeTab === 'ESOCIAL' && (
                    <div className="esocial-tab">
                        <EsocialControlPanel traces={traces} />
                    </div>
                )}

                {activeTab === 'DOCS' && (
                    <div className="docs-tab">
                        <LegalAssetsPanel assets={data.legalAssets} />
                    </div>
                )}
            </main>

            {isEpiModalOpen && (
                <EpiDeliveryModal 
                    employeeId={employeeId}
                    employeeName={data.employee.name}
                    onClose={() => setIsEpiModalOpen(false)}
                    onSuccess={() => {
                        setIsEpiModalOpen(false)
                        const fetchDashboard = async () => {
                            setLoading(true)
                            try {
                                const res = await fetch(`/api/operational/employees/${employeeId}/dashboard`)
                                const json = await res.json()
                                setData(json)
                            } catch (err) {
                                console.error('Erro ao recarregar dashboard:', err)
                            } finally {
                                setLoading(false)
                            }
                        }
                        fetchDashboard()
                        alert('EPI registrado com sucesso no dossiê auditável!')
                    }}
                />
            )}

            {isAsoModalOpen && (
                <AsoRequestModal 
                    employeeId={employeeId}
                    employeeName={data.employee.name}
                    onClose={() => setIsAsoModalOpen(false)}
                    onSuccess={() => {
                        setIsAsoModalOpen(false)
                        const fetchDashboard = async () => {
                            setLoading(true)
                            try {
                                const res = await fetch(`/api/operational/employees/${employeeId}/dashboard`)
                                const json = await res.json()
                                setData(json)
                            } catch (err) {
                                console.error('Erro ao recarregar dashboard:', err)
                            } finally {
                                setLoading(false)
                            }
                        }
                        fetchDashboard()
                    }}
                />
            )}

            {isBillingModalOpen && (
                <ForensicBillingModal
                    isOpen={isBillingModalOpen}
                    onClose={() => setIsBillingModalOpen(false)}
                    onConfirm={() => {
                        window.open(`/operational/employees/${employeeId}/dossier`, '_blank')
                        setIsBillingModalOpen(false)
                    }}
                    itemTitle="Dossiê Forense Certificado (SST+CAT)"
                    itemCost={50}
                    currentBalance={500} // Mocked for now
                />
            )}

            <style jsx>{`
                .employee-360-view {
                    display: flex; flex-direction: column; gap: 24px; padding: 0 4px;
                    color: white;
                }
                .profile-header-aggregator {
                    padding: 32px; border-radius: 24px; display: flex; justify-content: space-between; align-items: center;
                }
                .profile-main { display: flex; gap: 24px; align-items: center; }
                .large-avatar-glow {
                    width: 72px; height: 72px; border-radius: 20px;
                    background: var(--primary-glow); border: 2px solid var(--primary);
                    display: flex; align-items: center; justify-content: center;
                    font-size: 2rem; font-weight: 800; color: var(--primary);
                    box-shadow: 0 0 20px var(--primary-glow);
                }
                .name-row { display: flex; align-items: center; gap: 16px; margin-bottom: 8px; }
                .name-row h2 { font-size: 1.6rem; font-weight: 900; }
                .status-pill { font-size: 0.7rem; font-weight: 800; padding: 4px 10px; border-radius: 20px; text-transform: uppercase; }
                .status-pill.active { background: #10b98122; color: #10b981; }
                .meta-row { display: flex; gap: 20px; color: var(--text-dim); font-size: 0.85rem; }
                .meta-row span { display: flex; align-items: center; gap: 6px; }
                .header-actions { display: flex; gap: 12px; }
                .stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
                .stat-card { 
                    background: rgba(255,255,255,0.03); border: 1px solid var(--border-glass);
                    padding: 16px; border-radius: 20px; display: flex; gap: 16px; align-items: center;
                }
                .stat-icon { 
                    width: 44px; height: 44px; border-radius: 12px; background: rgba(0,0,0,0.2);
                    display: flex; align-items: center; justify-content: center; color: var(--text-dim);
                }
                .stat-card.success .stat-icon { color: #10b981; background: #10b98111; }
                .stat-card.warning .stat-icon { color: #f59e0b; background: #f59e0b11; }
                .stat-card.danger .stat-icon { color: #ef4444; background: #ef444411; }
                .stat-content { display: flex; flex-direction: column; }
                .stat-content label { font-size: 0.7rem; font-weight: 800; color: var(--text-dim); text-transform: uppercase; }
                .stat-content strong { font-size: 1.1rem; font-weight: 800; }
                .stat-content span { font-size: 0.7rem; color: var(--text-muted); }
                .view-tabs { display: flex; gap: 8px; border-bottom: 1px solid var(--border-glass); padding: 0 8px; overflow-x: auto; }
                .view-tabs button {
                    background: transparent; border: none; padding: 12px 16px;
                    color: var(--text-dim); font-weight: 700; cursor: pointer;
                    border-bottom: 2px solid transparent; transition: all 0.2s;
                    white-space: nowrap;
                }
                .view-tabs button:hover { color: white; }
                .view-tabs button.active { color: var(--secondary); border-bottom-color: var(--secondary); }
                .tab-content-area { min-height: 400px; padding: 32px; border-radius: 0 0 24px 24px; }
                .section-box { display: flex; flex-direction: column; gap: 24px; }
                .section-header { display: flex; align-items: center; gap: 12px; padding-bottom: 12px; border-bottom: 1px solid rgba(255,255,255,0.05); }
                .section-header h3 { font-size: 1.1rem; font-weight: 800; }
                .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 32px; }
                .timeline-list { display: flex; flex-direction: column; }
                .timeline-item-360 { display: flex; gap: 16px; }
                .dot-line { display: flex; flex-direction: column; align-items: center; }
                .dot { width: 12px; height: 12px; border-radius: 6px; background: var(--secondary); border: 2px solid var(--bg-main); z-index: 1; }
                .line { flex: 1; width: 2px; background: var(--border-glass); margin-top: -4px; margin-bottom: -4px; }
                .timeline-item-360:last-child .line { display: none; }
                .item-details { padding-bottom: 24px; display: flex; flex-direction: column; gap: 4px; }
                .period-badge { font-size: 0.65rem; font-weight: 800; color: var(--text-muted); }
                .events-mini-list { display: flex; flex-direction: column; gap: 12px; }
                .event-item-mini {
                    background: rgba(0,0,0,0.2); padding: 12px 16px; border-radius: 12px;
                    display: flex; align-items: center; gap: 12px;
                }
                .ev-icon { width: 32px; height: 32px; border-radius: 8px; display: flex; align-items: center; justify-content: center; }
                .ev-icon.aso { background: #3b82f622; color: #3b82f6; }
                .ev-info { flex: 1; display: flex; flex-direction: column; }
                .ev-info .type { font-size: 0.85rem; font-weight: 700; }
                .ev-info .date { font-size: 0.7rem; color: var(--text-muted); }
                .ev-status { font-size: 0.65rem; font-weight: 800; color: #10b981; text-transform: uppercase; }
                .data-table-360 { width: 100%; border-collapse: collapse; }
                .data-table-360 th { text-align: left; color: var(--text-dim); font-size: 0.75rem; text-transform: uppercase; padding: 12px; }
                .data-table-360 td { padding: 16px 12px; border-bottom: 1px solid rgba(255,255,255,0.03); }
                .type-tag { font-size: 0.7rem; padding: 2px 8px; border-radius: 4px; background: rgba(255,255,255,0.05); color: var(--text-dim); }
                .risk-level-badge { font-size: 0.7rem; font-weight: 800; padding: 4px 8px; border-radius: 6px; }
                .risk-level-badge.low { background: #10b98122; color: #10b981; }
                .risk-level-badge.medium { background: #f59e0b22; color: #f59e0b; }
                .risk-level-badge.high { background: #ef444422; color: #ef4444; }
                .risk-level-badge.critical { background: #ef4444; color: white; }
                .epi-grid-360 { display: grid; grid-template-columns: 300px 1fr; gap: 32px; }
                .epi-requirements h4, .epi-history h4 { font-size: 0.9rem; font-weight: 800; margin-bottom: 16px; color: var(--text-dim); }
                .epi-requirements ul { list-style: none; display: flex; flex-direction: column; gap: 12px; }
                .epi-requirements li { display: flex; align-items: center; gap: 10px; font-size: 0.95rem; }
                .compact-table { width: 100%; font-size: 0.85rem; }
                .compact-table th { text-align: left; padding: 8px; color: var(--text-muted); }
                .compact-table td { padding: 12px 8px; border-bottom: 1px solid rgba(255,255,255,0.03); }
                .ca-tag { background: rgba(0,0,0,0.3); padding: 2px 6px; border-radius: 4px; font-weight: 700; color: var(--secondary); }
                .docs-grid-aggregator { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 16px; }
                .doc-card-360 {
                    background: rgba(255,255,255,0.03); border: 1px solid var(--border-glass);
                    padding: 20px; border-radius: 16px; display: flex; align-items: center; gap: 16px;
                    transition: all 0.2s;
                }
                .doc-card-360:hover { background: rgba(255,255,255,0.06); transform: translateY(-2px); }
                .doc-icon { color: var(--secondary); }
                .doc-meta { flex: 1; display: flex; flex-direction: column; }
                .doc-meta strong { font-size: 0.9rem; }
                .doc-meta span { font-size: 0.75rem; color: var(--text-muted); }
                .btn-icon-aggregator { background: transparent; border: none; color: var(--text-dim); cursor: pointer; }
                .btn-icon-aggregator:hover { color: var(--secondary); }
                .ppp-special { border-color: var(--secondary-glow); background: rgba(6, 182, 212, 0.05); }
                .esocial-grid-360 { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }
                .protocol-history { display: flex; flex-direction: column; gap: 8px; }
                .loading-state { height: 500px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 20px; }
                .spinner { width: 40px; height: 40px; border: 4px solid var(--border-glass); border-top-color: var(--secondary); border-radius: 50%; animation: spin 1s linear infinite; }
                .btn-base { display: flex; align-items: center; gap: 8px; padding: 10px 20px; border-radius: 12px; font-weight: 700; font-size: 0.9rem; transition: all 0.2s; cursor: pointer; border: none; }
                .btn-primary-glow { background: var(--primary); color: white; box-shadow: 0 0 15px var(--primary-glow); }
                .btn-primary-glow:hover { transform: translateY(-2px); box-shadow: 0 0 25px var(--primary-glow); }
                .btn-secondary-glass { background: rgba(255,255,255,0.05); color: white; border: 1px solid var(--border-glass); }
                .btn-secondary-glass:hover { background: rgba(255,255,255,0.1); }
                .btn-ghost-glass { background: transparent; color: var(--text-dim); border: 1px solid var(--border-glass); }
                .btn-ghost-glass:hover { color: white; background: rgba(255,255,255,0.05); }
                @keyframes spin { to { transform: rotate(360deg); } }
            `}</style>
        </div>
    )
}
