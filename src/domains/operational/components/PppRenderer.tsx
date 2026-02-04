'use client';

import React from 'react';

/**
 * PPP Interactive View - Forensic Style
 */
export function PppRenderer({ data }: { data: any }) {
    return (
        <div className="bg-[#050505] text-[#e5e5e5] p-12 rounded-[32px] border border-white/5 font-mono text-[10px] leading-relaxed shadow-2xl max-w-4xl mx-auto">
            <div className="flex justify-between items-start mb-12 border-b border-white/10 pb-8">
                <div>
                    <h1 className="text-2xl font-black tracking-tighter text-white underline mb-1">PPP - PERFIL PROFISSIOGRÁFICO PREVIDENCIÁRIO</h1>
                    <p className="text-white/40">INSTRUMENTO DE HISTÓRICO LABORAL (IN INSS 128/2022)</p>
                </div>
                <div className="text-right">
                    <p className="font-bold text-emerald-500">ORIGEM: ORKESST FORENSIC ENGINE</p>
                    <p className="text-white/20 uppercase tracking-widest">{data.assinatura_digital.hash}</p>
                </div>
            </div>

            {/* SEÇÃO I */}
            <section className="mb-12">
                <h2 className="bg-white/5 p-2 font-black text-white mb-4 border-l-4 border-emerald-500">I. SEÇÃO ADMINISTRATIVA</h2>
                <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-white/[0.02] border border-white/5 rounded-xl">
                        <label className="text-white/20 block mb-1 uppercase">Empresa</label>
                        <p>{data.cabecalho.empresa}</p>
                    </div>
                    <div className="p-4 bg-white/[0.02] border border-white/5 rounded-xl">
                        <label className="text-white/20 block mb-1 uppercase">Trabalhador</label>
                        <p>{data.cabecalho.trabalhador.nome} | CPF: {data.cabecalho.trabalhador.cpf}</p>
                    </div>
                </div>
            </section>

            {/* SEÇÃO II */}
            <section className="mb-12">
                <h2 className="bg-white/5 p-2 font-black text-white mb-4 border-l-4 border-emerald-500">II. REGISTROS AMBIENTAIS</h2>
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="border-b border-white/10 text-white/40">
                            <th className="py-2">PERÍODO</th>
                            <th className="py-2">FATOR DE RISCO</th>
                            <th className="py-2">EPC/EPI EFICAZ</th>
                            <th className="py-2">CA</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.secao_2_registros_ambientais.exposicao_fatores_risco.map((r: any, i: number) => (
                            <tr key={i} className="border-b border-white/5 hover:bg-white/[0.02]">
                                <td className="py-4">{r.periodo}</td>
                                <td className="py-4 font-bold text-white">{r.fator} ({r.tipo})</td>
                                <td className="py-4">EPC: {r.epc_eficaz} / EPI: {r.epi_eficaz}</td>
                                <td className="py-4 text-emerald-400">{r.ca_epi}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </section>

            {/* ASSINATURA */}
            <footer className="mt-20 pt-8 border-t border-dashed border-white/20 flex justify-between items-end">
                <div>
                    <p className="text-white/40 mb-1">AUTENTICIDADE GARANTIDA POR</p>
                    <p className="font-bold">ORKESST CAUSALITY LEDGER</p>
                </div>
                <div className="text-right border-t border-white/40 pt-2 min-w-[200px]">
                    <p className="text-[8px]">{data.assinatura_digital.responsavel_tecnico}</p>
                    <p className="text-white/20 uppercase tracking-tighter">Assinatura Digital Forense</p>
                </div>
            </footer>
        </div>
    );
}
