import Link from 'next/link'

export default function UnsubscribePage() {
  return (
    <main style={{
      minHeight: '100vh',
      backgroundColor: '#0f172a',
      color: '#e2e8f0',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
    }}>
      <div style={{
        maxWidth: '500px',
        width: '100%',
        backgroundColor: '#1e293b',
        borderRadius: '12px',
        padding: '48px',
        textAlign: 'center',
      }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '16px' }}>
          Unsubscribe
        </h1>
        <p style={{ marginBottom: '32px' }}>
          To unsubscribe from our mailing list, please contact us at hello@hitit.ai
        </p>
        <Link 
          href="/" 
          style={{
            display: 'inline-block',
            padding: '14px 32px',
            background: '#3b82f6',
            color: 'white',
            borderRadius: '8px',
            textDecoration: 'none',
          }}
        >
          Return to Homepage
        </Link>
      </div>
    </main>
  )
}
