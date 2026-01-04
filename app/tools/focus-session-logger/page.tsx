'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  Timer,
  BarChart3,
  Flame,
  CalendarDays,
  Target,
  Star,
  HardDrive,
  Moon,
  Check,
} from 'lucide-react'


export default function FocusSessionLoggerPage() {
  const [firstName, setFirstName] = useState('')
  const [email, setEmail] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError('')

    try {
      const response = await fetch('/api/kit-subscribe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, firstName }),
      })

      if (!response.ok) {
        throw new Error('Subscription failed')
      }

      // Show success message - user needs to confirm email
      setIsSuccess(true)
    } catch {
      setError('Something went wrong. Please try again.')
      setIsSubmitting(false)
    }
  }

  const features = [
    {
      icon: <Timer size={28} />,
      title: 'Multiple Timer Modes',
      description: 'Pomodoro (25/5), Deep Work (50/10), Extended Focus (90/20), or free Stopwatch mode.',
    },
    {
      icon: <BarChart3 size={28} />,
      title: 'Weekly Analytics',
      description: 'Beautiful charts showing your focus patterns. See which days and hours you\'re most productive.',
    },
    {
      icon: <Flame size={28} />,
      title: 'Streak Tracking',
      description: 'Build momentum with current and longest streak tracking. Don\'t break the chain.',
    },
    {
      icon: <CalendarDays size={28} />,
      title: 'Heat Map Calendar',
      description: 'GitHub-style visualization of your focus history. See your year at a glance.',
    },
    {
      icon: <Target size={28} />,
      title: 'Project Tracking',
      description: '17 color-coded projects. Know exactly where your time goes across different work.',
    },
    {
      icon: <Star size={28} />,
      title: 'Focus Quality Rating',
      description: 'Rate each session 1-5 stars. Track distractions. Understand what affects your focus.',
    },
    {
      icon: <HardDrive size={28} />,
      title: 'Local-First Storage',
      description: 'Your data stays on your computer. No cloud. No account. Auto-saves to a local file.',
    },
    {
      icon: <Moon size={28} />,
      title: 'Dark & Focus Modes',
      description: 'Light, dark, and distraction-free focus themes. Easy on the eyes during long sessions.',
    },
  ]

  const painPoints = [
    {
      problem: '"I worked all day but what did I actually accomplish?"',
      solution: 'See exactly where your hours went with project breakdowns and session logs.',
    },
    {
      problem: '"I keep getting distracted and losing focus."',
      solution: 'Track distractions during sessions. Identify patterns. Improve over time.',
    },
    {
      problem: '"I don\'t know if I\'m getting more productive or not."',
      solution: 'Weekly charts, streaks, and quality ratings show your progress clearly.',
    },
  ]

  return (
    <main>
      {/* Hero Section */}
      <section
        style={{
          paddingTop: '140px',
          paddingBottom: '80px',
          background: 'linear-gradient(180deg, #e0f7fa 0%, #F7FAFC 100%)',
        }}
      >
        <div className="container">
          <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
            <Link
              href="/projects"
              style={{
                color: '#008080',
                textDecoration: 'none',
                fontSize: '0.9rem',
                display: 'inline-flex',
                alignItems: 'center',
                marginBottom: '24px',
              }}
            >
              ← Back to Projects
            </Link>

            <div
              style={{
                display: 'inline-block',
                padding: '8px 16px',
                backgroundColor: '#C4841D',
                color: 'white',
                borderRadius: '20px',
                fontSize: '0.875rem',
                fontWeight: '600',
                marginBottom: '24px',
              }}
            >
              100% Free • No Account Required
            </div>

            <h1
              style={{
                fontSize: '3rem',
                fontWeight: '700',
                marginBottom: '24px',
                color: '#2D3748',
                fontFamily: "'Newsreader', Georgia, serif",
                lineHeight: '1.2',
              }}
            >
              Stop Wondering Where Your Time Went.
              <br />
              <span style={{ color: '#008080' }}>Start Knowing.</span>
            </h1>

            <p
              style={{
                fontSize: '1.25rem',
                color: '#4A5568',
                maxWidth: '600px',
                margin: '0 auto 24px',
                lineHeight: '1.7',
              }}
            >
              A beautiful desktop app for tracking deep work sessions.
              See your focus patterns, build streaks, and finally understand
              where your productive hours actually go.
            </p>

            {/* Prototype Notice */}
            <div
              style={{
                backgroundColor: '#FFF8E8',
                border: '1px solid #C4841D',
                borderRadius: '12px',
                padding: '16px 24px',
                maxWidth: '550px',
                margin: '0 auto 32px',
                textAlign: 'left',
              }}
            >
              <p
                style={{
                  fontSize: '0.9rem',
                  color: '#92400E',
                  lineHeight: '1.6',
                  margin: 0,
                }}
              >
                <strong>Early Access:</strong> This is a prototype version. Your patience is appreciated as we refine the experience. Found a bug? The app has a built-in feedback option—your reports help make it better for everyone!
              </p>
            </div>

            {/* CTA Form or Success Message */}
            {isSuccess ? (
              <div
                style={{
                  backgroundColor: '#e0f7fa',
                  border: '2px solid #008080',
                  borderRadius: '12px',
                  padding: '32px',
                  maxWidth: '500px',
                  margin: '0 auto',
                }}
              >
                <h3
                  style={{
                    fontSize: '1.25rem',
                    fontWeight: '600',
                    color: '#008080',
                    marginBottom: '12px',
                  }}
                >
                  Check Your Email!
                </h3>
                <p style={{ color: '#4A5568', lineHeight: '1.6' }}>
                  We&apos;ve sent a confirmation link to your inbox.
                  Click the link to confirm and get your download.
                </p>
              </div>
            ) : (
              <>
                <form
                  onSubmit={handleSubmit}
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
                      padding: '16px 24px',
                      borderRadius: '8px',
                      border: '2px solid #E2E8F0',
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
                      padding: '16px 24px',
                      borderRadius: '8px',
                      border: '2px solid #E2E8F0',
                      fontSize: '1rem',
                      flex: '1',
                      minWidth: '200px',
                      backgroundColor: 'white',
                    }}
                  />
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    style={{
                      padding: '16px 32px',
                      fontSize: '1.1rem',
                      fontWeight: '600',
                      borderRadius: '8px',
                      border: 'none',
                      cursor: isSubmitting ? 'wait' : 'pointer',
                      backgroundColor: '#C4841D',
                      color: 'white',
                      transition: 'all 0.2s ease',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {isSubmitting ? 'Sending...' : 'Get Free Download'}
                  </button>
                  {error && (
                    <p style={{ color: '#DC2626', fontSize: '0.9rem', width: '100%', textAlign: 'center', marginTop: '8px' }}>
                      {error}
                    </p>
                  )}
                </form>

                <p style={{ color: '#718096', fontSize: '0.875rem', marginTop: '16px' }}>
                  Windows & Mac • Works offline • Your data stays local
                </p>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Pain Points Section */}
      <section style={{ padding: '80px 0' }}>
        <div className="container">
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <h2
              style={{
                fontSize: '2rem',
                fontWeight: '600',
                color: '#2D3748',
                fontFamily: "'Newsreader', Georgia, serif",
                textAlign: 'center',
                marginBottom: '48px',
              }}
            >
              Sound Familiar?
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {painPoints.map((item, index) => (
                <div
                  key={index}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '24px',
                    alignItems: 'center',
                    padding: '32px',
                    backgroundColor: 'white',
                    borderRadius: '16px',
                    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.06)',
                  }}
                >
                  <div>
                    <p
                      style={{
                        fontSize: '1.1rem',
                        color: '#DC2626',
                        fontStyle: 'italic',
                        fontWeight: '500',
                      }}
                    >
                      {item.problem}
                    </p>
                  </div>
                  <div
                    style={{
                      paddingLeft: '24px',
                      borderLeft: '3px solid #008080',
                    }}
                  >
                    <p style={{ color: '#4A5568', lineHeight: '1.6' }}>
                      {item.solution}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section style={{ padding: '80px 0', backgroundColor: '#EDF2F7' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <h2
              style={{
                fontSize: '2rem',
                fontWeight: '600',
                color: '#2D3748',
                fontFamily: "'Newsreader', Georgia, serif",
                marginBottom: '16px',
              }}
            >
              Everything You Need to Master Deep Work
            </h2>
            <p style={{ color: '#4A5568', maxWidth: '500px', margin: '0 auto' }}>
              Built for knowledge workers who want to understand and improve their focus habits.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '24px',
              maxWidth: '1000px',
              margin: '0 auto',
            }}
          >
            {features.map((feature) => (
              <div
                key={feature.title}
                style={{
                  backgroundColor: 'white',
                  padding: '28px',
                  borderRadius: '12px',
                  boxShadow: '0 2px 8px rgba(0, 0, 0, 0.04)',
                }}
              >
                <div
                  style={{
                    width: '56px',
                    height: '56px',
                    borderRadius: '12px',
                    backgroundColor: '#e0f7fa',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#008080',
                    marginBottom: '16px',
                  }}
                >
                  {feature.icon}
                </div>
                <h3
                  style={{
                    fontSize: '1.1rem',
                    fontWeight: '600',
                    color: '#2D3748',
                    marginBottom: '8px',
                  }}
                >
                  {feature.title}
                </h3>
                <p style={{ color: '#4A5568', fontSize: '0.95rem', lineHeight: '1.6' }}>
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section style={{ padding: '80px 0' }}>
        <div className="container">
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <h2
              style={{
                fontSize: '2rem',
                fontWeight: '600',
                color: '#2D3748',
                fontFamily: "'Newsreader', Georgia, serif",
                textAlign: 'center',
                marginBottom: '48px',
              }}
            >
              Simple. Powerful. Private.
            </h2>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '32px',
              }}
            >
              {[
                {
                  step: '1',
                  title: 'Start a Session',
                  description: 'Pick a timer (Pomodoro, 50/10, or stopwatch). Add a project and task. Hit start.',
                },
                {
                  step: '2',
                  title: 'Focus & Log',
                  description: 'Track distractions as they happen. Rate your focus quality when done. Add notes.',
                },
                {
                  step: '3',
                  title: 'See Patterns',
                  description: 'View daily, weekly, and yearly stats. Find your best hours. Build streaks.',
                },
              ].map((item) => (
                <div key={item.step} style={{ textAlign: 'center' }}>
                  <div
                    style={{
                      width: '48px',
                      height: '48px',
                      borderRadius: '50%',
                      backgroundColor: '#008080',
                      color: 'white',
                      fontSize: '1.25rem',
                      fontWeight: '700',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      margin: '0 auto 16px',
                    }}
                  >
                    {item.step}
                  </div>
                  <h3
                    style={{
                      fontSize: '1.1rem',
                      fontWeight: '600',
                      color: '#2D3748',
                      marginBottom: '8px',
                    }}
                  >
                    {item.title}
                  </h3>
                  <p style={{ color: '#4A5568', fontSize: '0.95rem', lineHeight: '1.6' }}>
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Privacy Section */}
      <section style={{ padding: '60px 0', backgroundColor: '#1E3A5F' }}>
        <div className="container">
          <div
            style={{
              maxWidth: '700px',
              margin: '0 auto',
              textAlign: 'center',
              color: 'white',
            }}
          >
            <h2
              style={{
                fontSize: '1.75rem',
                fontWeight: '600',
                marginBottom: '16px',
                fontFamily: "'Newsreader', Georgia, serif",
              }}
            >
              Your Data. Your Computer. Period.
            </h2>
            <p style={{ opacity: 0.9, lineHeight: '1.7', marginBottom: '24px' }}>
              Focus Session Logger is 100% local. No accounts. No cloud sync.
              No tracking. Your focus data never leaves your machine.
              Export anytime as JSON backup.
            </p>
            <div
              style={{
                display: 'flex',
                gap: '24px',
                justifyContent: 'center',
                flexWrap: 'wrap',
              }}
            >
              {['No Account', 'No Cloud', 'No Tracking', 'Works Offline'].map((item) => (
                <div
                  key={item}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    opacity: 0.9,
                  }}
                >
                  <Check size={18} style={{ color: '#06B6D4' }} />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section style={{ padding: '80px 0' }}>
        <div className="container">
          <div style={{ maxWidth: '700px', margin: '0 auto' }}>
            <h2
              style={{
                fontSize: '2rem',
                fontWeight: '600',
                color: '#2D3748',
                fontFamily: "'Newsreader', Georgia, serif",
                textAlign: 'center',
                marginBottom: '48px',
              }}
            >
              Questions?
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {[
                {
                  q: 'Is it really free?',
                  a: 'Yes, 100% free. No trial, no premium tier, no hidden costs. I built this for myself and wanted to share it.',
                },
                {
                  q: 'What platforms does it work on?',
                  a: 'Windows and Mac. It\'s a desktop app that runs natively on your computer.',
                },
                {
                  q: 'Where is my data stored?',
                  a: 'Locally on your computer in a JSON file you control. You can back it up, move it, or delete it anytime.',
                },
                {
                  q: 'Can I import my existing data?',
                  a: 'Yes! You can import JSON files or start fresh. The app will guide you through setup.',
                },
                {
                  q: 'Is there a mobile version?',
                  a: 'Not yet. This is designed for desktop deep work where you\'re at your computer anyway.',
                },
              ].map((faq) => (
                <div
                  key={faq.q}
                  style={{
                    padding: '24px',
                    backgroundColor: '#F7FAFC',
                    borderRadius: '12px',
                  }}
                >
                  <h3
                    style={{
                      fontSize: '1.1rem',
                      fontWeight: '600',
                      color: '#2D3748',
                      marginBottom: '8px',
                    }}
                  >
                    {faq.q}
                  </h3>
                  <p style={{ color: '#4A5568', lineHeight: '1.6' }}>{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section style={{ padding: '80px 0', backgroundColor: '#FFF8E8' }}>
        <div className="container">
          <div style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
            <h2
              style={{
                fontSize: '2rem',
                fontWeight: '600',
                marginBottom: '16px',
                color: '#2D3748',
                fontFamily: "'Newsreader', Georgia, serif",
              }}
            >
              Ready to Take Control of Your Focus?
            </h2>
            <p
              style={{
                color: '#4A5568',
                marginBottom: '32px',
                lineHeight: '1.7',
              }}
            >
              Join thousands of knowledge workers who finally understand where their time goes.
              Free forever. Download now.
            </p>

            {isSuccess ? (
              <div
                style={{
                  backgroundColor: '#e0f7fa',
                  border: '2px solid #008080',
                  borderRadius: '12px',
                  padding: '24px',
                }}
              >
                <h3
                  style={{
                    fontSize: '1.1rem',
                    fontWeight: '600',
                    color: '#008080',
                    marginBottom: '8px',
                  }}
                >
                  Check Your Email!
                </h3>
                <p style={{ color: '#4A5568', fontSize: '0.95rem' }}>
                  Click the confirmation link to get your download.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                style={{
                  display: 'flex',
                  gap: '12px',
                  justifyContent: 'center',
                  flexWrap: 'wrap',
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
                    border: '2px solid #E2E8F0',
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
                    border: '2px solid #E2E8F0',
                    fontSize: '1rem',
                    flex: '1',
                    minWidth: '200px',
                    backgroundColor: 'white',
                  }}
                />
                <button
                  type="submit"
                  disabled={isSubmitting}
                  style={{
                    padding: '14px 28px',
                    fontSize: '1rem',
                    fontWeight: '600',
                    borderRadius: '8px',
                    border: 'none',
                    cursor: isSubmitting ? 'wait' : 'pointer',
                    backgroundColor: '#C4841D',
                    color: 'white',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {isSubmitting ? 'Sending...' : 'Get Free Download'}
                </button>
                {error && (
                  <p style={{ color: '#DC2626', fontSize: '0.9rem', width: '100%', textAlign: 'center', marginTop: '8px' }}>
                    {error}
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </section>

      <style jsx>{`
        @media (max-width: 768px) {
          h1 {
            font-size: 2rem !important;
          }

          div[style*="grid-template-columns: 1fr 1fr"] {
            grid-template-columns: 1fr !important;
          }

          div[style*="grid-template-columns: repeat(3"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </main>
  )
}
