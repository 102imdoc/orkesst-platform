

export default function ColaboradorLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="colaborador-root" style={{ background: '#0a0a0a', minHeight: '100vh' }}>
      {children}
    </div>
  )
}
