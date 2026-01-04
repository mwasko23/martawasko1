'use client'
import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMobileMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }

    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [mobileMenuOpen])

  const isActive = (path: string) => {
    if (path === '/' && pathname === '/') return true
    if (path !== '/' && pathname.startsWith(path)) return true
    return false
  }

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/episodes', label: 'Episodes' },
    { href: '/podcast', label: 'Podcast' },
    { href: '/blog', label: 'Blog' },
    { href: '/projects', label: 'Projects' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
  ]

  return (
    <>
      <nav
        style={{
          position: 'fixed',
          top: 0,
          width: '100%',
          backgroundColor: scrolled
            ? 'rgba(247, 250, 252, 0.95)'
            : 'rgba(247, 250, 252, 0.8)',
          backdropFilter: 'blur(20px)',
          borderBottom: scrolled ? '1px solid #E2E8F0' : '1px solid transparent',
          zIndex: 50,
          padding: '0 24px',
          transition: 'all 0.3s ease',
          boxShadow: scrolled ? '0 2px 12px rgba(0, 0, 0, 0.08)' : 'none',
        }}
      >
        <div
          style={{
            maxWidth: '1200px',
            margin: '0 auto',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            height: scrolled ? '70px' : '80px',
            transition: 'height 0.3s ease',
          }}
        >
          {/* Logo */}
          <Link href="/" style={{ textDecoration: 'none' }}>
            <div
              className="logo"
              style={{
                fontSize: '1.75rem',
                fontWeight: '700',
                letterSpacing: '-0.025em',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                fontFamily: "'Newsreader', Georgia, serif",
              }}
            >
              <span style={{ color: '#008080' }}>HitIt</span>
              <span style={{ color: '#2D3748' }}>.ai</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div
            className="desktop-nav"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`nav-link ${isActive(item.href) ? 'active' : ''}`}
                style={{
                  color: isActive(item.href) ? '#008080' : '#4A5568',
                  textDecoration: 'none',
                  fontWeight: isActive(item.href) ? '600' : '500',
                  padding: '8px 16px',
                  borderRadius: '8px',
                  transition: 'all 0.2s ease',
                  position: 'relative',
                  backgroundColor: isActive(item.href) ? '#e0f7fa' : 'transparent',
                }}
              >
                {item.label}
              </Link>
            ))}

            <div
              style={{
                width: '1px',
                height: '24px',
                backgroundColor: '#E2E8F0',
                margin: '0 16px',
              }}
            ></div>

            <Link
              href="/episodes"
              className="btn-primary"
              style={{
                background: '#C4841D',
                border: 'none',
                padding: scrolled ? '8px 20px' : '10px 24px',
                borderRadius: '8px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                color: 'white',
                textDecoration: 'none',
                fontSize: scrolled ? '0.875rem' : '0.95rem',
              }}
            >
              Watch Episodes
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{
              display: 'none',
              background: 'none',
              border: 'none',
              color: '#2D3748',
              fontSize: '1.5rem',
              cursor: 'pointer',
              padding: '8px',
              borderRadius: '4px',
              transition: 'all 0.3s ease',
            }}
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? (
              <span style={{ fontSize: '1.75rem' }}>×</span>
            ) : (
              <span>☰</span>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div
          className="mobile-menu-overlay"
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.3)',
            zIndex: 40,
            animation: 'fadeIn 0.3s ease',
          }}
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Mobile Menu */}
      <div
        className="mobile-menu"
        style={{
          position: 'fixed',
          top: 0,
          right: mobileMenuOpen ? 0 : '-100%',
          width: '80%',
          maxWidth: '300px',
          height: '100vh',
          backgroundColor: '#F7FAFC',
          zIndex: 50,
          transition: 'right 0.3s ease',
          boxShadow: mobileMenuOpen ? '-4px 0 20px rgba(0, 0, 0, 0.1)' : 'none',
          overflow: 'auto',
        }}
      >
        <div
          style={{
            padding: '24px',
            display: 'flex',
            flexDirection: 'column',
            height: '100%',
          }}
        >
          {/* Mobile Menu Header */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '32px',
            }}
          >
            <div
              style={{
                fontSize: '1.5rem',
                fontWeight: '700',
                letterSpacing: '-0.025em',
                fontFamily: "'Newsreader', Georgia, serif",
              }}
            >
              <span style={{ color: '#008080' }}>HitIt</span>
              <span style={{ color: '#2D3748' }}>.ai</span>
            </div>
            <button
              onClick={() => setMobileMenuOpen(false)}
              style={{
                background: 'none',
                border: 'none',
                color: '#2D3748',
                fontSize: '2rem',
                cursor: 'pointer',
                padding: '0',
                width: '32px',
                height: '32px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
              aria-label="Close mobile menu"
            >
              ×
            </button>
          </div>

          {/* Mobile Navigation Links */}
          <nav
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
              marginBottom: '32px',
            }}
          >
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                style={{
                  color: isActive(item.href) ? '#008080' : '#4A5568',
                  textDecoration: 'none',
                  fontWeight: isActive(item.href) ? '600' : '500',
                  padding: '12px 16px',
                  borderRadius: '8px',
                  transition: 'all 0.2s ease',
                  backgroundColor: isActive(item.href) ? '#e0f7fa' : 'transparent',
                  borderLeft: isActive(item.href)
                    ? '3px solid #008080'
                    : '3px solid transparent',
                }}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Mobile CTA */}
          <div
            style={{
              marginTop: 'auto',
              paddingTop: '24px',
              borderTop: '1px solid #E2E8F0',
            }}
          >
            <Link
              href="/episodes"
              onClick={() => setMobileMenuOpen(false)}
              style={{
                display: 'block',
                width: '100%',
                background: '#C4841D',
                border: 'none',
                padding: '14px 24px',
                borderRadius: '8px',
                fontWeight: '600',
                cursor: 'pointer',
                color: 'white',
                fontSize: '1rem',
                textAlign: 'center',
                textDecoration: 'none',
              }}
            >
              Watch Episodes
            </Link>

            {/* Social Links */}
            <div
              style={{
                marginTop: '24px',
                display: 'flex',
                justifyContent: 'center',
                gap: '16px',
              }}
            >
              <a
                href="https://www.youtube.com/@Marta_Wasko"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: '#4A5568', fontSize: '1.25rem' }}
                aria-label="YouTube"
              >
                📺
              </a>
              <a
                href="https://www.linkedin.com/in/marta-wasko-1424ab126/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: '#4A5568', fontSize: '1.25rem' }}
                aria-label="LinkedIn"
              >
                💼
              </a>
              <a
                href="https://x.com/martawasko"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: '#4A5568', fontSize: '1.25rem' }}
                aria-label="Twitter"
              >
                🐦
              </a>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .logo:hover {
          opacity: 0.8;
        }

        .nav-link:hover {
          color: #008080 !important;
          background-color: #e0f7fa !important;
        }

        .btn-primary:hover {
          background: #A06B15 !important;
          transform: translateY(-2px) !important;
          box-shadow: 0 4px 12px rgba(196, 132, 29, 0.35) !important;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @media (max-width: 768px) {
          .desktop-nav {
            display: none !important;
          }

          .mobile-menu-toggle {
            display: block !important;
          }
        }
      `}</style>
    </>
  )
}
