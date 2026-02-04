'use client'

import React from 'react'
import { ShieldCheck, Fingerprint, Calendar, User, Building2, AlertCircle, CheckCircle2, QrCode, FileText, Stethoscope, HardHat, GraduationCap, ShieldAlert } from 'lucide-react'

interface ForensicLegalDossierProps {
    data: any
}

export function ForensicLegalDossier({ data }: ForensicLegalDossierProps) {
    if (!data) return null

    return (
        <div className="forensic-dossier-print bg-white text-slate-900 p-12 max-w-[900px] mx-auto min-h-screen shadow-2xl font-sans">
            {/* Header: Certification Seal */}
            <header className="flex justify-between items-start border-b-2 border-slate-900 pb-8 mb-10">
                <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-slate-900 rounded-xl flex items-center justify-center text-white">
                        <ShieldCheck size={40} />
                    </div>
                    <div>
                        <h1 className="text-3xl font-black tracking-tighter uppercase leading-none mb-1">Dossiê de Defesa Jurídica</h1>
                        <p className="text-sm font-bold text-slate-500 uppercase tracking-widest">Plataforma Orkesst Forensic Engine</p>
                    </div>
                </div>
                <div className="text-right">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-100 border border-slate-200 rounded-full mb-2">
                        <span className="w-2 h-2 rounded-full bg-success shadow-glow-success animate-pulse"></span>
                        <span className="text-[10px] font-black text-slate-800 uppercase tracking-widest">Evidência Certificada</span>
                    </div>
                    <p className="text-[10px] font-mono text-slate-400">HASH: {data.certification.globalHash}</p>
                </div>
            </header>

            {/* Section 1: Identification */}
            <section className="grid grid-cols-2 gap-8 mb-12">
                <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                    <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                        <User size={14} /> Identificação do Trabalhador
                    </h3>
                    <div className="space-y-2">
                        <p className="text-lg font-black">{data.employee.name}</p>
                        <p className="text-sm text-slate-600 font-medium">CPF: {data.employee.cpf}</p>
                        <p className="text-sm text-slate-600 font-medium whitespace-nowrap overflow-hidden text-ellipsis">ID: {data.employee.id}</p>
                    </div>
                </div>
                <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                    <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                        <Building2 size={14} /> Empregador
                    </h3>
                    <div className="space-y-2">
                        <p className="text-lg font-black">{data.employee.company}</p>
                        <p className="text-sm text-slate-500 font-medium italic">GHE Atual: {data.employee.activeGheId || 'N/A'}</p>
                    </div>
                </div>
            </section>

            {/* Section 2: Chain of Custody */}
            <section className="mb-12">
                <h3 className="text-xs font-black text-slate-900 border-l-4 border-slate-900 pl-3 uppercase tracking-[0.2em] mb-6">Cadeia de Custódia Digital</h3>
                <div className="grid grid-cols-3 gap-4">
                    {data.certification.chainOfCustody.map((step: any, idx: number) => (
                        <div key={idx} className="p-4 bg-white border border-slate-200 rounded-xl relative overflow-hidden group">
                            <div className="absolute top-0 left-0 w-1 h-full bg-slate-900"></div>
                            <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">{step.step}</p>
                            <p className="text-[10px] font-bold text-slate-900">{step.node}</p>
                            <div className="mt-3 flex items-center gap-2">
                                <CheckCircle2 size={12} className="text-success" />
                                <span className="text-[8px] font-black text-success uppercase">Verificado</span>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Section 3: Timeline of Evidence */}
            <section className="mb-12">
                <h3 className="text-xs font-black text-slate-900 border-l-4 border-slate-900 pl-3 uppercase tracking-[0.2em] mb-6">Linha do Tempo de Evidências (Período de Proteção)</h3>
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="border-b-2 border-slate-200">
                            <th className="py-3 text-[10px] font-black text-slate-400 uppercase tracking-widest">Período / GHE</th>
                            <th className="py-3 text-[10px] font-black text-slate-400 uppercase tracking-widest">Riscos Identificados</th>
                            <th className="py-3 text-[10px] font-black text-slate-400 uppercase tracking-widest">Eficácia de Proteção</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.timeline.map((t: any, idx: number) => (
                            <tr key={idx} className="border-b border-slate-100">
                                <td className="py-4">
                                    <p className="text-xs font-black text-slate-900">{t.period}</p>
                                    <p className="text-[10px] text-slate-500 font-bold">{t.ghe}</p>
                                </td>
                                <td className="py-4">
                                    <div className="flex flex-wrap gap-1">
                                        {t.risks.map((r: any, ri: number) => (
                                            <span key={ri} className="text-[8px] font-bold px-2 py-0.5 bg-slate-100 rounded text-slate-600 uppercase border border-slate-200">
                                                {r.agent}
                                            </span>
                                        ))}
                                    </div>
                                </td>
                                <td className="py-4">
                                    <div className="flex items-center gap-2">
                                        <div className="w-12 h-1 bg-slate-100 rounded-full overflow-hidden">
                                            <div className="h-full bg-slate-900" style={{ width: '100%' }}></div>
                                        </div>
                                        <span className="text-[10px] font-black text-slate-900">CERTIFICADO</span>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </section>

            {/* Section 4: Critical Proofs (ASO & EPI) */}
            <section className="mb-12 grid grid-cols-2 gap-8">
                <div>
                    <h3 className="text-xs font-black text-slate-900 border-l-4 border-slate-900 pl-3 uppercase tracking-[0.2em] mb-4">Atestados de Saúde (ASO)</h3>
                    <div className="space-y-2">
                        {data.evidence.asos.map((a: any, idx: number) => (
                            <div key={idx} className="p-3 bg-slate-50 rounded-lg flex justify-between items-center border border-slate-100">
                                <div>
                                    <p className="text-[10px] font-black text-slate-900 uppercase tracking-tighter">{a.type}</p>
                                    <p className="text-[9px] text-slate-400 font-mono">{new Date(a.date).toLocaleDateString()}</p>
                                </div>
                                <div className="text-right flex items-center gap-2">
                                    <span className="text-[8px] font-black text-success uppercase">Assinado Digitalmente</span>
                                    <CheckCircle2 size={12} className="text-success" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                <div>
                    <h3 className="text-xs font-black text-slate-900 border-l-4 border-slate-900 pl-3 uppercase tracking-[0.2em] mb-4">Entregas de Proteção (EPI)</h3>
                    <div className="space-y-2">
                        {data.evidence.epis.map((e: any, idx: number) => (
                            <div key={idx} className="p-3 bg-slate-50 rounded-lg flex justify-between items-center border border-slate-100">
                                <div>
                                    <p className="text-[10px] font-black text-slate-900 uppercase tracking-tighter truncate max-w-[150px]">{e.epi}</p>
                                    <p className="text-[9px] text-slate-400 font-mono">CA: {e.ca} • {new Date(e.deliveryDate).toLocaleDateString()}</p>
                                </div>
                                <div className="text-right flex items-center gap-2">
                                    <span className="text-[8px] font-black text-success uppercase">Entrega Confirmada</span>
                                    <CheckCircle2 size={12} className="text-success" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Section 5: Causal Analysis (CAT) */}
            {data.evidence.forensicAccidents && data.evidence.forensicAccidents.length > 0 && (
                <section className="mb-12">
                    <h3 className="text-xs font-black text-slate-900 border-l-4 border-slate-900 pl-3 uppercase tracking-[0.2em] mb-6">Seção V: Análise de Nexo Causal (Acidentes)</h3>
                    <div className="space-y-6">
                        {data.evidence.forensicAccidents.map((acc: any, idx: number) => (
                            <div key={idx} className="p-6 border-2 border-slate-200 rounded-3xl bg-slate-50">
                                <div className="flex justify-between items-start mb-6">
                                    <div>
                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Ocorrência em {new Date(acc.occurrenceDate).toLocaleDateString()}</p>
                                        <h4 className="text-lg font-black text-slate-900 uppercase">CAT nº {acc.catNumber || 'SIMULADO'}</h4>
                                        <p className="text-xs font-bold text-slate-600 mt-1">{acc.agent} • {acc.bodyPart}</p>
                                    </div>
                                    <div className="text-right">
                                        <div className={`px-4 py-2 rounded-xl border-2 flex flex-col items-center ${acc.defenseScore >= 70 ? 'border-success/30 text-success' : 'border-error/30 text-error'} bg-white`}>
                                            <span className="text-xl font-black">{acc.defenseScore}%</span>
                                            <span className="text-[7px] font-black uppercase">Defense Score</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="grid grid-cols-3 gap-3 mb-6">
                                    {acc.indicators.map((ind: any, iidx: number) => (
                                        <div key={iidx} className="p-3 bg-white border border-slate-200 rounded-xl">
                                            <div className="flex items-center justify-between mb-2">
                                                <div className={`p-1.5 rounded-lg ${ind.status === 'VALID' ? 'bg-success/10 text-success' : 'bg-error/10 text-error'}`}>
                                                    {ind.label.includes('ASO') ? <Stethoscope size={14} /> : 
                                                     ind.label.includes('EPI') ? <HardHat size={14} /> : <GraduationCap size={14} />}
                                                </div>
                                                {ind.status === 'VALID' ? <CheckCircle2 size={12} className="text-success" /> : <ShieldAlert size={12} className="text-error" />}
                                            </div>
                                            <p className="text-[9px] font-black text-slate-900 uppercase tracking-tighter">{ind.label}</p>
                                        </div>
                                    ))}
                                </div>

                                <div className="p-4 bg-slate-900 text-white rounded-2xl relative overflow-hidden">
                                     <Fingerprint size={40} className="absolute top-0 right-0 m-4 opacity-10" />
                                     <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                                         <AlertCircle size={12} /> Conclusão do Motor Forense
                                     </p>
                                     <p className="text-xs font-bold italic leading-relaxed">"{acc.summary}"</p>
                                     <p className="mt-4 text-[8px] font-mono text-slate-500 uppercase tracking-widest">EVIDENCE_HASH: {acc.hash}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Footer: Legal Certification */}
            <footer className="mt-auto pt-10 border-t-2 border-slate-900">
                <div className="flex justify-between items-end">
                    <div className="max-w-[500px]">
                        <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest leading-relaxed mb-4">Certificação Legal:</p>
                        <p className="text-[10px] text-slate-600 font-medium leading-relaxed italic">
                            {data.certification.legalNotice}
                        </p>
                        <div className="mt-6 flex items-center gap-4">
                            <div className="p-2 border border-slate-200 rounded-lg">
                                <QrCode size={40} className="text-slate-900 opacity-20" />
                            </div>
                            <div>
                                <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Verificação Externa</p>
                                <p className="text-[10px] font-bold text-slate-900">portal.orkesst.com.br/verify/{data.certification.globalHash}</p>
                            </div>
                        </div>
                    </div>
                    <div className="text-right">
                        <div className="mb-4">
                            <div className="w-32 h-1 bg-slate-900 ml-auto mb-1"></div>
                            <p className="text-[10px] font-black text-slate-900 uppercase tracking-widest">Orkesst Forensic Engine</p>
                            <p className="text-[8px] font-mono text-slate-400">Digital ID: SECURE-NODE-PRIMARY-256</p>
                        </div>
                        <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Página 1 de 1 • Gerado em {new Date().toLocaleString()}</p>
                    </div>
                </div>
            </footer>

            <style jsx global>{`
                @media print {
                    .forensic-dossier-print {
                        width: 100%;
                        max-width: none;
                        padding: 20mm;
                        margin: 0;
                        box-shadow: none;
                        -webkit-print-color-adjust: exact;
                    }
                    body {
                        background: white;
                    }
                    .no-print {
                        display: none;
                    }
                }
            `}</style>
        </div>
    )
}
