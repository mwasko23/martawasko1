'use client'

import { Suspense } from 'react'
import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'

function UnsubscribeContent() {
  const searchParams = useSearchParams()
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<
    'idle' | 'loading' | 'success' | 'error'
  >('idle')
  const [message, setMessage] = useState('')

  useEffect(() => {
    // Pre-fill email if provided in URL
    const emailParam = searchParams.get('email')
    if (emailParam) {
      setEmail(emailParam)
    }
  }, [searchParams])

  const handleUnsubscribe = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!email) {
      setMessage('Please enter your email address')
      setStatus('error')
      return
    }

    setStatus('loading')

    try {
      const response = await fetch('/api/unsubscribe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      })

      const data = await response.json()

      if (response.ok) {
        setStatus('success')
        setMessage('You have been successfully unsubscribed.')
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
    <main
      style={{
        minHeight: '100vh',
        backgroundColor: '#0f172a',
        color: '#e2e8f0',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
      }}
    >
      <div
        style={{
          maxWidth: '500px',
          width: '100%',
          backgroundColor: '#1e293b',
          borderRadius: '12px',
          padding: '48px',
          boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)',
          border: '1px solid rgba(148, 163, 184, 0.1)',
        }}
      >
        {status === 'success' ? (
          <>
            <div
              style={{
                width: '64px',
                height: '64px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #10b981, #059669)',
                margin: '0 auto 24px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '32px',
                color: 'white',
              }}
            >
              ✓
            </div>

            <h1
              style={{
                fontSize: '2rem',
                fontWeight: '700',
                marginBottom: '16px',
                textAlign: 'center',
              }}
            >
              Unsubscribed Successfully
            </h1>

            <p
              style={{
                color: '#cbd5e1',
                fontSize: '1.125rem',
                marginBottom: '32px',
                textAlign: 'center',
                lineHeight: '1.6',
              }}
            >
              You&apos;ve been removed from our mailing list. We&apos;re sorry to see you
              go!
            </p>

            <p
              style={{
                color: '#94a3b8',
                fontSize: '0.875rem',
                marginBottom: '32px',
                textAlign: 'center',
              }}
            >
              If you change your mind, you can always subscribe again from our
              website.
            </p>

            <Link
              href="/"
              style={{
                display: 'block',
                textAlign: 'center',
                padding: '14px 32px',
                background: 'linear-gradient(135deg, #3b82f6, #10b981)',
                color: 'white',
                borderRadius: '8px',
                textDecoration: 'none',
                fontWeight: '600',
                fontSize: '1rem',
                transition: 'all 0.2s ease',
              }}
            >
              Return to Homepage
            </Link>
          </>
        ) : (
          <>
            <h1
              style={{
                fontSize: '2rem',
                fontWeight: '700',
                marginBottom: '16px',
                textAlign: 'center',
              }}
            >
              Unsubscribe from Hitit.ai
            </h1>

            <p
              style={{
                color: '#cbd5e1',
                fontSize: '1.125rem',
                marginBottom: '32px',
                textAlign: 'center',
                lineHeight: '1.6',
              }}
            >
              We&apos;re sorry to see you go. Enter your email below to unsubscribe
              from all Hitit.ai emails.
            </p>

            <form onSubmit={handleUnsubscribe} style={{ marginBottom: '24px' }}>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                required
                style={{
                  width: '100%',
                  padding: '14px 20px',
                  borderRadius: '8px',
                  border: '1px solid rgba(148, 163, 184, 0.2)',
                  fontSize: '1rem',
                  color: '#e2e8f0',
                  background: 'rgba(15, 23, 42, 0.5)',
                  outline: 'none',
                  marginBottom: '16px',
                  transition: 'all 0.2s ease',
                }}
              />

              <button
                type="submit"
                disabled={status === 'loading'}
                style={{
                  width: '100%',
                  background: 'linear-gradient(135deg, #ef4444, #dc2626)',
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
                {status === 'loading' ? 'Processing...' : 'Unsubscribe'}
              </button>
            </form>

            {status === 'error' && (
              <div
                style={{
                  background: 'rgba(239, 68, 68, 0.1)',
                  border: '1px solid rgba(239, 68, 68, 0.3)',
                  borderRadius: '8px',
                  padding: '12px',
                  color: '#f87171',
                  fontSize: '0.875rem',
                  marginBottom: '16px',
                }}
              >
                {message}
              </div>
            )}

            <div
              style={{
                borderTop: '1px solid rgba(148, 163, 184, 0.1)',
                paddingTop: '24px',
                textAlign: 'center',
              }}
            >
              <p
                style={{
                  color: '#64748b',
                  fontSize: '0.875rem',
                  marginBottom: '16px',
                }}
              >
                Changed your mind?
              </p>
              <Link
                href="/"
                style={{
                  color: '#3b82f6',
                  textDecoration: 'none',
                  fontWeight: '500',
                  fontSize: '0.875rem',
                  transition: 'all 0.2s ease',
                }}
              >
                ← Back to Hitit.ai
              </Link>
            </div>
          </>
        )}
      </div>
    </main>
  )
}

export default function UnsubscribePage() {
  return (
    <Suspense fallback={
      <main
        style={{
          minHeight: '100vh',
          backgroundColor: '#0f172a',
          color: '#e2e8f0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div style={{ textAlign: 'center' }}>
          <div 
            style={{
              width: '40px',
              height: '40px',
              margin: '0 auto',
              border: '3px solid #3b82f6',
              borderRadius: '50%',
              borderTopColor: 'transparent',
              animation: 'spin 1s linear infinite',
            }}
          />
          <style jsx>{`
            @keyframes spin {
              to { transform: rotate(360deg); }
            }
          `}</style>
        </div>
      </main>
    }>
      <UnsubscribeContent />
    </Suspense>
  )
}
