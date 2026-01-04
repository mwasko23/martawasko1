'use client'

import Link from 'next/link'
import { Download, MessageSquare, ArrowRight } from 'lucide-react'

export default function DownloadPage() {
  const DOWNLOAD_URL = '/downloads/FocusSessionLogger.zip'

  return (
    <main>
      {/* Hero Section */}
      <section
        style={{
          paddingTop: '140px',
          paddingBottom: '60px',
          background: 'linear-gradient(180deg, #e0f7fa 0%, #F7FAFC 100%)',
          textAlign: 'center',
        }}
      >
        <div className="container">
          <div style={{ maxWidth: '700px', margin: '0 auto' }}>
            <div
              style={{
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                backgroundColor: '#008080',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 24px',
              }}
            >
              <Download size={40} color="white" />
            </div>

            <h1
              style={{
                fontSize: '2.5rem',
                fontWeight: '700',
                marginBottom: '16px',
                color: '#2D3748',
                fontFamily: "'Newsreader', Georgia, serif",
              }}
            >
              Your Download is Ready!
            </h1>

            <p
              style={{
                fontSize: '1.1rem',
                color: '#4A5568',
                marginBottom: '40px',
                lineHeight: '1.7',
              }}
            >
              Thank you for trying Focus Session Logger. Click below to download,
              then extract the folder and open index.html to start.
            </p>

            {/* Download Button */}
            <div
              style={{
                display: 'flex',
                gap: '20px',
                justifyContent: 'center',
                flexWrap: 'wrap',
                marginBottom: '32px',
              }}
            >
              <a
                href={DOWNLOAD_URL}
                download
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '20px 48px',
                  backgroundColor: '#008080',
                  color: 'white',
                  borderRadius: '12px',
                  textDecoration: 'none',
                  fontWeight: '600',
                  fontSize: '1.2rem',
                  transition: 'all 0.2s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#006666'
                  e.currentTarget.style.transform = 'translateY(-2px)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = '#008080'
                  e.currentTarget.style.transform = 'translateY(0)'
                }}
              >
                <Download size={24} />
                Download Focus Session Logger
              </a>
            </div>

            <p style={{ color: '#718096', fontSize: '0.9rem' }}>
              ZIP file (~9 MB) • Works on Windows & Mac
            </p>
          </div>
        </div>
      </section>

      {/* Quick Start Guide */}
      <section style={{ padding: '60px 0' }}>
        <div className="container">
          <div style={{ maxWidth: '700px', margin: '0 auto' }}>
            <h2
              style={{
                fontSize: '1.75rem',
                fontWeight: '600',
                color: '#2D3748',
                fontFamily: "'Newsreader', Georgia, serif",
                textAlign: 'center',
                marginBottom: '40px',
              }}
            >
              Quick Start Guide
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {[
                {
                  step: '1',
                  title: 'Download & Extract',
                  description: 'Click the download button above. Extract the ZIP file to a folder on your computer (e.g., Documents).',
                },
                {
                  step: '2',
                  title: 'Open the App',
                  description: 'Open the extracted folder and double-click index.html. It will open in your browser.',
                },
                {
                  step: '3',
                  title: 'Create Your Data File',
                  description: 'On first launch, you\'ll create a local file to store your sessions. Pick any folder you like.',
                },
                {
                  step: '4',
                  title: 'Start Tracking',
                  description: 'Choose a timer mode (Pomodoro, 50/10, or Stopwatch), add a project, and hit Start!',
                },
              ].map((item) => (
                <div
                  key={item.step}
                  style={{
                    display: 'flex',
                    gap: '20px',
                    alignItems: 'flex-start',
                    padding: '24px',
                    backgroundColor: '#F7FAFC',
                    borderRadius: '12px',
                  }}
                >
                  <div
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '50%',
                      backgroundColor: '#008080',
                      color: 'white',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: '700',
                      flexShrink: 0,
                    }}
                  >
                    {item.step}
                  </div>
                  <div>
                    <h3
                      style={{
                        fontSize: '1.1rem',
                        fontWeight: '600',
                        color: '#2D3748',
                        marginBottom: '4px',
                      }}
                    >
                      {item.title}
                    </h3>
                    <p style={{ color: '#4A5568', lineHeight: '1.6' }}>
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Prototype Notice */}
      <section style={{ padding: '40px 0', backgroundColor: '#FFF8E8' }}>
        <div className="container">
          <div
            style={{
              maxWidth: '600px',
              margin: '0 auto',
              textAlign: 'center',
            }}
          >
            <MessageSquare
              size={32}
              style={{ color: '#C4841D', marginBottom: '16px' }}
            />
            <h3
              style={{
                fontSize: '1.25rem',
                fontWeight: '600',
                color: '#92400E',
                marginBottom: '12px',
              }}
            >
              This is an Early Access Release
            </h3>
            <p style={{ color: '#92400E', lineHeight: '1.7', marginBottom: '16px' }}>
              Your patience is appreciated as we refine the experience. Found a bug or have feedback?
              Use the built-in feedback option in the app (footer link) — your reports help make it better!
            </p>
          </div>
        </div>
      </section>

      {/* What's Next */}
      <section style={{ padding: '60px 0' }}>
        <div className="container">
          <div style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
            <h2
              style={{
                fontSize: '1.5rem',
                fontWeight: '600',
                color: '#2D3748',
                fontFamily: "'Newsreader', Georgia, serif",
                marginBottom: '24px',
              }}
            >
              Want More Productivity Tips?
            </h2>
            <p style={{ color: '#4A5568', marginBottom: '24px', lineHeight: '1.7' }}>
              I share AI productivity techniques, deep work strategies, and behind-the-scenes
              of building tools like this one.
            </p>
            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link
                href="/blog"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '12px 24px',
                  backgroundColor: '#008080',
                  color: 'white',
                  borderRadius: '8px',
                  textDecoration: 'none',
                  fontWeight: '600',
                }}
              >
                Read the Blog
                <ArrowRight size={18} />
              </Link>
              <Link
                href="/episodes"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '12px 24px',
                  backgroundColor: 'white',
                  color: '#008080',
                  borderRadius: '8px',
                  textDecoration: 'none',
                  fontWeight: '600',
                  border: '2px solid #008080',
                }}
              >
                Watch Episodes
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
