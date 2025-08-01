'use client'
// This component uses client-side hooks
import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import CTAButton from './CTAButton'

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

  // Close mobile menu when route changes
  useEffect(() => {
    setMobileMenuOpen(false)
  }, [pathname])

  // Prevent body scroll when mobile menu is open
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
    { href: '/about', label: 'About' },
    { href: '/blog', label: 'Blog' },
    { href: '/podcast', label: 'Podcast' },
    { href: '/tools', label: 'Tools' },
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
            ? 'rgba(15, 23, 42, 0.95)'
            : 'rgba(15, 23, 42, 0.8)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(148, 163, 184, 0.1)',
          zIndex: 50,
          padding: '0 24px',
          transition: 'all 0.3s ease',
          boxShadow: scrolled ? '0 4px 20px rgba(0, 0, 0, 0.3)' : 'none',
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
          {/* Clickable Logo */}
          <Link href="/" style={{ textDecoration: 'none' }}>
            <div
              className="logo"
              style={{
                fontSize: '1.75rem',
                fontWeight: '800',
                letterSpacing: '-0.025em',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                transform: 'scale(1)',
              }}
            >
              <span
                style={{
                  background:
                    'linear-gradient(135deg, #fb923c 0%, #f97316 25%, #ec4899 75%, #a855f7 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  filter: 'drop-shadow(0 2px 4px rgba(251, 146, 60, 0.3))',
                }}
              >
                HitIt
              </span>
              <span
                style={{
                  color: 'white',
                  opacity: 0.9,
                }}
              >
                .ai
              </span>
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
                  color: isActive(item.href) ? 'white' : '#94a3b8',
                  textDecoration: 'none',
                  fontWeight: isActive(item.href) ? '600' : '500',
                  padding: '8px 16px',
                  borderRadius: '8px',
                  transition: 'all 0.3s ease',
                  position: 'relative',
                  background: isActive(item.href)
                    ? 'linear-gradient(135deg, #fb923c 0%, #f97316 25%, #ec4899 75%, #a855f7 100%)'
                    : 'transparent',
                  WebkitBackgroundClip: isActive(item.href) ? 'text' : 'unset',
                  WebkitTextFillColor: isActive(item.href)
                    ? 'transparent'
                    : 'unset',
                  backgroundClip: isActive(item.href) ? 'text' : 'unset',
                }}
              >
                {item.label}
              </Link>
            ))}

            <div
              style={{
                width: '1px',
                height: '24px',
                backgroundColor: 'rgba(148, 163, 184, 0.2)',
                margin: '0 16px',
              }}
            ></div>

            <CTAButton
              text={scrolled ? 'Join Waitlist' : 'Get Started'}
              action="scroll"
              scrollTarget="email-capture"
              className="btn-primary sticky-cta"
              style={{
                background:
                  'linear-gradient(135deg, #fb923c 0%, #f97316 25%, #ec4899 75%, #a855f7 100%)',
                border: 'none',
                padding: scrolled ? '8px 20px' : '10px 24px',
                borderRadius: '8px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                color: 'white',
                boxShadow: '0 4px 15px rgba(251, 146, 60, 0.3)',
                fontSize: scrolled ? '0.875rem' : '0.95rem',
                animation: scrolled
                  ? 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite'
                  : 'none',
              }}
            />
          </div>

          {/* Mobile Menu Button */}
          <button
            className="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{
              display: 'none',
              background: 'none',
              border: 'none',
              color: 'white',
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
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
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
          backgroundColor: '#1e293b',
          zIndex: 50,
          transition: 'right 0.3s ease',
          boxShadow: mobileMenuOpen ? '-4px 0 20px rgba(0, 0, 0, 0.3)' : 'none',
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
              className="logo"
              style={{
                fontSize: '1.5rem',
                fontWeight: '800',
                letterSpacing: '-0.025em',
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
            <button
              onClick={() => setMobileMenuOpen(false)}
              style={{
                background: 'none',
                border: 'none',
                color: 'white',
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
                  color: isActive(item.href) ? 'white' : '#94a3b8',
                  textDecoration: 'none',
                  fontWeight: isActive(item.href) ? '600' : '500',
                  padding: '12px 16px',
                  borderRadius: '8px',
                  transition: 'all 0.3s ease',
                  backgroundColor: isActive(item.href)
                    ? 'rgba(251, 146, 60, 0.1)'
                    : 'transparent',
                  borderLeft: isActive(item.href)
                    ? '3px solid #fb923c'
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
              borderTop: '1px solid rgba(148, 163, 184, 0.1)',
            }}
          >
            <CTAButton
              text="Get Started"
              action="scroll"
              scrollTarget="email-capture"
              onClick={() => setMobileMenuOpen(false)}
              style={{
                width: '100%',
                background:
                  'linear-gradient(135deg, #fb923c 0%, #f97316 25%, #ec4899 75%, #a855f7 100%)',
                border: 'none',
                padding: '14px 24px',
                borderRadius: '8px',
                fontWeight: '600',
                cursor: 'pointer',
                color: 'white',
                fontSize: '1rem',
                textAlign: 'center',
              }}
            />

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
                href="https://www.linkedin.com/in/marta-wasko-1424ab126/"
                style={{ color: '#94a3b8', fontSize: '1.25rem' }}
                aria-label="LinkedIn"
              >
                💼
              </a>
              <a
                href="https://x.com/martawasko"
                style={{ color: '#94a3b8', fontSize: '1.25rem' }}
                aria-label="Twitter"
              >
                🐦
              </a>
              <a
                href="https://www.youtube.com/@Marta_Wasko"
                style={{ color: '#94a3b8', fontSize: '1.25rem' }}
                aria-label="YouTube"
              >
                📺
              </a>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        /* Logo hover effect */
        .logo:hover {
          transform: scale(1.05);
          filter: drop-shadow(0 4px 8px rgba(251, 146, 60, 0.4));
        }

        /* Navigation link hover effects */
        .nav-link:hover {
          background: linear-gradient(
            135deg,
            #fb923c 0%,
            #f97316 25%,
            #ec4899 75%,
            #a855f7 100%
          ) !important;
          -webkit-background-clip: text !important;
          -webkit-text-fill-color: transparent !important;
          background-clip: text !important;
          transform: translateY(-1px);
        }

        /* Active navigation state */
        .nav-link.active {
          filter: drop-shadow(0 2px 4px rgba(251, 146, 60, 0.3));
        }

        /* Get Started button hover */
        .btn-primary:hover {
          transform: translateY(-2px) !important;
          box-shadow: 0 6px 20px rgba(251, 146, 60, 0.4) !important;
        }

        /* Pulse animation for sticky CTA */
        @keyframes pulse {
          0%,
          100% {
            opacity: 1;
            box-shadow: 0 4px 15px rgba(251, 146, 60, 0.3);
          }
          50% {
            opacity: 0.9;
            box-shadow: 0 4px 25px rgba(251, 146, 60, 0.5);
          }
        }

        /* Fade in animation */
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        /* Mobile responsive */
        @media (max-width: 768px) {
          .desktop-nav {
            display: none !important;
          }

          .mobile-menu-toggle {
            display: block !important;
          }
        }

        /* Mobile menu link hover */
        @media (hover: hover) {
          .mobile-menu a:hover {
            background-color: rgba(251, 146, 60, 0.1) !important;
          }
        }
      `}</style>
    </>
  )
}
