'use client'

import EmailCapture from '@/components/EmailCapture'
import Link from 'next/link'
import CTAButton from '@/components/CTAButton'
import Image from 'next/image'

export default function Home() {
  return (
    <main>
      {/* Hero Image Banner */}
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
              src="/public_images/hero_image_banner.png"
              alt="Excel Hell to AI Captain Journey"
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
      <section
        className="hero-section"
        style={{ paddingTop: '0', paddingBottom: '80px' }}
      >
        <div className="container">
          <h1 className="hero-title">
            From <span className="text-red">Excel Hell</span> to
            <br />
            <span className="text-orange">AI Captain</span>
          </h1>
          <p
            style={{
              fontSize: '1.25rem',
              marginBottom: '32px',
              color: '#94a3b8',
              maxWidth: '800px',
              margin: '0 auto 32px',
            }}
          >
            Join Marta and AI companion Ideon on a 10-episode journey that
            transforms you from spreadsheet prisoner to automation architect.
            Build your own solutions with AI that feels like art, not plumbing.
          </p>

          {/* NEW: Your Transformation Journey Card */}
          <div
            style={{
              backgroundColor: 'rgba(30, 41, 59, 0.5)',
              border: '1px solid rgba(148, 163, 184, 0.1)',
              padding: '32px',
              borderRadius: '12px',
              marginBottom: '40px',
              maxWidth: '800px',
              margin: '0 auto 40px',
            }}
          >
            <h3
              style={{
                fontSize: '1.25rem',
                fontWeight: '600',
                marginBottom: '24px',
                color: '#e2e8f0',
                textAlign: 'center',
              }}
            >
              Your Transformation Journey
            </h3>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr 1fr',
                gap: '24px',
                textAlign: 'center',
              }}
            >
              <div>
                <h4
                  style={{
                    color: '#fb923c',
                    marginBottom: '8px',
                    fontSize: '1.1rem',
                  }}
                >
                  Episodes 1-3
                </h4>
                <p style={{ color: '#94a3b8', fontSize: '0.875rem' }}>
                  Escape Excel Hell with local automation
                </p>
              </div>
              <div>
                <h4
                  style={{
                    color: '#a855f7',
                    marginBottom: '8px',
                    fontSize: '1.1rem',
                  }}
                >
                  Episodes 4-7
                </h4>
                <p style={{ color: '#94a3b8', fontSize: '0.875rem' }}>
                  Master AI collaboration methodology
                </p>
              </div>
              <div>
                <h4
                  style={{
                    color: '#3b82f6',
                    marginBottom: '8px',
                    fontSize: '1.1rem',
                  }}
                >
                  Episodes 8-10
                </h4>
                <p style={{ color: '#94a3b8', fontSize: '0.875rem' }}>
                  Build AI infrastructure with IdeaDeck
                </p>
              </div>
            </div>
          </div>

          {/* Email Capture */}
          <EmailCapture />
        </div>
      </section>

      {/* Lead Magnets Section - Updated Content */}
      <section
        style={{ padding: '80px 0', backgroundColor: 'rgba(15, 23, 42, 0.5)' }}
      >
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <h2
              style={{
                fontSize: '2.5rem',
                fontWeight: '700',
                marginBottom: '16px',
              }}
            >
              Build Your Way to <span className="text-orange">Freedom</span>
            </h2>
            <p style={{ fontSize: '1.25rem', color: '#94a3b8' }}>
              Real tools, real transformation, real results. Here&apos;s what you&apos;ll
              create on this journey.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '32px',
              maxWidth: '1000px',
              margin: '0 auto',
            }}
          >
            {/* Excel Hell Recovery Toolkit Card - Updated */}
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
                    'linear-gradient(135deg, #fb923c 0%, #ef4444 100%)',
                }}
              ></div>
              <div className="coming-soon-badge badge-orange">
                Episode 3 Launch
              </div>
              <h3
                style={{
                  fontSize: '1.5rem',
                  fontWeight: '600',
                  marginBottom: '12px',
                  color: '#f1f5f9',
                }}
              >
                Excel Hell Recovery Toolkit
              </h3>
              <p
                style={{
                  color: '#94a3b8',
                  marginBottom: '24px',
                  lineHeight: '1.6',
                  flexGrow: 1,
                }}
              >
                Local automation that saves 10+ hours weekly. No cloud, no IT
                approval, just freedom from manual drudgery. Perfect for
                enterprise environments.
              </p>
              <CTAButton
                text="Join Early Access"
                style={{ width: '100%', marginTop: 'auto' }}
              />
            </div>

            {/* AI Collaboration Course Card - Updated */}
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
                    'linear-gradient(135deg, #a855f7 0%, #7c3aed 100%)',
                }}
              ></div>
              <div className="coming-soon-badge badge-purple">
                Episode 7 Reveal
              </div>
              <h3
                style={{
                  fontSize: '1.5rem',
                  fontWeight: '600',
                  marginBottom: '12px',
                  color: '#f1f5f9',
                }}
              >
                AI Collaboration Mastery
              </h3>
              <p
                style={{
                  color: '#94a3b8',
                  marginBottom: '24px',
                  lineHeight: '1.6',
                  flexGrow: 1,
                }}
              >
                The complete methodology for transforming from Excel prisoner to
                AI captain. Learn gentle automation that enhances your
                intelligence, not replaces it.
              </p>
              <CTAButton
                text="Get Course Updates"
                style={{ width: '100%', marginTop: 'auto' }}
              />
            </div>

            {/* IdeaDeck Card - New */}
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
                    'linear-gradient(135deg, #3b82f6 0%, #06b6d4 100%)',
                }}
              ></div>
              <div className="coming-soon-badge badge-green">
                Episode 10 Launch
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
                  color: '#94a3b8',
                  marginBottom: '24px',
                  lineHeight: '1.6',
                  flexGrow: 1,
                }}
              >
                The intelligent layer between you and AI. Never lose context
                again. Every conversation builds toward something bigger. Let
                your ideas catch the wind.
              </p>
              <CTAButton
                text="Join Beta Waitlist"
                style={{ width: '100%', marginTop: 'auto' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Podcast Section - Updated */}
      <section
        style={{ padding: '80px 0', backgroundColor: 'rgba(30, 41, 59, 0.3)' }}
      >
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <h2
              style={{
                fontSize: '2.5rem',
                fontWeight: '700',
                marginBottom: '16px',
              }}
            >
              Escape from <span className="text-orange">Excel Hell</span>{' '}
              Podcast
            </h2>
            <p style={{ fontSize: '1.25rem', color: '#94a3b8' }}>
              10 episodes. One transformation. Your journey from manual drudgery
              to AI mastery.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '32px',
              maxWidth: '600px',
              margin: '0 auto 48px',
            }}
          >
            {/* Marta Card with Image */}
            <Link href="/about" style={{ textDecoration: 'none' }}>
              <div
                style={{
                  backgroundColor: '#1e293b',
                  padding: '24px',
                  borderRadius: '12px',
                  textAlign: 'center',
                  position: 'relative',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                }}
                className="guide-card"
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

                {/* Marta's Image */}
                <div
                  style={{
                    width: '80px',
                    height: '80px',
                    borderRadius: '50%',
                    margin: '0 auto 16px',
                    overflow: 'hidden',
                    border: '2px solid rgba(251, 146, 60, 0.3)',
                    backgroundColor: '#1e293b',
                  }}
                >
                  <img
                    src="/public_images/marta.png"
                    alt="Marta - Your Human Captain"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                    }}
                  />
                </div>

                <h3
                  style={{
                    fontSize: '1.25rem',
                    fontWeight: '600',
                    marginBottom: '8px',
                    color: '#f1f5f9',
                  }}
                >
                  Marta
                </h3>
                <p
                  style={{
                    color: '#94a3b8',
                    fontSize: '0.875rem',
                    marginBottom: '16px',
                  }}
                >
                  Your Human Captain
                </p>
                <span
                  className="btn-primary"
                  style={{ fontSize: '0.875rem', padding: '8px 16px' }}
                >
                  Meet Marta →
                </span>
              </div>
            </Link>

            {/* Ideon Card with Image */}
            <Link href="/ideon" style={{ textDecoration: 'none' }}>
              <div
                style={{
                  backgroundColor: '#1e293b',
                  padding: '24px',
                  borderRadius: '12px',
                  textAlign: 'center',
                  position: 'relative',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                }}
                className="guide-card"
              >
                <div
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '4px',
                    background:
                      'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
                  }}
                ></div>

                {/* Ideon's Image */}
                <div
                  style={{
                    width: '80px',
                    height: '80px',
                    borderRadius: '50%',
                    margin: '0 auto 16px',
                    overflow: 'hidden',
                    border: '2px solid rgba(59, 130, 246, 0.3)',
                    backgroundColor: '#0f172a',
                  }}
                >
                  <img
                    src="/public_images/meet_ideon.png"
                    alt="Ideon - AI First Mate"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                    }}
                  />
                </div>

                <h3
                  style={{
                    fontSize: '1.25rem',
                    fontWeight: '600',
                    marginBottom: '8px',
                    color: '#f1f5f9',
                  }}
                >
                  Ideon
                </h3>
                <p
                  style={{
                    color: '#94a3b8',
                    fontSize: '0.875rem',
                    marginBottom: '16px',
                  }}
                >
                  AI First Mate
                </p>
                <span
                  className="btn-primary"
                  style={{ fontSize: '0.875rem', padding: '8px 16px' }}
                >
                  Meet Ideon →
                </span>
              </div>
            </Link>
          </div>

          <div style={{ textAlign: 'center' }}>
            <h3
              style={{
                fontSize: '1.5rem',
                fontWeight: '600',
                marginBottom: '16px',
              }}
            >
              Episode 1 Launching Soon: &quot;The AI Memory Hole&quot;
            </h3>
            <p style={{ color: '#94a3b8', marginBottom: '24px' }}>
              Why your brilliant AI conversations disappear into the void, and
              what we&apos;re building to fix it.
            </p>
            <CTAButton text="Get Notified When We Launch" />
          </div>
        </div>
      </section>

      {/* About Section - Updated */}
      <section style={{ padding: '80px 0' }}>
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '64px',
              alignItems: 'center',
            }}
          >
            <div>
              <h2
                style={{
                  fontSize: '2.5rem',
                  fontWeight: '700',
                  marginBottom: '24px',
                }}
              >
                Why <span className="text-orange">Gentle Automation</span>?
              </h2>
              <p
                style={{
                  fontSize: '1.125rem',
                  color: '#94a3b8',
                  marginBottom: '20px',
                }}
              >
                After 15 years in the trenches of broken workflows and shadow
                systems, I discovered that automation should feel like art, not
                like plumbing.
              </p>
              <p
                style={{
                  fontSize: '1.125rem',
                  color: '#94a3b8',
                  marginBottom: '20px',
                }}
              >
                This isn&apos;t about replacing humans with robots. It&apos;s about
                building systems that amplify your intelligence and free your
                creativity.
              </p>
              <p
                style={{
                  fontSize: '1.125rem',
                  color: '#94a3b8',
                  marginBottom: '32px',
                }}
              >
                Join me and Ideon as we build the tools and teach the
                methodology that transforms knowledge workers from victims to
                architects.
              </p>
              <Link href="/about" className="btn-primary">
                Read Our Full Story →
              </Link>
            </div>
            <div
              style={{
                backgroundColor: '#1e293b',
                padding: '48px',
                borderRadius: '12px',
                textAlign: 'center',
              }}
            >
              <Image
                src="/public_images/gentle_automation_icon.png"
                alt="Gentle Automation"
                width={96}
                height={96}
                style={{ marginBottom: '24px' }}
              />
              <h3
                style={{
                  fontSize: '1.5rem',
                  fontWeight: '600',
                  marginBottom: '16px',
                }}
              >
                Let Your Ideas Catch the Wind
              </h3>
              <p style={{ color: '#94a3b8' }}>
                Chart your course from Excel prisoner to AI captain
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section - Updated */}
      <section
        style={{
          padding: '80px 0',
          backgroundColor: 'rgba(251, 146, 60, 0.1)',
        }}
      >
        <div className="container" style={{ textAlign: 'center' }}>
          <h2
            style={{
              fontSize: '3rem',
              fontWeight: '700',
              marginBottom: '24px',
            }}
          >
            Ready to <span className="text-red">Set Sail</span>?
          </h2>
          <p
            style={{
              fontSize: '1.25rem',
              color: '#94a3b8',
              marginBottom: '32px',
              maxWidth: '600px',
              margin: '0 auto 32px',
            }}
          >
            Episode 1 launches soon. Join thousands escaping Excel Hell and
            building their way to freedom with AI.
          </p>
          <CTAButton
            text="Start Your Journey →"
            style={{ fontSize: '1.25rem', padding: '16px 32px' }}
          />
        </div>
      </section>
      <style jsx>{`
        .guide-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 25px rgba(251, 146, 60, 0.3);
          border: 1px solid #fb923c !important;
        }
      `}</style>
    </main>
  )
}
