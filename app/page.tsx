'use client'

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
              alt="Excel Hell to Automation Freedom"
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
            Escape <span className="text-red">Excel Hell</span>.<br />
            Reclaim Your <span className="text-orange">Creativity</span>.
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
            Join the revolution where AI handles the grunt work, and knowledge
            workers build the solutions they actually need. Follow our
            13-episode podcast journey from Excel Hell to automation freedom.
          </p>

          {/* Pain Point Callout */}
          <div
            style={{
              backgroundColor: 'rgba(30, 41, 59, 0.5)',
              border: '1px solid rgba(148, 163, 184, 0.1)',
              padding: '32px',
              borderRadius: '12px',
              marginBottom: '40px',
              maxWidth: '600px',
              margin: '0 auto 40px',
            }}
          >
            <h3
              style={{
                fontSize: '1.25rem',
                fontWeight: '600',
                marginBottom: '16px',
                color: '#e2e8f0',
              }}
            >
              You know the drill:
            </h3>
            <div style={{ textAlign: 'left', marginBottom: '24px' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  marginBottom: '8px',
                  color: '#94a3b8',
                }}
              >
                <span style={{ color: '#ef4444', marginRight: '12px' }}>→</span>
                <span>Copy data from System A to Excel</span>
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  marginBottom: '8px',
                  color: '#94a3b8',
                }}
              >
                <span style={{ color: '#ef4444', marginRight: '12px' }}>→</span>
                <span>Massage the data for hours</span>
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  marginBottom: '8px',
                  color: '#94a3b8',
                }}
              >
                <span style={{ color: '#ef4444', marginRight: '12px' }}>→</span>
                <span>Build the same reports manually every week</span>
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  marginBottom: '8px',
                  color: '#94a3b8',
                }}
              >
                <span style={{ color: '#ef4444', marginRight: '12px' }}>→</span>
                <span>Feel your soul die a little more each time</span>
              </div>
            </div>
            <p
              style={{
                fontSize: '1.1rem',
                color: '#fb923c',
                fontWeight: '600',
              }}
            >
              What if AI could handle ALL of that while you focus on strategy
              and creativity?
            </p>
          </div>

          {/* CTA Button */}
          <div style={{ textAlign: 'center' }}>
            <CTAButton
              text="Start Your Escape →"
              onClick={() => {
                const element = document.getElementById('email-capture')
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth', block: 'start' })
                }
              }}
              style={{
                fontSize: '1.25rem',
                padding: '16px 32px',
                background: 'linear-gradient(135deg, #fb923c, #ef4444)',
                border: 'none',
                borderRadius: '8px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                color: 'white',
              }}
            />
          </div>
        </div>
      </section>

      {/* Lead Magnets Section */}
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
              The <span className="text-orange">Great Excel Escape</span> is
              Coming
            </h2>
            <p style={{ fontSize: '1.25rem', color: '#94a3b8' }}>
              Follow our podcast journey as we build the tools that will set
              knowledge workers free from manual drudgery.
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
            {/* Toolkit Card */}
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
                    'linear-gradient(135deg, #fb923c 0%, #a855f7 100%)',
                }}
              ></div>
              <div className="coming-soon-badge badge-orange">
                Coming in Episode 13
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
              <CTAButton
                text="Learn More →"
                onClick={() => (window.location.href = '/tools')}
                style={{ width: '100%', marginTop: 'auto' }}
              />
            </div>

            {/* Assessment Card */}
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
                    'linear-gradient(135deg, #fb923c 0%, #a855f7 100%)',
                }}
              ></div>
              <div className="coming-soon-badge badge-purple">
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
                  color: '#94a3b8',
                  marginBottom: '24px',
                  lineHeight: '1.6',
                  flexGrow: 1,
                }}
              >
                Discover where automation could create breathing room in your
                work. Listen to real stories from fellow Excel Hell survivors.
              </p>
              <CTAButton
                text="Learn More →"
                onClick={() => (window.location.href = '/podcast')}
                style={{ width: '100%', marginTop: 'auto' }}
              />
            </div>

            {/* Course Card */}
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
                    'linear-gradient(135deg, #fb923c 0%, #a855f7 100%)',
                }}
              ></div>
              <div className="coming-soon-badge badge-green">
                Building toward this...
              </div>
              <h3
                style={{
                  fontSize: '1.5rem',
                  fontWeight: '600',
                  marginBottom: '12px',
                  color: '#f1f5f9',
                }}
              >
                Full Automation Course
              </h3>
              <p
                style={{
                  color: '#94a3b8',
                  marginBottom: '24px',
                  lineHeight: '1.6',
                  flexGrow: 1,
                }}
              >
                Learn to build your own AI-powered solutions. From Excel Hell
                survivor to automation architect - designed for humans, by
                humans.
              </p>
              <CTAButton
                text="Learn More →"
                onClick={() => (window.location.href = '/tools')}
                style={{ width: '100%', marginTop: 'auto' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Podcast Section */}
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
              Meet Your <span className="text-orange">Escape</span> Guides
            </h2>
            <p style={{ fontSize: '1.25rem', color: '#94a3b8' }}>
              Join Marta and her AI companion Ideon on a 13-episode journey from
              Excel Hell to automation freedom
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
                    alt="Marta Wasko"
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
                  Human Host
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
                    alt="Ideon AI Companion"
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
                  AI Companion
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
              🎙️ Episode 1 Coming Soon: &quot;Why I Started This Revolution&quot;
            </h3>
            <p style={{ color: '#94a3b8', marginBottom: '24px' }}>
              The story of one knowledge worker&apos;s journey from Excel victim to
              automation architect.
            </p>
            <CTAButton
              text="Listen to Episodes →"
              onClick={() => (window.location.href = '/podcast')}
            />
          </div>
        </div>
      </section>

      {/* About Section */}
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
                I&apos;m <span className="text-orange">Marta</span>, and I&apos;ve Been
                There
              </h2>
              <p
                style={{
                  fontSize: '1.125rem',
                  color: '#94a3b8',
                  marginBottom: '20px',
                }}
              >
                For 15 years I&apos;ve been in the admin trenches digging deep into
                broken workflows and shadow systems that somehow keep companies
                running. From manual data entry marathons to building
                workarounds for systems that don&apos;t talk to each other, I&apos;ve
                lived every Excel Hell nightmare.
              </p>
              <p
                style={{
                  fontSize: '1.125rem',
                  color: '#94a3b8',
                  marginBottom: '20px',
                }}
              >
                Then I discovered AI automation and everything changed. Now I
                help knowledge workers break free from manual drudgery and
                reclaim their creative potential.
              </p>
              <p
                style={{
                  fontSize: '1.125rem',
                  color: '#94a3b8',
                  marginBottom: '32px',
                }}
              >
                My mission: Show you that the tools to escape already exist
                through my podcast journey with my AI companion Ideon. Together,
                we&apos;re building the revolution one episode at a time.
              </p>
              <Link href="/about" className="btn-primary">
                Read My Full Story →
              </Link>
            </div>
            <div
              style={{
                backgroundColor: '#1e293b',
                padding: '64px 48px',
                borderRadius: '12px',
                border: '1px solid rgba(148, 163, 184, 0.1)',
                textAlign: 'center',
                position: 'relative',
                overflow: 'hidden',
                minHeight: '320px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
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
              <Image
                src="/public_images/digital4.png"
                alt="Digital transformation background"
                width={600}
                height={400}
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  opacity: 0.3,
                  zIndex: 0,
                  objectFit: 'cover',
                  width: '120%',
                  height: '120%',
                }}
              />
              <div style={{ position: 'relative', zIndex: 1 }}>
                <h3
                  style={{
                    fontSize: '1.75rem',
                    fontWeight: '700',
                    marginBottom: '20px',
                    color: '#f1f5f9',
                  }}
                >
                  From Excel Slave to Automation Master
                </h3>
                <p style={{ color: '#cbd5e1', fontSize: '1.125rem' }}>
                  Join thousands who&apos;ve made the leap
                </p>
              </div>
            </div>
          </div>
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
