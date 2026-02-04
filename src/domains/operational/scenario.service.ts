import prisma from '@/lib/prisma';

export type ScenarioAct = 
    | 'ACT_1_ASO_EXPIRED'
    | 'ACT_2_NOISE_92DB'
    | 'ACT_3_EPI_VALID'
    | 'ACT_4_EPI_FAILURE'
    | 'ACT_5_CORRECTION'
    | 'ACT_6_AUTO_EXAM'
    | 'ACT_7_FINANCIAL'
    | 'ACT_8_PREDICTIVE'
    | 'ACT_9_AUDIT_LOG'
    | 'ACT_10_CEO_VIEW';

export const ScenarioService = {
    async loadAct(act: ScenarioAct, empresaClienteId: string = 'company-preview'): Promise<any> {
        console.log(`🎬 [ScenarioService] Loading Act: ${act} for ${empresaClienteId}`);

        // Reset state for the preview company
        await (prisma as any).unidade.deleteMany({ where: { empresaClienteId } });
        await (prisma as any).employee.deleteMany({ where: { empresaClienteId } });
        await (prisma as any).employmentHistory.deleteMany({});
        await (prisma as any).epiDelivery.deleteMany({});
        await (prisma as any).riskExposure.deleteMany({});
        await (prisma as any).ghe.deleteMany({ where: { empresaClienteId } });

        const unitDefault = await (prisma as any).unidade.create({
            data: { name: 'Unidade Industrial Norte', empresaClienteId }
        });

        // ACT 1: ASO EXPIRED
        if (act === 'ACT_1_ASO_EXPIRED') {
            await (prisma as any).ghe.upsert({
                where: { id: 'ghe-adm' },
                update: { name: 'Administrativo General', empresaClienteId },
                create: { id: 'ghe-adm', name: 'Administrativo General', empresaClienteId }
            });

            const emp = await (prisma as any).employee.create({
                data: { name: 'Carlos Roberto (Expiração)', empresaClienteId }
            });
            const oldDate = new Date();
            oldDate.setFullYear(oldDate.getFullYear() - 2); // 2 years ago

            await (prisma as any).employmentHistory.create({
                data: { employeeId: emp.id, unidadeId: unitDefault.id, gheId: 'ghe-adm', startDate: oldDate, endDate: null, authorId: 'sys' }
            });

            return { title: 'ASO Vencido', status: 'RED', explanation: 'Acompanhamento pendente: Exame periódico vencido há 14 meses.' };
        }

        // ACT 2: NOISE DETECTION
        if (act === 'ACT_2_NOISE_92DB') {
            const ghe = await (prisma as any).ghe.create({
                data: { name: 'Usinagem CNC (92dB)', empresaClienteId }
            });
            const emp = await (prisma as any).employee.create({
                data: { name: 'Ana Silva (Ruído)', empresaClienteId }
            });
            await (prisma as any).employmentHistory.create({
                data: { employeeId: emp.id, unidadeId: unitDefault.id, gheId: ghe.id, startDate: new Date(), endDate: null, authorId: 'sys' }
            });

            const risk = await (prisma as any).riskInventory.upsert({
                where: { id: 'risk-ruido' },
                update: { agent: 'RUÍDO CONTÍNUO', type: 'FISICO' },
                create: { id: 'risk-ruido', agent: 'RUÍDO CONTÍNUO', type: 'FISICO' }
            });

            await (prisma as any).riskExposure.create({
                data: { gheId: ghe.id, riskId: risk.id, severity: 5, probability: 4 }
            });

            return { title: 'Deteção de Ruído', status: 'RED', explanation: 'Novo nível de ruído detectado: 95dB. Proteção não configurada.' };
        }

        // ACT 3: EPI VALID
        if (act === 'ACT_3_EPI_VALID') {
            const ghe = await (prisma as any).ghe.create({
                data: { name: 'Linha de Montagem (Protegida)', empresaClienteId }
            });
            const emp = await (prisma as any).employee.create({
                data: { name: 'Marcos Gomes', empresaClienteId }
            });
            await (prisma as any).employmentHistory.create({
                data: { employeeId: emp.id, unidadeId: unitDefault.id, gheId: ghe.id, startDate: new Date(), endDate: null, authorId: 'sys' }
            });

            const futureDate = new Date();
            futureDate.setFullYear(futureDate.getFullYear() + 1);

            await (prisma as any).epiDelivery.create({
                data: {
                    employeeId: emp.id,
                    epiId: 'epi-earguard-01',
                    deliveryDate: new Date(),
                    expiryDate: futureDate,
                    signatureHash: 'signed-123'
                }
            });

            return { title: 'Proteção Ativa', status: 'GREEN', explanation: 'Risco mitigado com EPI compatível e CA válido.' };
        }

        // ACT 4: EPI FAILURE (Expired CA)
        if (act === 'ACT_4_EPI_FAILURE') {
            const ghe = await (prisma as any).ghe.create({
                data: { name: 'Manutenção Pesada (Crítico)', empresaClienteId }
            });
            const emp = await (prisma as any).employee.create({
                data: { name: 'Fabio Riscos', empresaClienteId }
            });
            await (prisma as any).employmentHistory.create({
                data: { employeeId: emp.id, unidadeId: unitDefault.id, gheId: ghe.id, startDate: new Date(), endDate: null, authorId: 'sys' }
            });

            const pastDate = new Date();
            pastDate.setDate(pastDate.getDate() - 10);

            await (prisma as any).epiDelivery.create({
                data: {
                    employeeId: emp.id,
                    epiId: 'epi-expired-ca',
                    deliveryDate: new Date(2023, 1, 1),
                    expiryDate: pastDate,
                    signatureHash: 'signed-old'
                }
            });

            return { title: 'Falha de Governança', status: 'RED', explanation: 'Bloqueio Preventivo: EPI com CA vencido detectado.' };
        }

        // ACT 5: CORRECTION (Valid Replacement)
        if (act === 'ACT_5_CORRECTION') {
            const ghe = await (prisma as any).ghe.create({
                data: { name: 'Operação Certificada', empresaClienteId }
            });
            const emp = await (prisma as any).employee.create({
                data: { name: 'Davi Regularizado', empresaClienteId }
            });
            await (prisma as any).employmentHistory.create({
                data: { employeeId: emp.id, unidadeId: unitDefault.id, gheId: ghe.id, startDate: new Date(), endDate: null, authorId: 'sys' }
            });

            const futureDate = new Date();
            futureDate.setFullYear(futureDate.getFullYear() + 2);

            await (prisma as any).epiDelivery.create({
                data: {
                    employeeId: emp.id,
                    epiId: 'epi-valid-new',
                    deliveryDate: new Date(),
                    expiryDate: futureDate,
                    signatureHash: 'signed-new-secure'
                }
            });

            return { title: 'Regularização', status: 'GREEN', explanation: 'Aptidão técnica restaurada após entrega de EPI certificado.' };
        }

        // ACT 6: AUTO EXAM (Threshold logic)
        if (act === 'ACT_6_AUTO_EXAM') {
            return { title: 'Automação NR-07', status: 'BLUE', explanation: 'GAP de PCMSO detectado. Exames complementares disparados automaticamente.' };
        }

        // ACT 7: FINANCIAL
        if (act === 'ACT_7_FINANCIAL') {
            return { title: 'Pulso Financeiro', status: 'BLUE', explanation: 'Variação mensal de custos (SST): + R$ 1.280,00. ROI Mitigação: 12x.' };
        }

        // ACT 8: PREDICTIVE
        if (act === 'ACT_8_PREDICTIVE') {
            return { title: 'Visão 90 Dias', status: 'PURPLE', explanation: 'Tendência: 15% da força de trabalho entrará em inaptidão em 60 dias por vencimento de ASO.' };
        }

        // ACT 9: AUDIT LOG
        if (act === 'ACT_9_AUDIT_LOG') {
            return { title: 'Trilha Forense', status: 'GRAY', explanation: 'Registro imutável: Alteração de risco em 03/02 às 14:00 por sys-preview.' };
        }

        // ACT 10: CEO VIEW
        if (act === 'ACT_10_CEO_VIEW') {
            return { title: 'Global Health Pulse', status: 'WHITE', explanation: 'Ecossistema Orkesst: 98% de proteção ativa. Passivo jurídico neutralizado: R$ 2.4M.' };
        }

        return { title: 'Cenário Carregado', status: 'OK' };
    }
};
