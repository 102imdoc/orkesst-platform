'use client'

import { useState } from 'react'
import { X, Fingerprint, Settings2, ShieldAlert, Save } from 'lucide-react'

interface NodeFormProps {
    type: 'UNIT' | 'SECTOR' | 'WORKSTATION' | 'ROLE'
    parentId?: string
    companyId: string
    onClose: () => void
    onSuccess: () => void
}

type TabType = 'identity' | 'details' | 'audit'

export function NodeForm({ type, parentId, companyId, onClose, onSuccess }: NodeFormProps) {
    const [activeTab, setActiveTab] = useState<TabType>('identity')
    const [loading, setLoading] = useState(false)
    const [formData, setFormData] = useState({
        name: '',
        externalId: '',
        description: '',
        address: '',
        cnpj: '',
        cbo: '',
        floorType: '',
        lighting: '',
        ventilation: '',
        reason: '',
    })

    const getTitle = () => {
        if (type === 'UNIT') return 'Nova Unidade'
        if (type === 'SECTOR') return 'Novo Setor'
        if (type === 'WORKSTATION') return 'Novo Posto de Trabalho'
        return 'Novo Cargo / Função'
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!formData.reason && activeTab !== 'audit') {
            setActiveTab('audit')
            return
        }

        setLoading(true)
        try {
            const payload = {
                type,
                empresaClienteId: companyId,
                unidadeId: type === 'SECTOR' ? parentId : undefined,
                setorId: type === 'WORKSTATION' ? parentId : undefined,
                postoTrabalhoId: type === 'ROLE' ? parentId : undefined,
                name: formData.name,
                cnpj: formData.cnpj,
                address: formData.address,
                description: formData.description,
                floorType: formData.floorType,
                lighting: formData.lighting,
                ventilation: formData.ventilation,
                cbo: formData.cbo,
                externalId: formData.externalId,
                authorId: 'user_dev_01', // Mock author
                reason: formData.reason
            }

            const res = await fetch('/api/operational/structure', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            })

            if (res.ok) {
                onSuccess()
                onClose()
            } else {
                alert('Erro ao salvar no da estrutura')
            }
        } catch (error) {
            console.error(error)
            alert('Falha na comunicacao')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="modal-overlay">
            <div className="modal-content glass">
                <header className="modal-header">
                    <div>
                        <h3>{getTitle()}</h3>
                        <p className="text-muted">Gestao controlada da Arvore de Risco.</p>
                    </div>
                    <button className="close-btn" onClick={onClose}><X size={20} /></button>
                </header>

                <nav className="tab-nav">
                    <button
                        className={`tab-btn ${activeTab === 'identity' ? 'active' : ''}`}
                        onClick={() => setActiveTab('identity')}
                    >
                        <Fingerprint size={16} /> Identidade
                    </button>
                    <button
                        className={`tab-btn ${activeTab === 'details' ? 'active' : ''}`}
                        onClick={() => setActiveTab('details')}
                    >
                        <Settings2 size={16} /> Detalhes
                    </button>
                    <button
                        className={`tab-btn ${activeTab === 'audit' ? 'active' : ''}`}
                        onClick={() => setActiveTab('audit')}
                    >
                        <ShieldAlert size={16} /> Auditoria
                    </button>
                </nav>

                <form onSubmit={handleSubmit} className="node-form">
                    <div className="tab-content">
                        {activeTab === 'identity' && (
                            <div className="form-grid animate-fade-in">
                                <div className="form-group full">
                                    <label>Nome do {type === 'UNIT' ? 'Estabelecimento' : type === 'SECTOR' ? 'Setor' : type === 'WORKSTATION' ? 'Posto' : 'Cargo'}</label>
                                    <input
                                        type="text"
                                        placeholder="Nome amigavel..."
                                        value={formData.name}
                                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                                        required
                                    />
                                </div>
                                {type === 'UNIT' && (
                                    <div className="form-group">
                                        <label>CNPJ / CAEPF</label>
                                        <input
                                            type="text"
                                            placeholder="00.000.000/0000-00"
                                            value={formData.cnpj}
                                            onChange={e => setFormData({ ...formData, cnpj: e.target.value })}
                                        />
                                    </div>
                                )}
                                {type === 'WORKSTATION' && (
                                    <div className="form-group">
                                        <label>Tipo de Ambiente</label>
                                        <select
                                            value={formData.floorType}
                                            onChange={e => setFormData({ ...formData, floorType: e.target.value })}
                                        >
                                            <option value="">Selecione...</option>
                                            <option value="FECHADO">Fechado / Climatizado</option>
                                            <option value="ABERTO">Aberto / Externo</option>
                                            <option value="INDUSTRIAL">Industrial / Fabril</option>
                                        </select>
                                    </div>
                                )}
                                {type === 'ROLE' && (
                                    <div className="form-group">
                                        <label>CBO (Ocupação)</label>
                                        <input
                                            type="text"
                                            placeholder="Ex: 5143-20"
                                            value={formData.cbo}
                                            onChange={e => setFormData({ ...formData, cbo: e.target.value })}
                                        />
                                    </div>
                                )}
                                <div className="form-group">
                                    <label>ID Externo / Legado</label>
                                    <input
                                        type="text"
                                        placeholder="Ref. sistema anterior"
                                        value={formData.externalId}
                                        onChange={e => setFormData({ ...formData, externalId: e.target.value })}
                                    />
                                </div>
                            </div>
                        )}

                        {activeTab === 'details' && (
                            <div className="form-grid animate-fade-in">
                                {type === 'UNIT' ? (
                                    <div className="form-group full">
                                        <label>Endereco Completo</label>
                                        <textarea
                                            rows={3}
                                            value={formData.address}
                                            onChange={e => setFormData({ ...formData, address: e.target.value })}
                                        />
                                    </div>
                                ) : type === 'WORKSTATION' ? (
                                    <>
                                        <div className="form-group">
                                            <label>Iluminação (NR-17)</label>
                                            <input
                                                type="text"
                                                placeholder="Ex: Led 500 lux"
                                                value={formData.lighting}
                                                onChange={e => setFormData({ ...formData, lighting: e.target.value })}
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label>Ventilação</label>
                                            <input
                                                type="text"
                                                placeholder="Ex: Central / Forçada"
                                                value={formData.ventilation}
                                                onChange={e => setFormData({ ...formData, ventilation: e.target.value })}
                                            />
                                        </div>
                                        <div className="form-group full">
                                            <label>Atividades Detalhadas</label>
                                            <textarea
                                                rows={3}
                                                placeholder="O que é feito neste posto especificamente..."
                                                value={formData.description}
                                                onChange={e => setFormData({ ...formData, description: e.target.value })}
                                            />
                                        </div>
                                    </>
                                ) : (
                                    <div className="form-group full">
                                        <label>Descricao das Atividades / Riscos</label>
                                        <textarea
                                            rows={4}
                                            placeholder="Descreva o ambiente ou a funcao..."
                                            value={formData.description}
                                            onChange={e => setFormData({ ...formData, description: e.target.value })}
                                        />
                                    </div>
                                )}
                            </div>
                        )}

                        {activeTab === 'audit' && (
                            <div className="form-grid animate-fade-in">
                                <div className="form-group full audit-reason">
                                    <label>Motivo da Alteracao / Criacao (Obrigatorio)</label>
                                    <textarea
                                        rows={4}
                                        placeholder="Justificativa tecnica para fins de eSocial e PGR..."
                                        value={formData.reason}
                                        onChange={e => setFormData({ ...formData, reason: e.target.value })}
                                        required
                                    />
                                    <p className="text-xs text-primary mt-2">Este log sera anexado a auditoria forense do sistema.</p>
                                </div>
                            </div>
                        )}
                    </div>

                    <footer className="form-footer">
                        <button type="button" className="btn-secondary" onClick={onClose}>Cancelar</button>
                        <button type="submit" className="btn-primary" disabled={loading}>
                            <Save size={18} />
                            {loading ? 'Processando...' : 'Salvar na Arvore'}
                        </button>
                    </footer>
                </form>
            </div>

            <style jsx>{`
        .modal-overlay {
          position: fixed; top: 0; left: 0; right: 0; bottom: 0;
          background: rgba(0,0,0,0.85); backdrop-filter: blur(12px);
          display: flex; align-items: center; justify-content: center; z-index: 100;
        }

        .modal-content { width: 550px; padding: 40px; animation: slideUp 0.3s ease-out; }

        .modal-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 24px; }

        .tab-nav { display: flex; gap: 4px; background: rgba(255, 255, 255, 0.03); padding: 4px; border-radius: 12px; margin-bottom: 32px; }

        .tab-btn {
          flex: 1; display: flex; align-items: center; justify-content: center; gap: 8px;
          padding: 10px; border-radius: 10px; border: none; background: transparent;
          color: var(--text-muted); font-size: 0.85rem; font-weight: 600; cursor: pointer; transition: all 0.2s;
        }

        .tab-btn.active { background: var(--bg-hover); color: var(--primary); }

        .tab-content { min-height: 250px; }

        .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
        .form-group { display: flex; flex-direction: column; gap: 8px; }
        .form-group.full { grid-column: span 2; }

        label { font-size: 0.85rem; font-weight: 600; color: var(--text-muted); }
        input, select, textarea {
          background: rgba(255, 255, 255, 0.05); border: 1px solid var(--border-glass);
          border-radius: 10px; padding: 12px; color: var(--text-main); outline: none; font-size: 0.9rem;
        }

        .audit-reason { background: var(--primary-glow); padding: 20px; border-radius: 12px; border: 1px solid var(--border-focus); }

        .form-footer { margin-top: 24px; padding-top: 24px; border-top: 1px solid var(--border-glass); display: flex; justify-content: flex-end; gap: 12px; }

        @keyframes slideUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade-in { animation: fadeIn 0.3s ease-out; }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
      `}</style>
        </div>
    )
}
