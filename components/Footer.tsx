'use client'

import Link from 'next/link'
import EmailCapture from './EmailCapture'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    explore: [
      { href: '/', label: 'Home' },
      { href: '/about', label: 'About' },
      { href: '/blog', label: 'Blog' },
      { href: '/podcast', label: 'Podcast' },
      { href: '/tools', label: 'Tools' },
      { href: '/contact', label: 'Contact' },
    ],
    resources: [
      { href: '/blog', label: 'Excel Hell Chronicles' },
      { href: '/tools', label: 'Automation Tools' },
      { href: '#', label: 'Newsletter Archive', disabled: true },
      { href: '#', label: 'Resources', disabled: true },
    ],
    legal: [
      { href: '/privacy', label: 'Privacy Policy' },
      { href: '/terms', label: 'Terms of Service' },
      { href: '/sitemap', label: 'Sitemap' },
    ],
    social: [
      {
        href: 'https://www.linkedin.com/in/marta-wasko-1424ab126/',
        label: 'LinkedIn',
        icon: '💼',
      },
      {
        href: 'https://x.com/martawasko',
        label: 'X',
        icon: '🐦',
      },
      {
        href: 'https://www.youtube.com/@Marta_Wasko',
        label: 'YouTube',
        icon: '📺',
      },
      {
        href: 'mailto:hello@hitit.ai',
        label: 'Email',
        icon: '✉️',
      },
    ],
  }

  return (
    <footer
      style={{
        backgroundColor: '#0f172a',
        borderTop: '1px solid rgba(148, 163, 184, 0.1)',
        marginTop: '120px',
      }}
    >
      {/* Newsletter Section */}
      <section
        id="email-capture"
        style={{
          padding: '80px 0',
          background:
            'linear-gradient(180deg, rgba(251, 146, 60, 0.05) 0%, rgba(168, 85, 247, 0.05) 100%)',
        }}
      >
        <div className="container" style={{ textAlign: 'center' }}>
          <h2
            style={{
              fontSize: '2.5rem',
              fontWeight: '700',
              marginBottom: '24px',
              background:
                'linear-gradient(135deg, #fb923c 0%, #f97316 25%, #ec4899 75%, #a855f7 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Start Your Excel Escape Today
          </h2>
          <p
            style={{
              fontSize: '1.125rem',
              color: '#94a3b8',
              marginBottom: '40px',
              maxWidth: '600px',
              margin: '0 auto 40px',
            }}
          >
            Join thousands of knowledge workers breaking free from spreadsheet
            slavery. Get weekly automation tips and early access to tools.
          </p>
          <EmailCapture />
        </div>
      </section>

      {/* Main Footer Content */}
      <div className="container" style={{ padding: '60px 24px 40px' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '48px',
            marginBottom: '60px',
          }}
        >
          {/* Brand Column */}
          <div>
            <div
              className="logo"
              style={{
                fontSize: '1.75rem',
                fontWeight: '800',
                letterSpacing: '-0.025em',
                marginBottom: '16px',
              }}
            >
              <span
                style={{
                  background:
                    'linear-gradient(135deg, #fb923c 0%, #f97316 25%, #ec4899 75%, #a855f7 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                HitIt
              </span>
              <span style={{ color: 'white', opacity: 0.9 }}>.ai</span>
            </div>
            <p
              style={{
                color: '#94a3b8',
                marginBottom: '24px',
                lineHeight: '1.6',
              }}
            >
              Empowering knowledge workers to escape Excel Hell through AI
              automation. One spreadsheet at a time.
            </p>

            {/* Social Links */}
            <div
              style={{
                display: 'flex',
                gap: '12px',
              }}
            >
              {footerLinks.social.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '8px',
                    border: '1px solid rgba(148, 163, 184, 0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.25rem',
                    transition: 'all 0.3s ease',
                    backgroundColor: 'transparent',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = '#fb923c'
                    e.currentTarget.style.backgroundColor =
                      'rgba(251, 146, 60, 0.1)'
                    e.currentTarget.style.transform = 'translateY(-2px)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor =
                      'rgba(148, 163, 184, 0.2)'
                    e.currentTarget.style.backgroundColor = 'transparent'
                    e.currentTarget.style.transform = 'translateY(0)'
                  }}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Explore Column */}
          <div>
            <h3
              style={{
                fontSize: '1.125rem',
                fontWeight: '600',
                marginBottom: '20px',
                color: '#f1f5f9',
              }}
            >
              Explore
            </h3>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {footerLinks.explore.map((link) => (
                <li key={link.href} style={{ marginBottom: '12px' }}>
                  <Link
                    href={link.href}
                    style={{
                      color: '#94a3b8',
                      textDecoration: 'none',
                      transition: 'color 0.3s ease',
                      display: 'inline-block',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = '#fb923c'
                      e.currentTarget.style.transform = 'translateX(4px)'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = '#94a3b8'
                      e.currentTarget.style.transform = 'translateX(0)'
                    }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Column */}
          <div>
            <h3
              style={{
                fontSize: '1.125rem',
                fontWeight: '600',
                marginBottom: '20px',
                color: '#f1f5f9',
              }}
            >
              Resources
            </h3>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {footerLinks.resources.map((link) => (
                <li key={link.label} style={{ marginBottom: '12px' }}>
                  {link.disabled ? (
                    <span
                      style={{
                        color: '#64748b',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                      }}
                    >
                      {link.label}
                      <span
                        style={{
                          fontSize: '0.75rem',
                          backgroundColor: 'rgba(251, 146, 60, 0.1)',
                          color: '#fb923c',
                          padding: '2px 8px',
                          borderRadius: '4px',
                        }}
                      >
                        Soon
                      </span>
                    </span>
                  ) : (
                    <Link
                      href={link.href}
                      style={{
                        color: '#94a3b8',
                        textDecoration: 'none',
                        transition: 'color 0.3s ease',
                        display: 'inline-block',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.color = '#fb923c'
                        e.currentTarget.style.transform = 'translateX(4px)'
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.color = '#94a3b8'
                        e.currentTarget.style.transform = 'translateX(0)'
                      }}
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Coming Soon Column */}
          <div>
            <h3
              style={{
                fontSize: '1.125rem',
                fontWeight: '600',
                marginBottom: '20px',
                color: '#f1f5f9',
              }}
            >
              Coming Soon
            </h3>
            <div
              style={{
                backgroundColor: 'rgba(168, 85, 247, 0.1)',
                border: '1px solid rgba(168, 85, 247, 0.2)',
                borderRadius: '8px',
                padding: '16px',
                marginBottom: '16px',
              }}
            >
              <h4
                style={{
                  fontSize: '1rem',
                  fontWeight: '600',
                  color: '#a855f7',
                  marginBottom: '8px',
                }}
              >
                🎙️ Sipping Tea Podcast
              </h4>
              <p
                style={{
                  fontSize: '0.875rem',
                  color: '#94a3b8',
                  lineHeight: '1.4',
                }}
              >
                Episode 1 launches August 2025. Follow the journey from Excel
                Hell to automation freedom.
              </p>
            </div>
            <div
              style={{
                backgroundColor: 'rgba(251, 146, 60, 0.1)',
                border: '1px solid rgba(251, 146, 60, 0.2)',
                borderRadius: '8px',
                padding: '16px',
              }}
            >
              <h4
                style={{
                  fontSize: '1rem',
                  fontWeight: '600',
                  color: '#fb923c',
                  marginBottom: '8px',
                }}
              >
                🚀 Excel Escape Toolkit
              </h4>
              <p
                style={{
                  fontSize: '0.875rem',
                  color: '#94a3b8',
                  lineHeight: '1.4',
                }}
              >
                5 essential automation tools. Join the waitlist for early
                access.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          style={{
            borderTop: '1px solid rgba(148, 163, 184, 0.1)',
            paddingTop: '32px',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '24px',
          }}
        >
          {/* Copyright */}
          <div
            style={{
              color: '#64748b',
              fontSize: '0.875rem',
            }}
          >
            © {currentYear} HitIt.ai. All rights reserved. Made with ❤️ by
            Marta + AI
          </div>

          {/* Legal Links */}
          <div
            style={{
              display: 'flex',
              gap: '24px',
              flexWrap: 'wrap',
            }}
          >
            {footerLinks.legal.map((link, index) => (
              <span
                key={link.href}
                style={{ display: 'flex', alignItems: 'center' }}
              >
                <Link
                  href={link.href}
                  style={{
                    color: '#64748b',
                    fontSize: '0.875rem',
                    textDecoration: 'none',
                    transition: 'color 0.3s ease',
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.color = '#fb923c')
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.color = '#64748b')
                  }
                >
                  {link.label}
                </Link>
                {index < footerLinks.legal.length - 1 && (
                  <span
                    style={{
                      color: '#334155',
                      margin: '0 12px',
                    }}
                  >
                    •
                  </span>
                )}
              </span>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          .container > div:first-child {
            grid-template-columns: 1fr !important;
            text-align: center;
          }

          .logo {
            margin: 0 auto 16px;
          }

          footer .container > div > div:first-child > div:last-child {
            justify-content: center;
          }

          footer .container > div:last-child {
            flex-direction: column;
            text-align: center;
          }
        }
      `}</style>
    </footer>
  )
}
