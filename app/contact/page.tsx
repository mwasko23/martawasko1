'use client'
import { useState } from 'react'
// import CTAButton from '@/components/CTAButton'  // Keeping for future use
// import Link from 'next/link'  // Keeping for future use

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  const [errors, setErrors] = useState<{ [key: string]: string }>({})
  const [status, setStatus] = useState<
    'idle' | 'loading' | 'success' | 'error'
  >('idle')
  const [statusMessage, setStatusMessage] = useState('')
  const [touched, setTouched] = useState<{ [key: string]: boolean }>({})
  const [isMessageExpanded, setIsMessageExpanded] = useState(false)

  const validateField = (name: string, value: string) => {
    const newErrors = { ...errors }

    switch (name) {
      case 'name':
        if (!value.trim()) {
          newErrors.name = 'Name is required'
        } else if (value.trim().length < 2) {
          newErrors.name = 'Name must be at least 2 characters'
        } else {
          delete newErrors.name
        }
        break
      case 'email':
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if (!value.trim()) {
          newErrors.email = 'Email is required'
        } else if (!emailRegex.test(value)) {
          newErrors.email = 'Invalid email format'
        } else {
          delete newErrors.email
        }
        break
      case 'subject':
        if (!value) {
          newErrors.subject = 'Please select a topic'
        } else {
          delete newErrors.subject
        }
        break
      case 'message':
        if (!value.trim()) {
          newErrors.message = 'Message is required'
        } else if (value.trim().length < 10) {
          newErrors.message = 'Message must be at least 10 characters'
        } else {
          delete newErrors.message
        }
        break
    }

    setErrors(newErrors)
    return newErrors
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Mark all fields as touched
    const allTouched = {
      name: true,
      email: true,
      subject: true,
      message: true,
    }
    setTouched(allTouched)

    // Validate all fields
    let hasErrors = false
    const validationErrors: { [key: string]: string } = {}

    Object.keys(formData).forEach((key) => {
      const fieldErrors = validateField(
        key,
        formData[key as keyof typeof formData]
      )
      if (fieldErrors[key]) {
        validationErrors[key] = fieldErrors[key]
        hasErrors = true
      }
    })

    if (hasErrors) {
      setErrors(validationErrors)
      return
    }

    setStatus('loading')
    setStatusMessage('')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (response.ok) {
        setStatus('success')
        setStatusMessage(
          "Message sent! I'll get back to you within 24-48 hours."
        )
        setFormData({
          name: '',
          email: '',
          subject: '',
          message: '',
        })
      } else {
        setStatus('error')
        setStatusMessage(
          data.error || 'Something went wrong. Please try again.'
        )
      }
    } catch {
      setStatus('error')
      setStatusMessage(
        'Failed to send message. Please try again or email directly to hello@hitit.ai'
      )
    }
  }

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target
    setFormData({
      ...formData,
      [name]: value,
    })

    // Validate on change if field has been touched
    if (touched[name]) {
      validateField(name, value)
    }
  }

  const handleBlur = (
    e: React.FocusEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target
    setTouched({ ...touched, [name]: true })
    validateField(name, value)
  }

  const socialLinks = [
    {
      name: 'LinkedIn',
      icon: '💼',
      url: 'https://www.linkedin.com/in/marta-wasko-1424ab126/',
      color: '#0077B5',
    },
    {
      name: 'X',
      icon: '🐦',
      url: 'https://x.com/martawasko',
      color: '#1DA1F2',
    },
    {
      name: 'YouTube',
      icon: '📺',
      url: 'https://www.youtube.com/@Marta_Wasko',
      color: '#FF0000',
    },
    {
      name: 'Email',
      icon: '📧',
      url: 'mailto:hello@hitit.ai',
      color: '#fb923c',
    },
  ]

  const podcastPlatforms = [
    { name: 'Spotify', icon: '🎵', url: '#' },
    { name: 'Apple Podcasts', icon: '🎙️', url: '#' },
    { name: 'RSS Feed', icon: '📡', url: '#' },
  ]

  return (
    <main
      style={{
        minHeight: '100vh',
        backgroundColor: '#0f172a',
        color: '#e2e8f0',
      }}
    >
      {/* Hero Section */}
      <section style={{ padding: '120px 0 80px', textAlign: 'center' }}>
        <div className="container">
          <h1
            style={{
              fontSize: '3.5rem',
              fontWeight: '700',
              marginBottom: '24px',
            }}
          >
            Start Your <span className="text-orange">Excel Escape</span> Today
          </h1>
          <p
            style={{
              fontSize: '1.5rem',
              color: '#94a3b8',
              maxWidth: '600px',
              margin: '0 auto',
            }}
          >
            Let&apos;s build the automation revolution together
          </p>
        </div>
      </section>

      {/* Contact Form Section */}
      <section style={{ padding: '80px 0' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '64px',
            }}
          >
            {/* Contact Form */}
            <div
              style={{
                backgroundColor: '#1e293b',
                padding: '48px',
                borderRadius: '12px',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '4px',
                  background:
                    'linear-gradient(135deg, #fb923c 0%, #a855f7 100%)',
                }}
              ></div>

              <h2
                style={{
                  fontSize: '1.5rem',
                  fontWeight: '600',
                  marginBottom: '24px',
                }}
              >
                Send a Message
              </h2>

              {status === 'success' ? (
                <div
                  style={{
                    backgroundColor: '#065f46',
                    border: '1px solid #10b981',
                    padding: '16px',
                    borderRadius: '8px',
                    marginBottom: '24px',
                  }}
                >
                  <p style={{ color: '#10b981', margin: 0, fontWeight: '600' }}>
                    ✓ {statusMessage}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div style={{ marginBottom: '20px' }}>
                    <label
                      style={{
                        display: 'block',
                        marginBottom: '8px',
                        color: '#cbd5e1',
                        fontSize: '0.875rem',
                      }}
                    >
                      Name <span style={{ color: '#ef4444' }}>*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      disabled={status === 'loading'}
                      aria-invalid={touched.name && !!errors.name}
                      aria-describedby={errors.name ? 'name-error' : undefined}
                      style={{
                        width: '100%',
                        padding: '12px 16px',
                        borderRadius: '8px',
                        border: `1px solid ${touched.name && errors.name ? '#ef4444' : 'rgba(148, 163, 184, 0.2)'}`,
                        backgroundColor: '#0f172a',
                        color: '#e2e8f0',
                        fontSize: '1rem',
                        opacity: status === 'loading' ? 0.7 : 1,
                        transition: 'border-color 0.2s ease',
                      }}
                    />
                    {touched.name && errors.name && (
                      <p
                        id="name-error"
                        style={{
                          color: '#ef4444',
                          fontSize: '0.75rem',
                          marginTop: '4px',
                        }}
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div style={{ marginBottom: '20px' }}>
                    <label
                      style={{
                        display: 'block',
                        marginBottom: '8px',
                        color: '#cbd5e1',
                        fontSize: '0.875rem',
                      }}
                    >
                      Email <span style={{ color: '#ef4444' }}>*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      disabled={status === 'loading'}
                      aria-invalid={touched.email && !!errors.email}
                      aria-describedby={
                        errors.email ? 'email-error' : undefined
                      }
                      style={{
                        width: '100%',
                        padding: '12px 16px',
                        borderRadius: '8px',
                        border: `1px solid ${touched.email && errors.email ? '#ef4444' : 'rgba(148, 163, 184, 0.2)'}`,
                        backgroundColor: '#0f172a',
                        color: '#e2e8f0',
                        fontSize: '1rem',
                        opacity: status === 'loading' ? 0.7 : 1,
                        transition: 'border-color 0.2s ease',
                      }}
                    />
                    {touched.email && errors.email && (
                      <p
                        id="email-error"
                        style={{
                          color: '#ef4444',
                          fontSize: '0.75rem',
                          marginTop: '4px',
                        }}
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div style={{ marginBottom: '20px' }}>
                    <label
                      style={{
                        display: 'block',
                        marginBottom: '8px',
                        color: '#cbd5e1',
                        fontSize: '0.875rem',
                      }}
                    >
                      Subject <span style={{ color: '#ef4444' }}>*</span>
                    </label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      disabled={status === 'loading'}
                      aria-invalid={touched.subject && !!errors.subject}
                      aria-describedby={
                        errors.subject ? 'subject-error' : undefined
                      }
                      style={{
                        width: '100%',
                        padding: '12px 16px',
                        borderRadius: '8px',
                        border: `1px solid ${touched.subject && errors.subject ? '#ef4444' : 'rgba(148, 163, 184, 0.2)'}`,
                        backgroundColor: '#0f172a',
                        color: formData.subject ? '#e2e8f0' : '#64748b',
                        fontSize: '1rem',
                        opacity: status === 'loading' ? 0.7 : 1,
                        transition: 'border-color 0.2s ease',
                        cursor:
                          status === 'loading' ? 'not-allowed' : 'pointer',
                      }}
                    >
                      <option value="">Select a topic</option>
                      <option value="excel-story">
                        Share My Excel Hell Story
                      </option>
                      <option value="beta-test">Beta Test Your Tools</option>
                      <option value="podcast-guest">Be a Podcast Guest</option>
                      <option value="partnership">
                        Partnership/Collaboration
                      </option>
                      <option value="other">Other</option>
                    </select>
                    {touched.subject && errors.subject && (
                      <p
                        id="subject-error"
                        style={{
                          color: '#ef4444',
                          fontSize: '0.75rem',
                          marginTop: '4px',
                        }}
                      >
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  <div style={{ marginBottom: '24px' }}>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: '8px',
                      }}
                    >
                      <label style={{ color: '#cbd5e1', fontSize: '0.875rem' }}>
                        Message <span style={{ color: '#ef4444' }}>*</span>
                      </label>
                      <button
                        type="button"
                        onClick={() => setIsMessageExpanded(!isMessageExpanded)}
                        style={{
                          background: 'none',
                          border: '1px solid rgba(148, 163, 184, 0.2)',
                          borderRadius: '4px',
                          padding: '4px 8px',
                          color: '#94a3b8',
                          fontSize: '0.75rem',
                          cursor: 'pointer',
                          transition: 'all 0.2s ease',
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.borderColor = '#fb923c'
                          e.currentTarget.style.color = '#fb923c'
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.borderColor =
                            'rgba(148, 163, 184, 0.2)'
                          e.currentTarget.style.color = '#94a3b8'
                        }}
                      >
                        {isMessageExpanded ? '↙ Collapse' : '↗ Expand'}
                      </button>
                    </div>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      rows={isMessageExpanded ? 15 : 5}
                      maxLength={5000}
                      disabled={status === 'loading'}
                      aria-invalid={touched.message && !!errors.message}
                      aria-describedby={
                        errors.message ? 'message-error' : undefined
                      }
                      style={{
                        width: '100%',
                        padding: '12px 16px',
                        borderRadius: '8px',
                        border: `1px solid ${touched.message && errors.message ? '#ef4444' : 'rgba(148, 163, 184, 0.2)'}`,
                        backgroundColor: '#0f172a',
                        color: '#e2e8f0',
                        fontSize: '1rem',
                        resize: 'vertical',
                        minHeight: isMessageExpanded ? '360px' : '120px',
                        maxHeight: isMessageExpanded ? '600px' : '300px',
                        opacity: status === 'loading' ? 0.7 : 1,
                        transition: 'all 0.3s ease',
                      }}
                    />
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        marginTop: '4px',
                      }}
                    >
                      {touched.message && errors.message && (
                        <p
                          id="message-error"
                          style={{
                            color: '#ef4444',
                            fontSize: '0.75rem',
                            margin: 0,
                          }}
                        >
                          {errors.message}
                        </p>
                      )}
                      <p
                        style={{
                          color: '#64748b',
                          fontSize: '0.75rem',
                          margin: 0,
                          marginLeft: 'auto',
                        }}
                      >
                        {formData.message.length}/5000 characters
                      </p>
                    </div>
                  </div>

                  {status === 'error' && (
                    <div
                      style={{
                        backgroundColor: 'rgba(239, 68, 68, 0.1)',
                        border: '1px solid #ef4444',
                        padding: '12px',
                        borderRadius: '8px',
                        marginBottom: '16px',
                      }}
                    >
                      <p
                        style={{
                          color: '#ef4444',
                          margin: 0,
                          fontSize: '0.875rem',
                        }}
                      >
                        {statusMessage}
                      </p>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="btn-primary"
                    style={{
                      width: '100%',
                      cursor: status === 'loading' ? 'not-allowed' : 'pointer',
                      opacity: status === 'loading' ? 0.7 : 1,
                    }}
                    disabled={status === 'loading'}
                  >
                    {status === 'loading' ? (
                      <span
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '8px',
                        }}
                      >
                        <span className="loading-spinner" />
                        Sending...
                      </span>
                    ) : (
                      'Send Message'
                    )}
                  </button>
                </form>
              )}
            </div>

            {/* Contact Info */}
            <div>
              <div style={{ marginBottom: '48px' }}>
                <h3
                  style={{
                    fontSize: '1.5rem',
                    fontWeight: '600',
                    marginBottom: '16px',
                  }}
                >
                  Connect With Me
                </h3>
                <p style={{ color: '#94a3b8', marginBottom: '24px' }}>
                  I read every message personally. Whether you&apos;re stuck in Excel
                  Hell or already on your automation journey, I'd love to hear
                  from you.
                </p>

                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                  {socialLinks.map((link, index) => (
                    <a
                      key={index}
                      href={link.url}
                      className="btn-primary"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        borderColor: link.color,
                        color: link.color,
                        padding: '8px 16px',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = link.color
                        e.currentTarget.style.color = 'white'
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = 'transparent'
                        e.currentTarget.style.color = link.color
                      }}
                    >
                      <span>{link.icon}</span>
                      {link.name}
                    </a>
                  ))}
                </div>
              </div>

              <div
                style={{
                  backgroundColor: '#1e293b',
                  padding: '32px',
                  borderRadius: '12px',
                  marginBottom: '32px',
                }}
              >
                <h4
                  style={{
                    fontSize: '1.25rem',
                    fontWeight: '600',
                    marginBottom: '16px',
                  }}
                >
                  🎙️ Find the Podcast
                </h4>
                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                  {podcastPlatforms.map((platform, index) => (
                    <a
                      key={index}
                      href={platform.url}
                      className="btn-primary"
                      style={{ fontSize: '0.875rem', padding: '6px 12px' }}
                    >
                      {platform.icon} {platform.name}
                    </a>
                  ))}
                </div>
              </div>

              <div
                style={{
                  backgroundColor: 'rgba(251, 146, 60, 0.1)',
                  padding: '24px',
                  borderRadius: '8px',
                }}
              >
                <h4
                  style={{
                    fontSize: '1.125rem',
                    fontWeight: '600',
                    marginBottom: '8px',
                  }}
                >
                  Coming Soon
                </h4>
                <p style={{ color: '#cbd5e1', fontSize: '0.875rem' }}>
                  I host weekly office hours for Excel Hell refugees. Day and
                  time TBA - join the newsletter to be notified when we launch.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section
        style={{ padding: '80px 0', backgroundColor: 'rgba(30, 41, 59, 0.3)' }}
      >
        <div className="container" style={{ maxWidth: '800px' }}>
          <h2
            style={{
              fontSize: '2.5rem',
              fontWeight: '700',
              marginBottom: '48px',
              textAlign: 'center',
            }}
          >
            Common <span className="text-orange">Questions</span>
          </h2>

          <div style={{ display: 'grid', gap: '24px' }}>
            {[
              {
                q: "I'm not technical. Are these tools for me?",
                a: 'Absolutely! Everything I create is designed for normal humans doing normal work. If you can use Excel, you can use these tools.',
              },
              {
                q: 'When will the podcast launch?',
                a: 'Episode 1 drops on August 5, 2025. Join the email list to be first to know!',
              },
              {
                q: 'Can I share my Excel Hell story?',
                a: 'Please do! I feature real stories in the podcast. Send me your tale of spreadsheet suffering.',
              },
              {
                q: 'Do you offer consulting?',
                a: &quot;Not yet, but I&apos;m building a network of automation-friendly consultants. Stay tuned!&quot;,
              },
            ].map((faq, index) => (
              <div
                key={index}
                style={{
                  backgroundColor: '#1e293b',
                  padding: '24px',
                  borderRadius: '12px',
                  border: '1px solid rgba(148, 163, 184, 0.1)',
                }}
              >
                <h3
                  style={{
                    fontSize: '1.125rem',
                    fontWeight: '600',
                    marginBottom: '12px',
                  }}
                >
                  {faq.q}
                </h3>
                <p style={{ color: '#94a3b8' }}>{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <style jsx>{`
        .loading-spinner {
          width: 16px;
          height: 16px;
          border: 2px solid rgba(255, 255, 255, 0.3);
          border-top-color: white;
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
        }

        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </main>
  )
}
