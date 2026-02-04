'use client';

import React, { useState, useEffect } from 'react';
import { PppRenderer } from '@/domains/operational/components/PppRenderer';

export default function PppPreviewPage() {
    const [mockData, setMockData] = useState<any>(null);

    useEffect(() => {
        // Simulating data from PppService.generatePppData
        setMockData({
            cabecalho: {
                empresa: "Orkesst Indústria & Tecnologia S.A.",
                trabalhador: {
                    nome: "Carlos Prevenção",
                    cpf: "123.456.789-00",
                    id: "employee-demo-001"
                }
            },
            secao_2_registros_ambientais: {
                exposicao_fatores_risco: [
                    {
                        periodo: "01/01/2024 - ATUAL",
                        tipo: "FÍSICO",
                        fator: "RUÍDO CONTÍNUO (92dB)",
                        epc_eficaz: "SIM",
                        epi_eficaz: "SIM",
                        ca_epi: "12345, 67890"
                    },
                    {
                        periodo: "01/01/2024 - ATUAL",
                        tipo: "ERGONÔMICO",
                        fator: "POSTURA INADEQUADA",
                        epc_eficaz: "N/A",
                        epi_eficaz: "N/A",
                        ca_epi: "-"
                    }
                ]
            },
            assinatura_digital: {
                hash: "ORKESST-PPP-V1-9f2e3a1d4c8b0a7e",
                responsavel_tecnico: "Dr. Roberto Silva (CRM/SP 123456)"
            }
        });
    }, []);

    if (!mockData) return <div className="p-20 text-white/20">Carregando Dossiê...</div>;

    return (
        <div className="min-h-screen bg-black py-20 px-8">
            <div className="max-w-4xl mx-auto mb-8 flex justify-between items-center">
                <div>
                    <h2 className="text-emerald-500 font-black tracking-widest text-xs uppercase">Documentação Forense</h2>
                    <h1 className="text-white text-3xl font-black italic tracking-tighter uppercase">Visualização de PPP V1</h1>
                </div>
                <div className="pill pill-success">Válido para Auditoria</div>
            </div>
            
            <PppRenderer data={mockData} />

            <div className="mt-12 text-center text-white/10 text-[8px] uppercase tracking-[0.5em]">
                Ambiente de Piloto Controlado // Não imprimir para fins legais oficiais
            </div>
        </div>
    );
}
