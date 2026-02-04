export default function Loading() {
    return (
        <div className="spinner-container">
            <div className="spinner"></div>
            <p style={{ fontWeight: 800, color: 'var(--text-dim)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Consolidando Cadeia de Causalidade...</p>
        </div>
    )
}
