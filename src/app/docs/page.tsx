'use client';

import React from 'react';
import { DocsLayout, DocSection } from './components/DocsUI';
import { motion } from 'framer-motion';

export default function PublicDocsPage() {
    return (
        <DocsLayout>
            <motion.header
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-32"
            >
                <div className="flex items-center gap-2 mb-4">
                    <span className="w-12 h-0.5 bg-emerald-500" />
                    <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-400">Documentação Global v1.0</span>
                </div>
                <h1 className="text-6xl font-black tracking-tighter text-white mb-6">Orkesst All in One</h1>
                <div className="space-y-8 text-white/60 text-lg leading-relaxed max-w-4xl">
                    <p>
                        O **Orkesst All in One** é um ecossistema digital desenhado para unificar a gestão de riscos ocupacionais, medicina do trabalho e faturamento. Diferente de sistemas tradicionais de registro, o Orkesst opera como um <strong>motor de decisão técnica</strong>, garantindo que cada elo da conformidade SST esteja conectado em tempo real.
                    </p>
                    <p>
                        A base estratégica do sistema é o princípio da **Cadeia de Causalidade**. No Orkesst, nenhuma informação existe de forma isolada.
                    </p>
                </div>
            </motion.header>

            <DocSection id="visao-geral" title="Visão Geral">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
                    {[
                        'Eliminação de falhas manuais',
                        'Rastreabilidade total de eventos (Audit Trail)',
                        'Integração nativa com eSocial',
                        'Inteligência Preditiva (Orkesst Copilot)'
                    ].map((item, i) => (
                        <div key={i} className="p-4 bg-white/5 border border-white/10 rounded-xl text-sm font-medium">
                            {item}
                        </div>
                    ))}
                </div>
            </DocSection>

            <DocSection id="normativos" title="Conformidade & NRs">
                <p>
                    O Orkesst foi desenhado desde o código para atender às normas regulamentadoras e à mensageria do eSocial. 
                    A gestão de Equipamentos de Proteção Individual (EPIs) vai além da entrega. O Orkesst valida automaticamente:
                </p>
                <div className="bg-[#0a0a0a] border border-white/10 rounded-2xl p-8 my-8 text-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-emerald-500/5 blur-3xl" />
                    <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
                        {['Risco', 'GHE', 'PGR', 'ASO'].map((step, i) => (
                             <React.Fragment key={step}>
                                <div className="space-y-2">
                                    <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center font-black text-emerald-400 text-sm">{i+1}</div>
                                    <span className="text-[10px] font-bold uppercase tracking-widest text-white/40">{step}</span>
                                </div>
                                {i < 3 && <div className="text-white/10 text-xl font-light">⇢</div>}
                             </React.Fragment>
                        ))}
                    </div>
                </div>
                <p>
                    Se um técnico altera o nível de ruído em uma unidade, o sistema recalcula instantaneamente se os EPIs em uso são eficazes. Caso não sejam, o **Copilot** alerta o gestor e a aptidão do colaborador é sinalizada como "Pendente" até a regularização.
                </p>
            </DocSection>

            <DocSection id="epi-governanca" title="EPIs e Governança">
                <p>
                    A gestão de Equipamentos de Proteção Individual (EPIs) vai além da entrega. O Orkesst valida automaticamente:
                </p>
                <ul className="list-disc list-inside space-y-3 mt-4 text-white/50 pl-4">
                    <li><strong className="text-white/80">Validade do CA</strong>: Monitoramento constante da certidão de aprovação.</li>
                    <li><strong className="text-white/80">Compatibilidade</strong>: O EPI entregue deve mitigar o risco técnico associado ao GHE.</li>
                    <li><strong className="text-white/80">Prova Digital</strong>: Aceite digital do colaborador com rastro de auditoria.</li>
                </ul>
            </DocSection>

            <DocSection id="copilot" title="Copilot Inteligente">
                <p>
                    O Copilot é o assistente proativo da plataforma. Ele utiliza o contexto técnico do eSocial e das NRs para auxiliar na tomada de decisão.
                </p>
                <div className="bg-emerald-500/10 border border-emerald-500/20 p-6 rounded-2xl border-l-4 border-l-emerald-500 mt-6">
                    <p className="text-sm font-medium text-emerald-100/80 italic leading-relaxed">
                        "Detectamos que 14 colaboradores da Unidade Norte estão utilizando um lote de EPI que vence em 5 dias. Sugerimos agendar a reposição imediata para evitar bloqueio de aptidão técnica."
                    </p>
                </div>
            </DocSection>

            <DocSection id="compliance" title="Base Legal e eSocial">
                <p>
                    O Orkesst foi desenhado desde o código para atender às normas regulamentadoras e à mensageria do eSocial.
                </p>
                <div className="grid grid-cols-3 gap-4 mt-8">
                     {['S-2210 (CAT)', 'S-2220 (Monitoramento)', 'S-2240 (Condições)'].map(s => (
                         <div key={s} className="p-4 bg-white/5 border border-white/10 rounded-xl text-center">
                             <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest block mb-2">Evento</span>
                             <span className="text-xs font-black text-emerald-400">{s}</span>
                         </div>
                     ))}
                </div>
                <p className="mt-8 text-white/40 text-sm">
                    A plataforma garante que o dado documentado no PGR seja o mesmo dado enviado ao Governo, eliminando divergências jurídicas.
                </p>
            </DocSection>

            <footer className="pt-20 pb-40 border-t border-white/5 text-center">
                 <h4 className="text-white font-bold mb-4">Dúvidas Estratégicas?</h4>
                 <p className="text-white/30 text-xs mb-8">Nossa equipe técnica e jurídica está à disposição para apresentações em diretoria.</p>
                 <button className="px-8 py-4 bg-white text-black font-black text-xs uppercase tracking-widest rounded-xl hover:bg-emerald-400 transition-all">Falar com Especialista</button>
            </footer>
        </DocsLayout>
    );
}
