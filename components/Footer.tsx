'use client'

import Link from 'next/link'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    explore: [
      { href: '/', label: 'Home' },
      { href: '/episodes', label: 'Episodes' },
      { href: '/blog', label: 'Blog' },
      { href: '/about', label: 'About' },
    ],
    resources: [
      { href: '/blog', label: 'All Articles' },
      { href: '/episodes', label: 'Video Series' },
    ],
    legal: [
      { href: '/privacy', label: 'Privacy Policy' },
      { href: '/terms', label: 'Terms of Service' },
    ],
    social: [
      {
        href: 'https://www.youtube.com/@Marta_Wasko',
        label: 'YouTube',
        icon: '📺',
      },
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
        href: 'mailto:hello@hitit.ai',
        label: 'Email',
        icon: '✉️',
      },
    ],
  }

  return (
    <footer
      style={{
        backgroundColor: '#EDF2F7',
        borderTop: '1px solid #E2E8F0',
        marginTop: '0',
      }}
    >
      {/* Main Footer Content */}
      <div className="container" style={{ padding: '60px 24px 40px' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '48px',
            marginBottom: '48px',
          }}
        >
          {/* Brand Column */}
          <div>
            <div
              style={{
                fontSize: '1.75rem',
                fontWeight: '700',
                letterSpacing: '-0.025em',
                marginBottom: '16px',
                fontFamily: "'Newsreader', Georgia, serif",
              }}
            >
              <span style={{ color: '#008080' }}>HitIt</span>
              <span style={{ color: '#2D3748' }}>.ai</span>
            </div>
            <p
              style={{
                color: '#4A5568',
                marginBottom: '24px',
                lineHeight: '1.6',
                fontSize: '0.95rem',
              }}
            >
              AI education for the thoughtful mind. Systems thinking, philosophy, and practical wisdom.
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
                  target={social.href.startsWith('http') ? '_blank' : undefined}
                  rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  aria-label={social.label}
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '8px',
                    border: '1px solid #E2E8F0',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.25rem',
                    transition: 'all 0.2s ease',
                    backgroundColor: 'white',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = '#008080'
                    e.currentTarget.style.backgroundColor = '#e0f7fa'
                    e.currentTarget.style.transform = 'translateY(-2px)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = '#E2E8F0'
                    e.currentTarget.style.backgroundColor = 'white'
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
                fontSize: '1rem',
                fontWeight: '600',
                marginBottom: '20px',
                color: '#2D3748',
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
                      color: '#4A5568',
                      textDecoration: 'none',
                      transition: 'color 0.2s ease',
                      display: 'inline-block',
                      fontSize: '0.95rem',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = '#008080'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = '#4A5568'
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
                fontSize: '1rem',
                fontWeight: '600',
                marginBottom: '20px',
                color: '#2D3748',
              }}
            >
              Resources
            </h3>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {footerLinks.resources.map((link) => (
                <li key={link.label} style={{ marginBottom: '12px' }}>
                  <Link
                    href={link.href}
                    style={{
                      color: '#4A5568',
                      textDecoration: 'none',
                      transition: 'color 0.2s ease',
                      display: 'inline-block',
                      fontSize: '0.95rem',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = '#008080'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = '#4A5568'
                    }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter Column */}
          <div>
            <h3
              style={{
                fontSize: '1rem',
                fontWeight: '600',
                marginBottom: '20px',
                color: '#2D3748',
              }}
            >
              Stay Updated
            </h3>
            <p
              style={{
                fontSize: '0.9rem',
                color: '#4A5568',
                marginBottom: '16px',
                lineHeight: '1.5',
              }}
            >
              Subscribe to get notified about new episodes and articles.
            </p>
            <Link
              href="/episodes"
              style={{
                display: 'inline-block',
                padding: '10px 20px',
                backgroundColor: '#C4841D',
                color: 'white',
                borderRadius: '8px',
                textDecoration: 'none',
                fontSize: '0.9rem',
                fontWeight: '600',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#A06B15'
                e.currentTarget.style.transform = 'translateY(-2px)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#C4841D'
                e.currentTarget.style.transform = 'translateY(0)'
              }}
            >
              Watch Episodes
            </Link>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          style={{
            borderTop: '1px solid #E2E8F0',
            paddingTop: '24px',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '16px',
          }}
        >
          {/* Copyright */}
          <div
            style={{
              color: '#718096',
              fontSize: '0.875rem',
            }}
          >
            © {currentYear} HitIt.ai. All rights reserved.
          </div>

          {/* Legal Links */}
          <div
            style={{
              display: 'flex',
              gap: '24px',
              flexWrap: 'wrap',
            }}
          >
            {footerLinks.legal.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                style={{
                  color: '#718096',
                  fontSize: '0.875rem',
                  textDecoration: 'none',
                  transition: 'color 0.2s ease',
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = '#008080')
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = '#718096')
                }
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          footer .container > div:first-child {
            grid-template-columns: 1fr !important;
            text-align: center;
          }

          footer .container > div:first-child > div > div:last-child {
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
