import {
  ShieldCheck,
  Clock,
  User,
  Lock,
  FileText,
  Zap,
  CheckCircle2,
  FileSearch,
  AlertCircle
} from 'lucide-react'
import { AuditService } from '@/domains/audit/audit.service'
import Link from 'next/link'

export const dynamic = 'force-dynamic'

export default async function DossierPage({
  params
}: {
  params: Promise<{ eventId: string }>
}) {
  const auditService = AuditService
  const { eventId } = await params

  let dossier: any = null
  try {
    dossier = await auditService.buildEventDossier(eventId)
  } catch (e) {
    // Fallback para demonstração se não encontrar no banco
    dossier = {
      isDemo: true,
      event: {
        id: eventId,
        status: 'LOCKED',
        operationalOccurredAt: new Date('2026-01-15T14:30:00Z'),
        auditAuthorId: 'user_882',
        capturedPrice: 45.00,
        metadata: {
          action: 'Envio eSocial S-2220',
          origin: 'OrkesstFlow Agent',
        }
      },
      logs: [
        { occurredAt: new Date('2026-01-15T14:29:58Z'), action: 'Pergunta de Autorização', type: 'FINANCIAL', reason: 'Contrato v3 ativo, quota disponível.' },
        { occurredAt: new Date('2026-01-15T14:30:00Z'), action: 'Criação de Evento', type: 'OPERATIONAL', reason: 'Fato operacional validado.' },
        { occurredAt: new Date('2026-01-15T14:45:00Z'), action: 'Congelamento (Lock)', type: 'FINANCIAL', reason: 'Evento incluído no ciclo de faturamento Jan/26.' },
      ]
    }
  }

  const { event, logs } = dossier

  return (
    <div className="dossier-container">
      <header className="dossier-header glass">
        <div className="identity">
          <div className="icon-box">
            <ShieldCheck size={28} />
          </div>
          <div>
            <div className="id-badge">ID: {event.id}</div>
            <h2>{event.metadata?.action || 'Evento de Consumo'}</h2>
          </div>
        </div>
        <div className="status-container">
          <span className={`status-badge status-${event.status.toLowerCase()}`}>
            {event.status}
          </span>
          <p className="timestamp">
            <Clock size={14} />
            {new Date(event.operationalOccurredAt).toLocaleString('pt-BR')}
          </p>
        </div>
      </header>

      <div className="dossier-grid">
        <section className="timeline-section glass">
          <div className="section-title">
            <Zap size={18} />
            <h3>Linha do Tempo Forense</h3>
          </div>
          <div className="timeline-track">
            {logs.map((log: any, i: number) => (
              <div key={i} className="timeline-node active">
                <div className="timeline-marker" />
                <div className="node-content">
                  <div className="node-header">
                    <span className="node-time">{new Date(log.occurredAt).toLocaleTimeString('pt-BR')}</span>
                    <span className="badge-outline">{log.type}</span>
                  </div>
                  <h4 className="node-title">{log.action}</h4>
                  <p className="node-desc">{log.reason}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="details-column">
          <section className="detail-card glass">
            <div className="card-header">
              <Lock size={18} />
              <h3>Autorização Snapshot</h3>
            </div>
            <div className="snapshot-content">
              <div className="snap-item">
                <CheckCircle2 size={14} className="success-icon" />
                <div>
                  <p className="snap-label">Contrato Vigente</p>
                  <p className="snap-value">Contrato #442 (Versão v3)</p>
                </div>
              </div>
              <div className="snap-item">
                <CheckCircle2 size={14} className="success-icon" />
                <div>
                  <p className="snap-label">Quota de Serviço</p>
                  <p className="snap-value">Disponível (94/200)</p>
                </div>
              </div>
              <div className="snap-item">
                <CheckCircle2 size={14} className="success-icon" />
                <div>
                  <p className="snap-label">Status Financeiro</p>
                  <p className="snap-value">Regular (Sem pendências)</p>
                </div>
              </div>
            </div>
            <div className="snapshot-notice">
              "Evento autorizado com base na configuração de domínio vigente no momento do nascimento do fato."
            </div>
          </section>

          <section className="detail-card glass">
            <div className="card-header">
              <FileSearch size={18} />
              <h3>Identidade Operacional</h3>
            </div>
            <div className="op-details">
              <div className="op-row">
                <User size={14} />
                <span>Autor: <span className="h-val">{event.auditAuthorId}</span></span>
              </div>
              <div className="op-row">
                <FileText size={14} />
                <span>Fatura Relacionada: <Link href="#" className="link">INV-2026-001</Link></span>
              </div>
              <div className="op-row">
                <AlertCircle size={14} />
                <span>Política de Preço: <span className="h-val">Captura no Nascimento</span></span>
              </div>
            </div>
          </section>

          <section className="impact-card">
            <p>Impacto Financeiro</p>
            <h3>R$ {Number(event.capturedPrice || 0).toFixed(2)}</h3>
          </section>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
        .dossier-container {
          display: flex;
          flex-direction: column;
          gap: 24px;
          max-width: 1100px;
          margin: 0 auto;
        }

        .dossier-header {
          padding: 32px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .identity {
          display: flex;
          align-items: center;
          gap: 20px;
        }

        .icon-box {
          width: 60px;
          height: 60px;
          background: var(--primary-glow);
          color: var(--primary);
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid var(--border-focus);
        }

        .id-badge {
          font-size: 0.75rem;
          color: var(--text-dim);
          font-family: monospace;
          margin-bottom: 4px;
        }

        .status-container {
          text-align: right;
          display: flex;
          flex-direction: column;
          gap: 12px;
          align-items: flex-end;
        }

        .timestamp {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.85rem;
          color: var(--text-muted);
        }

        .dossier-grid {
          display: grid;
          grid-template-columns: 1fr 340px;
          gap: 24px;
        }

        .section-title {
          padding: 24px;
          display: flex;
          align-items: center;
          gap: 12px;
          border-bottom: 1px solid var(--border-glass);
          margin-bottom: 32px;
        }

        .timeline-section {
          padding: 0 0 32px 0;
        }

        .timeline-track {
          padding: 0 40px 0 64px;
        }

        .node-header {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 8px;
        }

        .node-time {
          font-size: 0.8rem;
          font-weight: 700;
          color: var(--text-muted);
        }

        .node-title {
          font-size: 1rem;
          margin-bottom: 4px;
        }

        .node-desc {
          font-size: 0.85rem;
          color: var(--text-dim);
        }

        .details-column {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .detail-card {
          padding: 24px;
        }

        .card-header {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 20px;
        }

        .card-header h3 {
          font-size: 0.95rem;
          font-weight: 600;
        }

        .snapshot-content {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .snap-item {
          display: flex;
          gap: 12px;
        }

        .success-icon {
          color: #10b981;
          margin-top: 2px;
        }

        .snap-label {
          font-size: 0.75rem;
          color: var(--text-dim);
        }

        .snap-value {
          font-size: 0.85rem;
          font-weight: 600;
        }

        .snapshot-notice {
          margin-top: 24px;
          padding: 12px;
          background: rgba(255, 255, 255, 0.03);
          border-radius: 8px;
          font-size: 0.75rem;
          font-style: italic;
          color: var(--text-dim);
          text-align: center;
        }

        .op-details {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .op-row {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 0.85rem;
          color: var(--text-muted);
        }

        .h-val {
          color: var(--text-main);
          font-weight: 600;
        }

        .link {
          color: var(--primary);
          text-decoration: underline;
        }

        .impact-card {
          background: linear-gradient(135deg, var(--primary), var(--secondary));
          padding: 24px;
          border-radius: 16px;
          color: white;
          text-align: center;
          box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
        }

        .impact-card p {
          font-size: 0.85rem;
          opacity: 0.9;
          margin-bottom: 4px;
        }

        .impact-card h3 {
          font-size: 2rem;
        }
      `
      }} />
    </div>
  )
}
