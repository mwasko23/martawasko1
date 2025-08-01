'use client'

import Link from 'next/link'

export default function SummaryPage() {
  return (
    <main
      style={{
        minHeight: '100vh',
        backgroundColor: '#0f172a',
        color: '#e2e8f0',
      }}
    >
      {/* Header Section */}
      <section style={{ paddingTop: '120px', paddingBottom: '80px' }}>
        <div className="container">
          <h1
            style={{
              fontSize: '3.5rem',
              fontWeight: '700',
              marginBottom: '24px',
              textAlign: 'center',
            }}
          >
            Project <span className="text-orange">Summary</span>
          </h1>
          <p
            style={{
              fontSize: '1.25rem',
              color: '#94a3b8',
              maxWidth: '800px',
              margin: '0 auto',
              textAlign: 'center',
            }}
          >
            Excel Escape - A podcast-driven journey to help knowledge workers
            escape manual drudgery through gentle automation
          </p>
        </div>
      </section>

      {/* Project Overview */}
      <section style={{ padding: '40px 0' }}>
        <div className="container" style={{ maxWidth: '1000px' }}>
          <div
            style={{
              backgroundColor: '#1e293b',
              padding: '48px',
              borderRadius: '12px',
              border: '1px solid rgba(148, 163, 184, 0.1)',
              marginBottom: '40px',
            }}
          >
            <h2
              style={{
                fontSize: '2rem',
                fontWeight: '700',
                marginBottom: '24px',
              }}
            >
              Project Overview
            </h2>
            <p
              style={{
                color: '#cbd5e1',
                marginBottom: '16px',
                lineHeight: '1.8',
              }}
            >
              <strong>Excel Escape</strong> is a comprehensive platform
              combining a 13-episode podcast series with practical automation
              tools and educational resources. The project aims to help
              knowledge workers transition from manual Excel tasks to automated
              workflows using AI.
            </p>
            <p style={{ color: '#cbd5e1', lineHeight: '1.8' }}>
              The website serves as the central hub for the podcast &quot;Sipping
              Tea&quot;, tool releases (Excel Escape Toolkit), and community building
              around gentle automation principles.
            </p>
          </div>

          {/* Pages Structure */}
          <div
            style={{
              backgroundColor: '#1e293b',
              padding: '48px',
              borderRadius: '12px',
              border: '1px solid rgba(148, 163, 184, 0.1)',
              marginBottom: '40px',
            }}
          >
            <h2
              style={{
                fontSize: '2rem',
                fontWeight: '700',
                marginBottom: '24px',
              }}
            >
              Site Structure
            </h2>
            <div style={{ display: 'grid', gap: '24px' }}>
              <div>
                <h3
                  style={{
                    fontSize: '1.25rem',
                    fontWeight: '600',
                    marginBottom: '12px',
                    color: '#fb923c',
                  }}
                >
                  <Link
                    href="/"
                    style={{ color: '#fb923c', textDecoration: 'none' }}
                  >
                    Home Page
                  </Link>
                </h3>
                <p style={{ color: '#94a3b8', lineHeight: '1.6' }}>
                  Landing page introducing the Excel Escape concept, featuring
                  email capture, preview of tools, and introduction to podcast
                  hosts Marta and Ideon.
                </p>
              </div>

              <div>
                <h3
                  style={{
                    fontSize: '1.25rem',
                    fontWeight: '600',
                    marginBottom: '12px',
                    color: '#fb923c',
                  }}
                >
                  <Link
                    href="/podcast"
                    style={{ color: '#fb923c', textDecoration: 'none' }}
                  >
                    Podcast Page
                  </Link>
                </h3>
                <p style={{ color: '#94a3b8', lineHeight: '1.6' }}>
                  &quot;Sipping Tea&quot; podcast hub with episode listings, subscription
                  options, and host information. Currently shows Episode 1 as
                  coming in January 2025.
                </p>
              </div>

              <div>
                <h3
                  style={{
                    fontSize: '1.25rem',
                    fontWeight: '600',
                    marginBottom: '12px',
                    color: '#fb923c',
                  }}
                >
                  <Link
                    href="/tools"
                    style={{ color: '#fb923c', textDecoration: 'none' }}
                  >
                    Tools Page
                  </Link>
                </h3>
                <p style={{ color: '#94a3b8', lineHeight: '1.6' }}>
                  Showcases upcoming automation tools including Excel Escape
                  Toolkit (5 tools), Gentle Automation Audit, System Whisperer&apos;s
                  Toolkit, and teases IdeaDeck for 2025.
                </p>
              </div>

              <div>
                <h3
                  style={{
                    fontSize: '1.25rem',
                    fontWeight: '600',
                    marginBottom: '12px',
                    color: '#fb923c',
                  }}
                >
                  <Link
                    href="/about"
                    style={{ color: '#fb923c', textDecoration: 'none' }}
                  >
                    About Page
                  </Link>
                </h3>
                <p style={{ color: '#94a3b8', lineHeight: '1.6' }}>
                  Marta&apos;s personal story and journey from Excel victim to
                  automation architect. Details her 15+ years of experience and
                  mission.
                </p>
              </div>

              <div>
                <h3
                  style={{
                    fontSize: '1.25rem',
                    fontWeight: '600',
                    marginBottom: '12px',
                    color: '#fb923c',
                  }}
                >
                  <Link
                    href="/ideon"
                    style={{ color: '#fb923c', textDecoration: 'none' }}
                  >
                    Ideon Page
                  </Link>
                </h3>
                <p style={{ color: '#94a3b8', lineHeight: '1.6' }}>
                  Introduction to Ideon, the AI companion and podcast co-host.
                  Explains role in the journey and demystifying automation.
                </p>
              </div>

              <div>
                <h3
                  style={{
                    fontSize: '1.25rem',
                    fontWeight: '600',
                    marginBottom: '12px',
                    color: '#fb923c',
                  }}
                >
                  <Link
                    href="/contact"
                    style={{ color: '#fb923c', textDecoration: 'none' }}
                  >
                    Contact Page
                  </Link>
                </h3>
                <p style={{ color: '#94a3b8', lineHeight: '1.6' }}>
                  Contact form for inquiries and connection opportunities.
                </p>
              </div>
            </div>
          </div>

          {/* TODO List */}
          <div
            style={{
              backgroundColor: '#1e293b',
              padding: '48px',
              borderRadius: '12px',
              border: '1px solid rgba(148, 163, 184, 0.1)',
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
                background: 'linear-gradient(135deg, #ef4444 0%, #fb923c 100%)',
              }}
            ></div>

            <h2
              style={{
                fontSize: '2rem',
                fontWeight: '700',
                marginBottom: '24px',
              }}
            >
              📋 TODO List
            </h2>

            <div style={{ display: 'grid', gap: '24px' }}>
              <div
                style={{
                  backgroundColor: 'rgba(251, 146, 60, 0.1)',
                  padding: '24px',
                  borderRadius: '8px',
                  border: '1px solid rgba(251, 146, 60, 0.2)',
                }}
              >
                <h3
                  style={{
                    fontSize: '1.25rem',
                    fontWeight: '600',
                    marginBottom: '12px',
                    color: '#fb923c',
                  }}
                >
                  ✅ Task 1: Tools Page - Email Collection
                </h3>
                <ul
                  style={{
                    color: '#cbd5e1',
                    paddingLeft: '20px',
                    lineHeight: '1.8',
                  }}
                >
                  <li>
                    Create separate email collection for &quot;Join the Inner Circle&quot;
                    button on IdeaDeck card (for advanced users)
                  </li>
                  <li>
                    Create separate email collection for &quot;Apply for Beta Access&quot;
                    button (for beta testers)
                  </li>
                  <li>Ensure different email lists/tags for segmentation</li>
                </ul>
                <p
                  style={{
                    color: '#10b981',
                    marginTop: '12px',
                    fontWeight: '600',
                  }}
                >
                  Status: Completed ✓
                </p>
              </div>

              <div
                style={{
                  backgroundColor: 'rgba(251, 146, 60, 0.1)',
                  padding: '24px',
                  borderRadius: '8px',
                  border: '1px solid rgba(251, 146, 60, 0.2)',
                }}
              >
                <h3
                  style={{
                    fontSize: '1.25rem',
                    fontWeight: '600',
                    marginBottom: '12px',
                    color: '#fb923c',
                  }}
                >
                  ✅ Task 2: Podcast Page Updates
                </h3>
                <ul
                  style={{
                    color: '#cbd5e1',
                    paddingLeft: '20px',
                    lineHeight: '1.8',
                  }}
                >
                  <li>Add Episode 2 card to the podcast episodes list</li>
                  <li>
                    Update episode dates: Episode 1 on August 1, 2025, then
                    weekly thereafter
                  </li>
                  <li>
                    Replace host emoji icons with actual images:
                    <ul style={{ marginTop: '8px', paddingLeft: '20px' }}>
                      <li>Marta: use marta.png</li>
                      <li>Ideon: use meet_ideon.png</li>
                    </ul>
                  </li>
                </ul>
                <p
                  style={{
                    color: '#10b981',
                    marginTop: '12px',
                    fontWeight: '600',
                  }}
                >
                  Status: Completed ✓
                </p>
              </div>

              <div
                style={{
                  backgroundColor: 'rgba(59, 130, 246, 0.1)',
                  padding: '24px',
                  borderRadius: '8px',
                  border: '1px solid rgba(59, 130, 246, 0.2)',
                }}
              >
                <h3
                  style={{
                    fontSize: '1.25rem',
                    fontWeight: '600',
                    marginBottom: '12px',
                    color: '#3b82f6',
                  }}
                >
                  Additional Recommendations
                </h3>
                <ul
                  style={{
                    color: '#cbd5e1',
                    paddingLeft: '20px',
                    lineHeight: '1.8',
                  }}
                >
                  <li>
                    Set up proper email service integration (e.g., ConvertKit,
                    Mailchimp) for the email capture forms
                  </li>
                  <li>
                    Configure different tags/lists for: General subscribers,
                    Beta testers, Inner Circle members
                  </li>
                  <li>Add Google Analytics or similar tracking</li>
                  <li>Implement SEO meta tags for all pages</li>
                  <li>Add Open Graph tags for social sharing</li>
                  <li>
                    Consider adding a blog section for SEO and content marketing
                  </li>
                  <li>Add privacy policy and terms of service pages</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Tech Stack */}
          <div
            style={{
              backgroundColor: '#1e293b',
              padding: '48px',
              borderRadius: '12px',
              border: '1px solid rgba(148, 163, 184, 0.1)',
              marginTop: '40px',
            }}
          >
            <h2
              style={{
                fontSize: '2rem',
                fontWeight: '700',
                marginBottom: '24px',
              }}
            >
              Tech Stack
            </h2>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '24px',
              }}
            >
              <div>
                <h3
                  style={{
                    fontSize: '1.25rem',
                    fontWeight: '600',
                    marginBottom: '12px',
                    color: '#10b981',
                  }}
                >
                  Framework & Language
                </h3>
                <ul
                  style={{
                    color: '#cbd5e1',
                    paddingLeft: '20px',
                    lineHeight: '1.8',
                  }}
                >
                  <li>Next.js (React framework)</li>
                  <li>TypeScript</li>
                  <li>App Router (Next.js 13+)</li>
                </ul>
              </div>
              <div>
                <h3
                  style={{
                    fontSize: '1.25rem',
                    fontWeight: '600',
                    marginBottom: '12px',
                    color: '#10b981',
                  }}
                >
                  Styling & UI
                </h3>
                <ul
                  style={{
                    color: '#cbd5e1',
                    paddingLeft: '20px',
                    lineHeight: '1.8',
                  }}
                >
                  <li>CSS-in-JS (inline styles)</li>
                  <li>Custom gradient-based design system</li>
                  <li>Dark theme with orange/purple accents</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <section style={{ padding: '80px 0 40px', textAlign: 'center' }}>
        <div className="container">
          <p style={{ color: '#64748b', marginBottom: '16px' }}>
            Excel Escape - Gentle Automation for Knowledge Workers
          </p>
          <Link href="/" className="btn-primary">
            Back to Home →
          </Link>
        </div>
      </section>
    </main>
  )
}
