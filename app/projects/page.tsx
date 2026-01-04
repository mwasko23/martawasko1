'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'

interface Project {
  name: string
  url: string
  description: string
  status: 'live' | 'coming-soon' | 'free-tool'
  tagline: string
  features: string[]
}

const projects: Project[] = [
  {
    name: 'TuduBooks.ai',
    url: 'https://tudubooks.ai',
    description: 'A bookkeeping app for gig workers and solo entrepreneurs. Currently onboarding beta testers.',
    status: 'live',
    tagline: 'Bookkeeping made simple',
    features: [
      'Income & expense tracking',
      'Gig worker friendly',
      'Simple reporting',
      'Beta access available',
    ],
  },
  {
    name: 'Floudea.ai',
    url: 'https://floudea.ai',
    description: 'A note-taking app with voice recording and AI. Capture ideas on the go and let AI help organize them.',
    status: 'live',
    tagline: 'Voice notes, amplified by AI',
    features: [
      'Voice recording',
      'AI-powered transcription',
      'Smart note organization',
      'Beta access available',
    ],
  },
  {
    name: 'TuduFast.ai',
    url: 'https://tudufast.ai',
    description: 'Mailbox manager meets project manager with AI assistant. Tame your inbox and tasks in one place.',
    status: 'coming-soon',
    tagline: 'Inbox zero meets task zero',
    features: [
      'Unified inbox management',
      'AI-powered task extraction',
      'Project organization',
      'Smart prioritization',
    ],
  },
]

const freeTools: Project[] = [
  {
    name: 'Focus Session Logger',
    url: '/tools/focus-session-logger',
    description: 'A simple, distraction-free tool to log your focus sessions and track deep work time. No account needed.',
    status: 'free-tool',
    tagline: 'Track your deep work',
    features: [
      'Session timing',
      'Daily/weekly stats',
      'Export your data',
      'Works offline',
    ],
  },
]

export default function ProjectsPage() {
  const [firstName, setFirstName] = useState('')
  const [email, setEmail] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [error, setError] = useState('')

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return

    setIsLoading(true)
    setError('')

    try {
      const response = await fetch('/api/kit-subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, firstName, formType: 'newsletter' }),
      })

      if (response.ok) {
        setIsSuccess(true)
        setFirstName('')
        setEmail('')
      } else {
        setError('Something went wrong. Please try again.')
      }
    } catch {
      setError('Something went wrong. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <main>
      {/* Banner Image Section */}
      <section style={{ paddingTop: '120px', paddingBottom: '40px' }}>
        <div className="container">
          <div
            style={{
              maxWidth: '900px',
              margin: '0 auto',
              borderRadius: '12px',
              overflow: 'hidden',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
              position: 'relative',
              height: '280px',
            }}
          >
            <Image
              src="/public_images/digital4.png"
              alt="Projects"
              width={900}
              height={280}
              priority={true}
              style={{
                display: 'block',
                width: '100%',
                height: '100%',
                objectFit: 'cover',
              }}
            />
          </div>
        </div>
      </section>

      {/* Hero Section */}
      <section
        style={{
          paddingBottom: '60px',
          textAlign: 'center',
        }}
      >
        <div className="container">
          <p
            style={{
              fontSize: '0.875rem',
              fontWeight: '600',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: '#008080',
              marginBottom: '16px',
            }}
          >
            Projects
          </p>
          <h1
            style={{
              fontSize: '3rem',
              fontWeight: '600',
              marginBottom: '24px',
              color: '#2D3748',
              fontFamily: "'Newsreader', Georgia, serif",
            }}
          >
            What I&apos;m <span style={{ color: '#008080' }}>Building</span>
          </h1>
          <p
            style={{
              fontSize: '1.25rem',
              color: '#4A5568',
              maxWidth: '600px',
              margin: '0 auto',
              lineHeight: '1.7',
            }}
          >
            AI-powered tools designed to make knowledge work easier, faster, and more human.
          </p>
        </div>
      </section>

      {/* Live Projects Section */}
      <section style={{ padding: '60px 0', backgroundColor: '#EDF2F7' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <span className="badge badge-teal" style={{ marginBottom: '16px' }}>
              Live Projects
            </span>
            <h2
              style={{
                fontSize: '2rem',
                fontWeight: '600',
                color: '#2D3748',
                fontFamily: "'Newsreader', Georgia, serif",
              }}
            >
              Currently Available
            </h2>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
              gap: '32px',
              maxWidth: '900px',
              margin: '0 auto',
            }}
          >
            {projects
              .filter((p) => p.status === 'live')
              .map((project) => (
                <a
                  key={project.name}
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ textDecoration: 'none' }}
                >
                  <div
                    className="card"
                    style={{
                      height: '100%',
                      borderTop: '4px solid #008080',
                      transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-4px)'
                      e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.12)'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)'
                      e.currentTarget.style.boxShadow = ''
                    }}
                  >
                    <div style={{ marginBottom: '16px' }}>
                      <h3
                        style={{
                          fontSize: '1.5rem',
                          fontWeight: '600',
                          color: '#2D3748',
                          fontFamily: "'Newsreader', Georgia, serif",
                          marginBottom: '4px',
                        }}
                      >
                        {project.name}
                      </h3>
                      <p
                        style={{
                          fontSize: '0.9rem',
                          color: '#008080',
                          fontWeight: '500',
                        }}
                      >
                        {project.tagline}
                      </p>
                    </div>
                    <p
                      style={{
                        color: '#4A5568',
                        lineHeight: '1.7',
                        marginBottom: '20px',
                      }}
                    >
                      {project.description}
                    </p>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                      {project.features.map((feature) => (
                        <li
                          key={feature}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            color: '#4A5568',
                            fontSize: '0.95rem',
                            marginBottom: '8px',
                          }}
                        >
                          <span style={{ color: '#008080', marginRight: '8px' }}>
                            ✓
                          </span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <div
                      style={{
                        marginTop: '20px',
                        paddingTop: '16px',
                        borderTop: '1px solid #E2E8F0',
                      }}
                    >
                      <span
                        style={{
                          color: '#008080',
                          fontWeight: '600',
                          fontSize: '0.95rem',
                        }}
                      >
                        Visit {project.name} →
                      </span>
                    </div>
                  </div>
                </a>
              ))}
          </div>
        </div>
      </section>

      {/* Coming Soon Section */}
      <section style={{ padding: '60px 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <span className="badge badge-navy" style={{ marginBottom: '16px' }}>
              Coming Soon
            </span>
            <h2
              style={{
                fontSize: '2rem',
                fontWeight: '600',
                color: '#2D3748',
                fontFamily: "'Newsreader', Georgia, serif",
              }}
            >
              In Development
            </h2>
          </div>

          <div style={{ maxWidth: '500px', margin: '0 auto' }}>
            {projects
              .filter((p) => p.status === 'coming-soon')
              .map((project) => (
                <div
                  key={project.name}
                  className="card"
                  style={{
                    borderLeft: '4px solid #1E3A5F',
                    opacity: 0.9,
                  }}
                >
                  <div style={{ marginBottom: '16px' }}>
                    <h3
                      style={{
                        fontSize: '1.5rem',
                        fontWeight: '600',
                        color: '#2D3748',
                        fontFamily: "'Newsreader', Georgia, serif",
                        marginBottom: '4px',
                      }}
                    >
                      {project.name}
                    </h3>
                    <p
                      style={{
                        fontSize: '0.9rem',
                        color: '#1E3A5F',
                        fontWeight: '500',
                      }}
                    >
                      {project.tagline}
                    </p>
                  </div>
                  <p
                    style={{
                      color: '#4A5568',
                      lineHeight: '1.7',
                      marginBottom: '20px',
                    }}
                  >
                    {project.description}
                  </p>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                    {project.features.map((feature) => (
                      <li
                        key={feature}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          color: '#718096',
                          fontSize: '0.95rem',
                          marginBottom: '8px',
                        }}
                      >
                        <span style={{ color: '#1E3A5F', marginRight: '8px' }}>
                          ○
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
          </div>
        </div>
      </section>

      {/* Free Tools Section */}
      <section id="free-tools" style={{ padding: '60px 0', backgroundColor: '#e0f7fa' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <span className="badge badge-amber" style={{ marginBottom: '16px' }}>
              Free Tools
            </span>
            <h2
              style={{
                fontSize: '2rem',
                fontWeight: '600',
                color: '#2D3748',
                fontFamily: "'Newsreader', Georgia, serif",
              }}
            >
              No Account Required
            </h2>
            <p style={{ color: '#4A5568', maxWidth: '500px', margin: '16px auto 0' }}>
              Simple tools I&apos;ve built to solve real problems. Free to use, no strings attached.
            </p>
          </div>

          <div style={{ maxWidth: '500px', margin: '0 auto' }}>
            {freeTools.map((tool) => (
              <Link
                key={tool.name}
                href={tool.url}
                style={{ textDecoration: 'none' }}
              >
                <div
                  className="card"
                  style={{
                    borderTop: '4px solid #C4841D',
                    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-4px)'
                    e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.12)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)'
                    e.currentTarget.style.boxShadow = ''
                  }}
                >
                  <div style={{ marginBottom: '16px' }}>
                    <h3
                      style={{
                        fontSize: '1.5rem',
                        fontWeight: '600',
                        color: '#2D3748',
                        fontFamily: "'Newsreader', Georgia, serif",
                        marginBottom: '4px',
                      }}
                    >
                      {tool.name}
                    </h3>
                    <p
                      style={{
                        fontSize: '0.9rem',
                        color: '#C4841D',
                        fontWeight: '500',
                      }}
                    >
                      {tool.tagline}
                    </p>
                  </div>
                  <p
                    style={{
                      color: '#4A5568',
                      lineHeight: '1.7',
                      marginBottom: '20px',
                    }}
                  >
                    {tool.description}
                  </p>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                    {tool.features.map((feature) => (
                      <li
                        key={feature}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          color: '#4A5568',
                          fontSize: '0.95rem',
                          marginBottom: '8px',
                        }}
                      >
                        <span style={{ color: '#C4841D', marginRight: '8px' }}>
                          ✓
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <div
                    style={{
                      marginTop: '20px',
                      paddingTop: '16px',
                      borderTop: '1px solid #E2E8F0',
                    }}
                  >
                    <span
                      style={{
                        color: '#C4841D',
                        fontWeight: '600',
                        fontSize: '0.95rem',
                      }}
                    >
                      Try it free →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{ padding: '80px 0', backgroundColor: '#FFF8E8' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2
            style={{
              fontSize: '2rem',
              fontWeight: '600',
              marginBottom: '16px',
              color: '#2D3748',
              fontFamily: "'Newsreader', Georgia, serif",
            }}
          >
            Want Updates on New Projects?
          </h2>
          <p
            style={{
              color: '#4A5568',
              marginBottom: '32px',
              maxWidth: '500px',
              margin: '0 auto 32px',
            }}
          >
            I share behind-the-scenes progress, early access, and the lessons I learn building these tools.
          </p>
          {isSuccess ? (
            <div
              style={{
                backgroundColor: 'rgba(0, 128, 128, 0.1)',
                border: '1px solid #008080',
                borderRadius: '12px',
                padding: '24px',
                maxWidth: '500px',
                margin: '0 auto',
              }}
            >
              <p style={{ color: '#008080', fontWeight: '600', fontSize: '1.1rem' }}>
                Thanks for subscribing!
              </p>
              <p style={{ color: '#4A5568', marginTop: '8px' }}>
                Check your inbox to confirm your subscription.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubscribe}
              style={{
                display: 'flex',
                gap: '12px',
                justifyContent: 'center',
                flexWrap: 'wrap',
                maxWidth: '500px',
                margin: '0 auto',
              }}
            >
              <input
                type="text"
                placeholder="First name"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                style={{
                  padding: '14px 20px',
                  borderRadius: '8px',
                  border: '1px solid #E2E8F0',
                  fontSize: '1rem',
                  flex: '1',
                  minWidth: '150px',
                  backgroundColor: 'white',
                }}
              />
              <input
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                style={{
                  padding: '14px 20px',
                  borderRadius: '8px',
                  border: '1px solid #E2E8F0',
                  fontSize: '1rem',
                  flex: '1',
                  minWidth: '200px',
                  backgroundColor: 'white',
                }}
              />
              <button
                type="submit"
                disabled={isLoading}
                className="btn-primary"
                style={{
                  padding: '14px 28px',
                  whiteSpace: 'nowrap',
                  opacity: isLoading ? 0.7 : 1,
                }}
              >
                {isLoading ? 'Subscribing...' : 'Subscribe'}
              </button>
              {error && (
                <p style={{ width: '100%', color: '#E53E3E', fontSize: '0.9rem', marginTop: '8px' }}>
                  {error}
                </p>
              )}
            </form>
          )}
        </div>
      </section>
    </main>
  )
}
