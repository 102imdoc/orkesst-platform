'use client'
import { useEffect } from 'react'

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
    useEffect(() => { console.error(error) }, [error])

    return (
        <div style={{ height: '80vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '20px', padding: '40px', textAlign: 'center' }}>
            <h2 style={{ fontSize: '2rem', fontWeight: 900 }}>Falha na Integração de Dados</h2>
            <p style={{ color: 'var(--text-dim)', maxWidth: '500px' }}>Não foi possível consolidar o prontuário 360º devido a uma inconsistência na camada de serviços.</p>
            <button onClick={() => reset()} style={{ padding: '12px 24px', borderRadius: '12px', background: 'var(--primary)', color: 'white', border: 'none', fontWeight: 700, cursor: 'pointer' }}>
                Tentar Novamente
            </button>
        </div>
    )
}
