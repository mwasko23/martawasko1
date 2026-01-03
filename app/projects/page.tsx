'use client'

import Link from 'next/link'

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
    description: 'AI-powered book summaries and insights for busy readers who want to learn faster without sacrificing depth.',
    status: 'live',
    tagline: 'Read smarter, not longer',
    features: [
      'AI-generated book summaries',
      'Key insights extraction',
      'Personal reading lists',
      'Audio summaries',
    ],
  },
  {
    name: 'Floudea.ai',
    url: 'https://floudea.ai',
    description: 'Transform your ideas into structured workflows. Floudea helps you think through complex projects with AI-assisted planning.',
    status: 'live',
    tagline: 'From idea to action',
    features: [
      'AI workflow generation',
      'Project structuring',
      'Task breakdown',
      'Export to your tools',
    ],
  },
  {
    name: 'TuduFast.ai',
    url: 'https://tudufast.ai',
    description: 'Speed up your daily task management with AI that understands how you work. Currently in development.',
    status: 'coming-soon',
    tagline: 'Task management, accelerated',
    features: [
      'Smart task prioritization',
      'AI-powered scheduling',
      'Context-aware reminders',
      'Workflow automation',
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
  return (
    <main>
      {/* Hero Section */}
      <section
        style={{
          paddingTop: '140px',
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
      <section style={{ padding: '60px 0', backgroundColor: '#e0f7fa' }}>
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
          <Link
            href="/"
            className="btn-primary"
            style={{
              padding: '14px 32px',
              fontSize: '1.1rem',
            }}
          >
            Subscribe to Updates
          </Link>
        </div>
      </section>
    </main>
  )
}
