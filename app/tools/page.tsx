'use client'

// import EmailCapture from '@/components/EmailCapture'  // Keeping for future use
import EmailCaptureSpecial from '@/components/EmailCaptureSpecial'
import CTAButton from '@/components/CTAButton'
import Image from 'next/image'
import { useState } from 'react'

export default function ToolsPage() {
  const [showBetaAccessModal, setShowBetaAccessModal] = useState(false)

  return (
    <main
      style={{
        minHeight: '100vh',
        backgroundColor: '#0f172a',
        color: '#e2e8f0',
      }}
    >
      {/* Banner Image Section */}
      <section style={{ paddingTop: '100px', paddingBottom: '40px' }}>
        <div className="container">
          <div
            style={{
              maxWidth: '1000px',
              margin: '0 auto',
              borderRadius: '12px',
              overflow: 'hidden',
              border: '1px solid rgba(148, 163, 184, 0.1)',
              backgroundColor: 'rgba(30, 41, 59, 0.5)',
              position: 'relative',
              height: '300px',
            }}
          >
            <Image
              src="/public_images/escape.png"
              alt="Excel Escape Tools"
              width={1000}
              height={300}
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
      <section style={{ padding: '0 0 80px', textAlign: 'center' }}>
        <div className="container">
          <h1
            style={{
              fontSize: '3.5rem',
              fontWeight: '700',
              marginBottom: '24px',
            }}
          >
            Excel <span className="text-orange">Escape</span> Tools
          </h1>
          <p
            style={{
              fontSize: '1.5rem',
              color: '#94a3b8',
              maxWidth: '700px',
              margin: '0 auto 32px',
            }}
          >
            Coming in Episode 13
          </p>
          <p
            style={{
              fontSize: '1.125rem',
              color: '#cbd5e1',
              maxWidth: '600px',
              margin: '0 auto',
            }}
          >
            Practical automation tools built for real humans doing real work. No
            coding required.
          </p>
          <div
            style={{
              marginTop: '32px',
              display: 'flex',
              gap: '16px',
              justifyContent: 'center',
              flexWrap: 'wrap',
            }}
          >
            <CTAButton
              text="Join Inner Circle"
              onClick={() => {
                const element = document.getElementById('inner-circle-section')
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth', block: 'start' })
                }
              }}
              style={{
                background: 'linear-gradient(135deg, #3b82f6, #10b981)',
                border: 'none',
                padding: '14px 32px',
                borderRadius: '8px',
                fontWeight: '600',
                cursor: 'pointer',
                fontSize: '1rem',
                transition: 'all 0.2s ease',
                color: 'white',
              }}
            />
            <CTAButton
              text="Apply for Beta Access"
              onClick={() => setShowBetaAccessModal(true)}
              style={{
                background: 'linear-gradient(135deg, #fb923c, #a855f7)',
                border: 'none',
                padding: '14px 32px',
                borderRadius: '8px',
                fontWeight: '600',
                cursor: 'pointer',
                fontSize: '1rem',
                transition: 'all 0.2s ease',
                color: 'white',
              }}
            />
          </div>
        </div>
      </section>

      {/* Main Tools Section */}
      <section style={{ padding: '80px 0' }}>
        <div className="container">
          <h2
            style={{
              fontSize: '2.5rem',
              fontWeight: '700',
              marginBottom: '48px',
              textAlign: 'center',
            }}
          >
            What&apos;s <span className="text-red">Coming</span>
          </h2>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '32px',
              maxWidth: '1000px',
              margin: '0 auto',
            }}
          >
            {/* Excel Escape Toolkit */}
            <div
              className="coming-soon-card"
              style={{
                backgroundColor: '#1e293b',
                padding: '32px',
                borderRadius: '12px',
                border: '1px solid rgba(148, 163, 184, 0.1)',
                transition: 'all 0.3s ease',
                cursor: 'pointer',
                position: 'relative',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
                background:
                  'linear-gradient(180deg, #1e293b 0%, rgba(251, 146, 60, 0.05) 100%)',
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
              <div
                className="coming-soon-badge"
                style={{
                  background:
                    'linear-gradient(135deg, #fb923c 0%, #a855f7 100%)',
                  color: 'white',
                  border: 'none',
                  padding: '8px 16px',
                  borderRadius: '20px',
                  fontSize: '0.875rem',
                  fontWeight: '600',
                  display: 'inline-block',
                  marginBottom: '16px',
                }}
              >
                Episode 13 Launch
              </div>
              <h3
                style={{
                  fontSize: '1.5rem',
                  fontWeight: '600',
                  marginBottom: '12px',
                  color: '#f1f5f9',
                }}
              >
                Excel Escape Toolkit
              </h3>
              <p
                style={{
                  fontSize: '0.875rem',
                  color: '#fb923c',
                  marginBottom: '12px',
                  fontWeight: '500',
                  letterSpacing: '0.05em',
                }}
              >
                YOUR FIRST TASTE OF FREEDOM
              </p>
              <p
                style={{
                  color: '#94a3b8',
                  marginBottom: '24px',
                  lineHeight: '1.6',
                  flexGrow: 1,
                }}
              >
                5 standalone automation tools that eliminate your most painful
                manual Excel tasks. No installation required - perfect for
                enterprise environments.
              </p>
              <div
                style={{
                  backgroundColor: 'rgba(251, 146, 60, 0.1)',
                  borderRadius: '8px',
                  padding: '16px',
                  marginBottom: '24px',
                  border: '1px solid rgba(251, 146, 60, 0.2)',
                }}
              >
                <p
                  style={{
                    color: '#fb923c',
                    fontSize: '0.875rem',
                    marginBottom: '8px',
                    fontWeight: '600',
                  }}
                >
                  Included tools:
                </p>
                <ul
                  style={{
                    color: '#cbd5e1',
                    paddingLeft: '20px',
                    fontSize: '0.875rem',
                  }}
                >
                  <li>Data Deduplicator Pro</li>
                  <li>Format Fixer Supreme</li>
                  <li>Report Generator 3000</li>
                  <li>Email Extractor Plus</li>
                  <li>CSV Merge Master</li>
                </ul>
              </div>
              <p
                style={{
                  color: '#94a3b8',
                  fontSize: '0.875rem',
                  fontStyle: 'italic',
                  marginBottom: '24px',
                  textAlign: 'center',
                }}
              >
                Start here. Build confidence. Then level up.
              </p>
              <CTAButton
                text="Get Early Access"
                onClick={() => {
                  const element = document.getElementById('email-capture')
                  if (element) {
                    element.scrollIntoView({
                      behavior: 'smooth',
                      block: 'start',
                    })
                  }
                }}
                style={{
                  width: '100%',
                  marginTop: 'auto',
                  background: 'linear-gradient(135deg, #fb923c, #a855f7)',
                  border: 'none',
                  padding: '14px 32px',
                  borderRadius: '8px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  fontSize: '1rem',
                  transition: 'all 0.2s ease',
                  color: 'white',
                }}
              />
            </div>

            {/* Gentle Automation Audit */}
            <div
              className="coming-soon-card"
              style={{
                backgroundColor: '#1e293b',
                padding: '32px',
                borderRadius: '12px',
                border: '1px solid rgba(148, 163, 184, 0.1)',
                transition: 'all 0.3s ease',
                cursor: 'pointer',
                position: 'relative',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
                background:
                  'linear-gradient(180deg, #1e293b 0%, rgba(168, 85, 247, 0.05) 100%)',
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
                    'linear-gradient(135deg, #a855f7 0%, #8b5cf6 100%)',
                }}
              ></div>
              <div
                className="coming-soon-badge"
                style={{
                  background:
                    'linear-gradient(135deg, #a855f7 0%, #8b5cf6 100%)',
                  color: 'white',
                  border: 'none',
                  padding: '8px 16px',
                  borderRadius: '20px',
                  fontSize: '0.875rem',
                  fontWeight: '600',
                  display: 'inline-block',
                  marginBottom: '16px',
                }}
              >
                Stories in Episodes 4-13
              </div>
              <h3
                style={{
                  fontSize: '1.5rem',
                  fontWeight: '600',
                  marginBottom: '12px',
                  color: '#f1f5f9',
                }}
              >
                The Gentle Automation Audit
              </h3>
              <p
                style={{
                  fontSize: '0.875rem',
                  color: '#a855f7',
                  marginBottom: '12px',
                  fontWeight: '500',
                  letterSpacing: '0.05em',
                }}
              >
                COMPASSIONATE TRANSFORMATION
              </p>
              <p
                style={{
                  color: '#94a3b8',
                  marginBottom: '24px',
                  lineHeight: '1.6',
                  flexGrow: 1,
                }}
              >
                Discover where automation could create breathing room in your
                work. A compassionate assessment tool that meets you where you
                are.
              </p>
              <div
                style={{
                  backgroundColor: 'rgba(168, 85, 247, 0.1)',
                  borderRadius: '8px',
                  padding: '16px',
                  marginBottom: '24px',
                  border: '1px solid rgba(168, 85, 247, 0.2)',
                }}
              >
                <p
                  style={{
                    color: '#a855f7',
                    fontSize: '0.875rem',
                    marginBottom: '8px',
                    fontWeight: '600',
                  }}
                >
                  What you&apos;ll discover:
                </p>
                <ul
                  style={{
                    color: '#cbd5e1',
                    paddingLeft: '20px',
                    fontSize: '0.875rem',
                  }}
                >
                  <li>Time tracking worksheet</li>
                  <li>Pain point identifier</li>
                  <li>Quick win finder</li>
                  <li>ROI calculator</li>
                  <li>Implementation roadmap</li>
                </ul>
              </div>
              <p
                style={{
                  color: '#94a3b8',
                  fontSize: '0.875rem',
                  fontStyle: 'italic',
                  marginBottom: '24px',
                  textAlign: 'center',
                }}
              >
                No judgment. Just clarity and next steps.
              </p>
            </div>

            {/* System Whisperer's Toolkit */}
            <div
              className="coming-soon-card"
              style={{
                backgroundColor: '#1e293b',
                padding: '32px',
                borderRadius: '12px',
                border: '1px solid rgba(148, 163, 184, 0.1)',
                transition: 'all 0.3s ease',
                cursor: 'pointer',
                position: 'relative',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
                background:
                  'linear-gradient(180deg, #1e293b 0%, rgba(16, 185, 129, 0.05) 100%)',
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
                    'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                }}
              ></div>
              <div
                className="coming-soon-badge"
                style={{
                  background:
                    'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                  color: 'white',
                  border: 'none',
                  padding: '8px 16px',
                  borderRadius: '20px',
                  fontSize: '0.875rem',
                  fontWeight: '600',
                  display: 'inline-block',
                  marginBottom: '16px',
                }}
              >
                Advanced Track
              </div>
              <h3
                style={{
                  fontSize: '1.5rem',
                  fontWeight: '600',
                  marginBottom: '12px',
                  color: '#f1f5f9',
                }}
              >
                System Whisperer&apos;s Toolkit
              </h3>
              <p
                style={{
                  fontSize: '0.875rem',
                  color: '#10b981',
                  marginBottom: '12px',
                  fontWeight: '500',
                  letterSpacing: '0.05em',
                }}
              >
                MASTER THE MACHINE
              </p>
              <p
                style={{
                  color: '#94a3b8',
                  marginBottom: '24px',
                  lineHeight: '1.6',
                  flexGrow: 1,
                }}
              >
                For those ready to go deeper. Advanced automation patterns and
                integration strategies for the ambitious builder.
              </p>
              <div
                style={{
                  backgroundColor: 'rgba(16, 185, 129, 0.1)',
                  borderRadius: '8px',
                  padding: '16px',
                  marginBottom: '24px',
                  border: '1px solid rgba(16, 185, 129, 0.2)',
                }}
              >
                <p
                  style={{
                    color: '#10b981',
                    fontSize: '0.875rem',
                    marginBottom: '8px',
                    fontWeight: '600',
                  }}
                >
                  Advanced modules:
                </p>
                <ul
                  style={{
                    color: '#cbd5e1',
                    paddingLeft: '20px',
                    fontSize: '0.875rem',
                  }}
                >
                  <li>API integration templates</li>
                  <li>Workflow design patterns</li>
                  <li>Error handling frameworks</li>
                  <li>Testing strategies</li>
                  <li>Scale-up blueprints</li>
                </ul>
              </div>
              <p
                style={{
                  color: '#94a3b8',
                  fontSize: '0.875rem',
                  fontStyle: 'italic',
                  marginBottom: '24px',
                  textAlign: 'center',
                }}
              >
                Graduate from user to architect.
              </p>
            </div>

            {/* IdeaDeck - The Next Evolution */}
            <div
              className="coming-soon-card"
              style={{
                backgroundColor: '#1e293b',
                padding: '32px',
                borderRadius: '12px',
                border: '1px solid rgba(148, 163, 184, 0.1)',
                transition: 'all 0.3s ease',
                cursor: 'pointer',
                position: 'relative',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
                background:
                  'linear-gradient(180deg, #1e293b 0%, rgba(59, 130, 246, 0.05) 100%)',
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
                    'linear-gradient(135deg, #3b82f6 0%, #10b981 50%, #f59e0b 100%)',
                }}
              ></div>
              <div
                className="coming-soon-badge"
                style={{
                  background:
                    'linear-gradient(135deg, #3b82f6 0%, #10b981 100%)',
                  color: 'white',
                  border: 'none',
                  padding: '8px 16px',
                  borderRadius: '20px',
                  fontSize: '0.875rem',
                  fontWeight: '600',
                  display: 'inline-block',
                  marginBottom: '16px',
                }}
              >
                Coming 2025
              </div>
              <h3
                style={{
                  fontSize: '1.5rem',
                  fontWeight: '600',
                  marginBottom: '12px',
                  color: '#f1f5f9',
                }}
              >
                IdeaDeck
              </h3>
              <p
                style={{
                  fontSize: '0.875rem',
                  color: '#60a5fa',
                  marginBottom: '12px',
                  fontWeight: '500',
                  letterSpacing: '0.05em',
                }}
              >
                THE FUTURE OF AI COLLABORATION
              </p>
              <p
                style={{
                  color: '#94a3b8',
                  marginBottom: '24px',
                  lineHeight: '1.6',
                  flexGrow: 1,
                }}
              >
                What happens when you&apos;re ready to go beyond automation? When you
                want to orchestrate entire AI workflows like a conductor leads a
                symphony? IdeaDeck is where Excel escapees become AI captains.
              </p>
              <div
                style={{
                  backgroundColor: 'rgba(59, 130, 246, 0.1)',
                  borderRadius: '8px',
                  padding: '16px',
                  marginBottom: '24px',
                  border: '1px solid rgba(59, 130, 246, 0.2)',
                }}
              >
                <p
                  style={{
                    color: '#60a5fa',
                    fontSize: '0.875rem',
                    marginBottom: '8px',
                    fontWeight: '600',
                  }}
                >
                  Early hints from beta users:
                </p>
                <ul
                  style={{
                    color: '#cbd5e1',
                    paddingLeft: '20px',
                    fontSize: '0.875rem',
                  }}
                >
                  <li>
                    &quot;It&apos;s like having a team of AI assistants that actually work
                    together&quot;
                  </li>
                  <li>&quot;Finally, a system that thinks the way I think&quot;</li>
                  <li>
                    &quot;This changes everything about how I approach complex
                    projects&quot;
                  </li>
                </ul>
              </div>
              <p
                style={{
                  color: '#94a3b8',
                  fontSize: '0.875rem',
                  fontStyle: 'italic',
                  marginBottom: '24px',
                  textAlign: 'center',
                }}
              >
                Master the escape first. The deck awaits those who are ready.
              </p>
            </div>

            {/* DeckFlow - Multi-Agent for Knowledge Workers */}
            <div
              className="coming-soon-card"
              style={{
                backgroundColor: '#1e293b',
                padding: '32px',
                borderRadius: '12px',
                border: '1px solid rgba(148, 163, 184, 0.1)',
                transition: 'all 0.3s ease',
                cursor: 'pointer',
                position: 'relative',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
                background:
                  'linear-gradient(180deg, #1e293b 0%, rgba(236, 72, 153, 0.05) 100%)',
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
                    'linear-gradient(135deg, #ec4899 0%, #db2777 50%, #be185d 100%)',
                }}
              ></div>
              <div
                className="coming-soon-badge"
                style={{
                  background:
                    'linear-gradient(135deg, #ec4899 0%, #db2777 100%)',
                  color: 'white',
                  border: 'none',
                  padding: '8px 16px',
                  borderRadius: '20px',
                  fontSize: '0.875rem',
                  fontWeight: '600',
                  display: 'inline-block',
                  marginBottom: '16px',
                }}
              >
                Coming 2026
              </div>
              <h3
                style={{
                  fontSize: '1.5rem',
                  fontWeight: '600',
                  marginBottom: '12px',
                  color: '#f1f5f9',
                }}
              >
                DeckFlow
              </h3>
              <p
                style={{
                  fontSize: '0.875rem',
                  color: '#ec4899',
                  marginBottom: '12px',
                  fontWeight: '500',
                  letterSpacing: '0.05em',
                }}
              >
                MULTI-AGENT ORCHESTRATION
              </p>
              <p
                style={{
                  color: '#94a3b8',
                  marginBottom: '24px',
                  lineHeight: '1.6',
                  flexGrow: 1,
                }}
              >
                The next evolution for knowledge workers. Command a fleet of
                specialized AI agents that work together seamlessly. DeckFlow
                transforms complex workflows into symphonies of automated
                intelligence.
              </p>
              <div
                style={{
                  backgroundColor: 'rgba(236, 72, 153, 0.1)',
                  borderRadius: '8px',
                  padding: '16px',
                  marginBottom: '24px',
                  border: '1px solid rgba(236, 72, 153, 0.2)',
                }}
              >
                <p
                  style={{
                    color: '#ec4899',
                    fontSize: '0.875rem',
                    marginBottom: '8px',
                    fontWeight: '600',
                  }}
                >
                  Early vision includes:
                </p>
                <ul
                  style={{
                    color: '#cbd5e1',
                    paddingLeft: '20px',
                    fontSize: '0.875rem',
                  }}
                >
                  <li>&quot;Research teams that never sleep&quot;</li>
                  <li>&quot;Report generation on autopilot&quot;</li>
                  <li>&quot;Cross-functional project coordination&quot;</li>
                </ul>
              </div>
              <p
                style={{
                  color: '#94a3b8',
                  fontSize: '0.875rem',
                  fontStyle: 'italic',
                  marginBottom: '24px',
                  textAlign: 'center',
                }}
              >
                Where IdeaDeck meets enterprise scale.
              </p>
            </div>

            {/* Silex - Small Business Solution */}
            <div
              className="coming-soon-card"
              style={{
                backgroundColor: '#1e293b',
                padding: '32px',
                borderRadius: '12px',
                border: '1px solid rgba(148, 163, 184, 0.1)',
                transition: 'all 0.3s ease',
                cursor: 'pointer',
                position: 'relative',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
                background:
                  'linear-gradient(180deg, #1e293b 0%, rgba(245, 158, 11, 0.05) 100%)',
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
                    'linear-gradient(135deg, #f59e0b 0%, #d97706 50%, #b45309 100%)',
                }}
              ></div>
              <div
                className="coming-soon-badge"
                style={{
                  background:
                    'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
                  color: 'white',
                  border: 'none',
                  padding: '8px 16px',
                  borderRadius: '20px',
                  fontSize: '0.875rem',
                  fontWeight: '600',
                  display: 'inline-block',
                  marginBottom: '16px',
                }}
              >
                Coming 2026
              </div>
              <h3
                style={{
                  fontSize: '1.5rem',
                  fontWeight: '600',
                  marginBottom: '12px',
                  color: '#f1f5f9',
                }}
              >
                Silex
              </h3>
              <p
                style={{
                  fontSize: '0.875rem',
                  color: '#f59e0b',
                  marginBottom: '12px',
                  fontWeight: '500',
                  letterSpacing: '0.05em',
                }}
              >
                SMALL BUSINESS REVOLUTION
              </p>
              <p
                style={{
                  color: '#94a3b8',
                  marginBottom: '24px',
                  lineHeight: '1.6',
                  flexGrow: 1,
                }}
              >
                The complete multi-agent platform designed for small businesses.
                From customer service to bookkeeping, marketing to operations -
                Silex gives small teams the power of enterprise automation.
              </p>
              <div
                style={{
                  backgroundColor: 'rgba(245, 158, 11, 0.1)',
                  borderRadius: '8px',
                  padding: '16px',
                  marginBottom: '24px',
                  border: '1px solid rgba(245, 158, 11, 0.2)',
                }}
              >
                <p
                  style={{
                    color: '#f59e0b',
                    fontSize: '0.875rem',
                    marginBottom: '8px',
                    fontWeight: '600',
                  }}
                >
                  Built for real businesses:
                </p>
                <ul
                  style={{
                    color: '#cbd5e1',
                    paddingLeft: '20px',
                    fontSize: '0.875rem',
                  }}
                >
                  <li>&quot;AI employees that understand your business&quot;</li>
                  <li>&quot;Automated workflows that scale with you&quot;</li>
                  <li>&quot;Enterprise power, small business friendly&quot;</li>
                </ul>
              </div>
              <p
                style={{
                  color: '#94a3b8',
                  fontSize: '0.875rem',
                  fontStyle: 'italic',
                  marginBottom: '24px',
                  textAlign: 'center',
                }}
              >
                Big business automation for the little guys.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Preview Section */}
      <section
        style={{ padding: '80px 0', backgroundColor: 'rgba(30, 41, 59, 0.3)' }}
      >
        <div className="container">
          <h2
            style={{
              fontSize: '2.5rem',
              fontWeight: '700',
              marginBottom: '48px',
              textAlign: 'center',
            }}
          >
            Why These <span className="text-orange">Tools</span>?
          </h2>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr 1fr',
              gap: '32px',
              maxWidth: '900px',
              margin: '0 auto',
            }}
          >
            <div
              style={{
                textAlign: 'center',
              }}
            >
              <div
                style={{
                  width: '80px',
                  height: '80px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #fb923c, #ef4444)',
                  margin: '0 auto 16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '2rem',
                }}
              ></div>
              <h3
                style={{
                  fontSize: '1.25rem',
                  fontWeight: '600',
                  marginBottom: '8px',
                }}
              >
                Built for Reality
              </h3>
              <p style={{ color: '#94a3b8' }}>
                Created from real pain points shared by real knowledge workers
              </p>
            </div>

            <div style={{ textAlign: 'center' }}>
              <div
                style={{
                  width: '80px',
                  height: '80px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
                  margin: '0 auto 16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '2rem',
                }}
              ></div>
              <h3
                style={{
                  fontSize: '1.25rem',
                  fontWeight: '600',
                  marginBottom: '8px',
                }}
              >
                Zero to Hero Fast
              </h3>
              <p style={{ color: '#94a3b8' }}>
                Start seeing results in minutes, not months
              </p>
            </div>

            <div style={{ textAlign: 'center' }}>
              <div
                style={{
                  width: '80px',
                  height: '80px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #10b981, #3b82f6)',
                  margin: '0 auto 16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '2rem',
                }}
              ></div>
              <h3
                style={{
                  fontSize: '1.25rem',
                  fontWeight: '600',
                  marginBottom: '8px',
                }}
              >
                Enterprise Ready
              </h3>
              <p style={{ color: '#94a3b8' }}>
                Works within your existing security constraints
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Inner Circle Section - NEW */}
      <section
        id="inner-circle-section"
        style={{ padding: '80px 0', backgroundColor: 'rgba(30, 41, 59, 0.5)' }}
      >
        <div className="container" style={{ maxWidth: '1000px' }}>
          <div
            style={{
              backgroundColor: '#1e293b',
              padding: '64px',
              borderRadius: '12px',
              textAlign: 'center',
              position: 'relative',
              overflow: 'hidden',
              border: '2px solid rgba(59, 130, 246, 0.3)',
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '6px',
                background:
                  'linear-gradient(135deg, #3b82f6 0%, #10b981 50%, #fbbf24 100%)',
              }}
            ></div>

            <div
              style={{
                width: '100px',
                height: '100px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #3b82f6, #10b981)',
                margin: '0 auto 24px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '3rem',
                boxShadow: '0 10px 30px rgba(59, 130, 246, 0.3)',
              }}
            ></div>

            <h2
              style={{
                fontSize: '3rem',
                fontWeight: '700',
                marginBottom: '16px',
              }}
            >
              The Excel Hell{' '}
              <span
                style={{
                  background: 'linear-gradient(135deg, #3b82f6, #10b981)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Inner Circle
              </span>
            </h2>
            <p
              style={{
                fontSize: '1.25rem',
                color: '#cbd5e1',
                marginBottom: '32px',
                maxWidth: '700px',
                margin: '0 auto 32px',
              }}
            >
              For the rebels ready to lead the automation revolution
            </p>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                gap: '32px',
                marginBottom: '48px',
                maxWidth: '900px',
                margin: '0 auto 48px',
              }}
            >
              <div
                style={{
                  backgroundColor: 'rgba(59, 130, 246, 0.1)',
                  padding: '24px',
                  borderRadius: '8px',
                  border: '1px solid rgba(59, 130, 246, 0.2)',
                }}
              >
                <div style={{ fontSize: '2rem', marginBottom: '8px' }}></div>
                <h3
                  style={{
                    fontSize: '1.125rem',
                    fontWeight: '600',
                    marginBottom: '8px',
                    color: '#60a5fa',
                  }}
                >
                  Early Access
                </h3>
                <p style={{ color: '#94a3b8', fontSize: '0.875rem' }}>
                  Get new tools months before public release
                </p>
              </div>

              <div
                style={{
                  backgroundColor: 'rgba(16, 185, 129, 0.1)',
                  padding: '24px',
                  borderRadius: '8px',
                  border: '1px solid rgba(16, 185, 129, 0.2)',
                }}
              >
                <div style={{ fontSize: '2rem', marginBottom: '8px' }}></div>
                <h3
                  style={{
                    fontSize: '1.125rem',
                    fontWeight: '600',
                    marginBottom: '8px',
                    color: '#10b981',
                  }}
                >
                  AI Team Tools
                </h3>
                <p style={{ color: '#94a3b8', fontSize: '0.875rem' }}>
                  Supervisor, Observer, and Router agents (2026)
                </p>
              </div>

              <div
                style={{
                  backgroundColor: 'rgba(251, 191, 36, 0.1)',
                  padding: '24px',
                  borderRadius: '8px',
                  border: '1px solid rgba(251, 191, 36, 0.2)',
                }}
              >
                <div style={{ fontSize: '2rem', marginBottom: '8px' }}></div>
                <h3
                  style={{
                    fontSize: '1.125rem',
                    fontWeight: '600',
                    marginBottom: '8px',
                    color: '#fbbf24',
                  }}
                >
                  Direct Support
                </h3>
                <p style={{ color: '#94a3b8', fontSize: '0.875rem' }}>
                  Private community + monthly Q&A with Marta
                </p>
              </div>
            </div>

            <div
              style={{
                backgroundColor: 'rgba(59, 130, 246, 0.05)',
                borderRadius: '12px',
                padding: '32px',
                marginBottom: '32px',
                border: '1px solid rgba(59, 130, 246, 0.1)',
              }}
            >
              <p
                style={{
                  fontSize: '1.125rem',
                  color: '#e2e8f0',
                  marginBottom: '24px',
                  fontStyle: 'italic',
                }}
              >
                &quot;The Inner Circle is where Excel rebels become automation
                architects. This is for those ready to build AI teams,
                orchestrate complex workflows, and lead the revolution in their
                organizations.&quot;
              </p>
              <p style={{ color: '#94a3b8', fontSize: '0.875rem' }}>
                — Marta, Founder
              </p>
            </div>

            <EmailCaptureSpecial
              type="inner-circle"
              title="Join the Inner Circle Waitlist"
              description="Be the first to know when membership opens. Limited spots available."
              buttonText="Reserve My Spot →"
              style={{
                maxWidth: '600px',
                margin: '0 auto',
                background:
                  'linear-gradient(135deg, #3b82f6 0%, #10b981 50%, #fbbf24 100%)',
              }}
            />

            <p
              style={{
                color: '#64748b',
                fontSize: '0.875rem',
                marginTop: '32px',
                fontStyle: 'italic',
              }}
            >
              Inner Circle membership opening 2026. Join the waitlist to secure
              your spot.
            </p>
          </div>
        </div>
      </section>

      {/* Beta Tester Section */}
      <section style={{ padding: '80px 0' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <div
            style={{
              backgroundColor: '#1e293b',
              padding: '48px',
              borderRadius: '12px',
              textAlign: 'center',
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
                background: 'linear-gradient(135deg, #fb923c 0%, #a855f7 100%)',
              }}
            ></div>

            <h2
              style={{
                fontSize: '2rem',
                fontWeight: '700',
                marginBottom: '16px',
              }}
            >
              Become a Beta Tester
            </h2>
            <p
              style={{
                fontSize: '1.125rem',
                color: '#cbd5e1',
                marginBottom: '32px',
              }}
            >
              Get early access to tools as they&apos;re developed. Your feedback
              shapes what we build.
            </p>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr 1fr',
                gap: '24px',
                marginBottom: '32px',
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: '2rem',
                    fontWeight: '700',
                    color: '#fb923c',
                  }}
                >
                  50%
                </div>
                <p style={{ color: '#94a3b8' }}>Discount for Beta Testers</p>
              </div>
              <div>
                <div
                  style={{
                    fontSize: '2rem',
                    fontWeight: '700',
                    color: '#a855f7',
                  }}
                >
                  Direct
                </div>
                <p style={{ color: '#94a3b8' }}>Access to Marta</p>
              </div>
              <div>
                <div
                  style={{
                    fontSize: '2rem',
                    fontWeight: '700',
                    color: '#3b82f6',
                  }}
                >
                  Lifetime
                </div>
                <p style={{ color: '#94a3b8' }}>Updates &amp; Support</p>
              </div>
            </div>

            <button
              onClick={() => setShowBetaAccessModal(true)}
              className="btn-primary"
              style={{
                fontSize: '1.125rem',
                padding: '16px 32px',
                background: 'linear-gradient(135deg, #fb923c, #a855f7)',
                border: 'none',
                borderRadius: '8px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                color: 'white',
              }}
            >
              Apply for Beta Access
            </button>
          </div>
        </div>
      </section>

      {/* Beta Access Modal with Green Gradient */}
      {showBetaAccessModal && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: '20px',
          }}
        >
          <div
            style={{
              position: 'relative',
              maxWidth: '600px',
              width: '100%',
            }}
          >
            <button
              onClick={() => setShowBetaAccessModal(false)}
              style={{
                position: 'absolute',
                top: '-40px',
                right: '0',
                background: 'none',
                border: 'none',
                color: 'white',
                fontSize: '2rem',
                cursor: 'pointer',
                padding: '0',
                width: '40px',
                height: '40px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              ×
            </button>
            <EmailCaptureSpecial
              type="beta-access"
              title="Apply for Beta Access"
              description="Be among the first to test new tools. Get 50% off + direct access to Marta."
              buttonText="Apply Now →"
              style={{
                maxWidth: '600px',
                margin: '0 auto',
                background:
                  'linear-gradient(135deg, #3b82f6 0%, #10b981 50%, #fbbf24 100%)',
              }}
            />
          </div>
        </div>
      )}
    </main>
  )
}
