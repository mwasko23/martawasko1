'use client'
import { useState } from 'react'
import { usePathname } from 'next/navigation'

export default function EmailCapture() {
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [status, setStatus] = useState<
    'idle' | 'loading' | 'success' | 'error'
  >('idle')
  const [message, setMessage] = useState('')
  const pathname = usePathname()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')

    // Determine source based on current page
    let source = 'homepage'
    if (pathname.includes('blog')) source = 'blog'
    else if (pathname.includes('podcast')) source = 'podcast'
    else if (pathname.includes('contact')) source = 'contact'
    else if (pathname.includes('about')) source = 'about'
    else if (pathname.includes('tools')) source = 'tools'

    try {
      const response = await fetch('/api/email/subscribe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, name, source }),
      })

      const data = await response.json()

      if (response.ok) {
        setStatus('success')
        setMessage(
          '🎉 Welcome to the revolution! Check your email for next steps.'
        )
        setEmail('')
        setName('')

        // Dispatch custom event for successful email capture
        window.dispatchEvent(new Event('emailCaptured'))
      } else {
        setStatus('error')
        setMessage(data.error || 'Something went wrong. Please try again.')
      }
    } catch {
      setStatus('error')
      setMessage('Connection error. Please try again.')
    }
  }

  return (
    <div
      data-email-capture
      id="email-capture"
      style={{
        background: 'white',
        padding: '32px',
        borderRadius: '12px',
        maxWidth: '500px',
        margin: '0 auto',
        position: 'relative',
        transition: 'all 0.3s ease',
        boxShadow: '0 4px 16px rgba(0, 0, 0, 0.1)',
        border: '1px solid #E2E8F0',
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '4px',
          background: 'linear-gradient(135deg, #008080 0%, #1E3A5F 100%)',
          borderRadius: '12px 12px 0 0',
        }}
      ></div>
      <h3
        style={{
          fontSize: '1.5rem',
          fontWeight: '700',
          marginBottom: '8px',
          color: '#2D3748',
          fontFamily: "'Newsreader', Georgia, serif",
        }}
      >
        Stay Updated
      </h3>
      <p style={{ color: '#4A5568', marginBottom: '24px' }}>
        Get insights on AI, systems thinking, and practical wisdom delivered to your inbox.
      </p>

      {status === 'success' ? (
        <div
          style={{
            background: '#e0f7fa',
            border: '1px solid #008080',
            borderRadius: '8px',
            padding: '16px',
            textAlign: 'center',
            color: '#008080',
          }}
        >
          {message}
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}
        >
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your first name"
            required
            style={{
              flex: '0.4',
              minWidth: '120px',
              padding: '14px 20px',
              borderRadius: '8px',
              border: '1px solid #E2E8F0',
              fontSize: '1rem',
              color: '#2D3748',
              background: 'white',
              outline: 'none',
            }}
          />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your email"
            required
            style={{
              flex: '0.6',
              minWidth: '180px',
              padding: '14px 20px',
              borderRadius: '8px',
              border: '1px solid #E2E8F0',
              fontSize: '1rem',
              color: '#2D3748',
              background: 'white',
              outline: 'none',
            }}
          />
          <button
            type="submit"
            disabled={status === 'loading'}
            className="btn-primary"
            style={{
              padding: '14px 32px',
              cursor: status === 'loading' ? 'not-allowed' : 'pointer',
              opacity: status === 'loading' ? 0.7 : 1,
            }}
          >
            {status === 'loading' ? 'Sending...' : 'Subscribe →'}
          </button>
        </form>
      )}

      {status === 'error' && (
        <p style={{ color: '#C4841D', fontSize: '0.875rem', marginTop: '12px' }}>
          {message}
        </p>
      )}

      <p
        style={{
          fontSize: '0.75rem',
          marginTop: '16px',
          color: '#718096',
          textAlign: 'center',
        }}
      >
        We won&apos;t send you spam. Unsubscribe at any time.
      </p>
    </div>
  )
}
