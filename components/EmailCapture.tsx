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
        background:
          'linear-gradient(135deg, #fb923c 0%, #f97316 25%, #ec4899 75%, #a855f7 100%)',
        padding: '32px',
        borderRadius: '12px',
        maxWidth: '500px',
        margin: '0 auto',
        position: 'relative',
        transition: 'all 0.3s ease',
        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)',
      }}
    >
      <h3
        style={{
          fontSize: '1.5rem',
          fontWeight: '700',
          marginBottom: '8px',
          color: 'white',
        }}
      >
        Start Your Journey
      </h3>
      <p style={{ color: 'rgba(255,255,255,0.95)', marginBottom: '24px' }}>
        Get free automation templates + strategies to transform how you work
      </p>

      {status === 'success' ? (
        <div
          style={{
            background: 'rgba(255, 255, 255, 0.1)',
            border: '1px solid rgba(255, 255, 255, 0.3)',
            borderRadius: '8px',
            padding: '16px',
            textAlign: 'center',
            color: 'white',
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
              border: 'none',
              fontSize: '1rem',
              color: '#0f172a',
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
              border: 'none',
              fontSize: '1rem',
              color: '#0f172a',
              background: 'white',
              outline: 'none',
            }}
          />
          <button
            type="submit"
            disabled={status === 'loading'}
            style={{
              background: '#0f172a',
              color: 'white',
              padding: '14px 32px',
              borderRadius: '8px',
              border: 'none',
              fontWeight: '600',
              cursor: status === 'loading' ? 'not-allowed' : 'pointer',
              fontSize: '1rem',
              transition: 'all 0.2s ease',
              opacity: status === 'loading' ? 0.7 : 1,
            }}
          >
            {status === 'loading' ? 'Sending...' : 'Start Your Journey →'}
          </button>
        </form>
      )}

      {status === 'error' && (
        <p style={{ color: 'white', fontSize: '0.875rem', marginTop: '12px' }}>
          {message}
        </p>
      )}

      <p
        style={{
          fontSize: '0.75rem',
          marginTop: '16px',
          color: 'rgba(255,255,255,0.7)',
          textAlign: 'center',
        }}
      >
        We won&apos;t send you spam. Unsubscribe at any time.
      </p>
    </div>
  )
}
