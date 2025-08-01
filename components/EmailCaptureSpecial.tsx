'use client'
import { useState } from 'react'
// import { usePathname } from 'next/navigation'  // Removed - no longer needed

interface EmailCaptureSpecialProps {
  type: 'inner-circle' | 'beta-access' | 'general'
  buttonText?: string
  title?: string
  description?: string
  style?: React.CSSProperties
}

export default function EmailCaptureSpecial({
  type = 'general',
  buttonText,
  title,
  description,
  style,
}: EmailCaptureSpecialProps) {
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [status, setStatus] = useState<
    'idle' | 'loading' | 'success' | 'error'
  >('idle')
  const [message, setMessage] = useState('')
  // const pathname = usePathname()  // Keeping for future use

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')

    // Determine source based on current page and type
    let source = 'tools'
    if (type === 'inner-circle') source = 'tools-inner-circle'
    else if (type === 'beta-access') source = 'tools-beta-access'

    try {
      const response = await fetch('/api/email/subscribe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, name, source, subscriberType: type }),
      })

      const data = await response.json()

      if (response.ok) {
        setStatus('success')

        // Use custom message from API if available, otherwise use defaults
        if (data.message && data.isExisting) {
          setMessage(data.message)
        } else if (type === 'inner-circle') {
          setMessage(
            "You're on the Inner Circle waitlist! We'll notify you when exclusive membership opens in 2026."
          )
        } else if (type === 'beta-access') {
          setMessage(
            "Beta access application received! We'll be in touch soon."
          )
        } else {
          setMessage(
            'Welcome to the revolution! Check your email for next steps.'
          )
        }
        setEmail('')
        setName('')
      } else {
        setStatus('error')
        setMessage(data.error || 'Something went wrong. Please try again.')
      }
    } catch {
      setStatus('error')
      setMessage('Connection error. Please try again.')
    }
  }

  const getDefaultTitle = () => {
    switch (type) {
      case 'inner-circle':
        return 'Join the Inner Circle'
      case 'beta-access':
        return 'Apply for Beta Access'
      default:
        return 'Start Your Escape'
    }
  }

  const getDefaultDescription = () => {
    switch (type) {
      case 'inner-circle':
        return 'Exclusive updates for advanced automation builders'
      case 'beta-access':
        return 'Be first to test new tools and shape what we build'
      default:
        return 'Get free automation templates + strategies to escape Excel Hell'
    }
  }

  const getDefaultButtonText = () => {
    switch (type) {
      case 'inner-circle':
        return 'Join Inner Circle →'
      case 'beta-access':
        return 'Apply Now →'
      default:
        return 'Start Your Escape →'
    }
  }

  return (
    <div
      data-email-capture
      data-capture-type={type}
      style={{
        background:
          type === 'inner-circle'
            ? 'linear-gradient(135deg, #3b82f6, #10b981)'
            : type === 'beta-access'
              ? 'linear-gradient(135deg, #a855f7, #fb923c)'
              : 'linear-gradient(135deg, #fb923c 0%, #f97316 25%, #ec4899 75%, #a855f7 100%)',
        padding: '32px',
        borderRadius: '12px',
        maxWidth: '500px',
        margin: '0 auto',
        position: 'relative',
        transition: 'all 0.3s ease',
        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)',
        ...style,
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
        {title || getDefaultTitle()}
      </h3>
      <p style={{ color: 'rgba(255,255,255,0.9)', marginBottom: '24px' }}>
        {description || getDefaultDescription()}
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
            {status === 'loading'
              ? 'Sending...'
              : buttonText || getDefaultButtonText()}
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
