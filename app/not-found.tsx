'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'

export default function NotFound() {
  const [searchFocused, setSearchFocused] = useState(false)
  const [cardHovered, setCardHovered] = useState(false)
  const [signalActive, setSignalActive] = useState(true)

  // Pulse animation for the signal
  useEffect(() => {
    const interval = setInterval(() => {
      setSignalActive((prev) => !prev)
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  const popularPosts = [
    {
      title: 'My Data Died: A Backup Horror Story',
      slug: 'my-data-died-backup-horror-story',
    },
    {
      title: 'When Life Gives You Outliers: A Data Scientist Takes the Bus',
      slug: 'when-life-gives-you-outliers',
    },
    {
      title: "Practice Being Happy: An Artist's Journey to Data Science",
      slug: 'practice-being-happy',
    },
  ]

  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '120px 24px 40px 24px',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background 404 Image */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '80%',
          maxWidth: '800px',
          opacity: 0.03,
          pointerEvents: 'none',
          zIndex: 0,
        }}
      >
        <img
          src="/public_images/404.png"
          alt=""
          style={{
            width: '100%',
            height: 'auto',
            filter: 'blur(1px)',
          }}
        />
      </div>

      {/* Signal Icon */}
      <div
        style={{
          position: 'absolute',
          top: '40px',
          right: '40px',
          opacity: signalActive ? 0.8 : 0.3,
          transition: 'opacity 1s ease-in-out',
          zIndex: 10,
        }}
      >
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
          <circle
            cx="12"
            cy="12"
            r="2"
            fill="#fb923c"
            opacity={signalActive ? '1' : '0.3'}
          >
            <animate
              attributeName="opacity"
              values="0.3;1;0.3"
              dur="2s"
              repeatCount="indefinite"
            />
          </circle>
          <path
            d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"
            fill="#fb923c"
            opacity="0.2"
          />
          <path
            d="M8.46 8.46c.78-.78 1.81-1.17 2.83-1.17s2.05.39 2.83 1.17"
            stroke="#fb923c"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity={signalActive ? '0.8' : '0.2'}
            style={{ transition: 'opacity 0.5s ease-in-out' }}
          />
          <path
            d="M5.64 5.64c1.56-1.56 3.61-2.35 5.66-2.35s4.1.78 5.66 2.35"
            stroke="#a855f7"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity={signalActive ? '0.6' : '0.1'}
            style={{ transition: 'opacity 0.5s ease-in-out 0.2s' }}
          />
        </svg>
      </div>

      {/* 404 Number - with more top spacing */}
      <div
        style={{
          fontSize: 'clamp(60px, 10vw, 80px)',
          fontWeight: '900',
          lineHeight: '1',
          marginBottom: '32px',
          background:
            'linear-gradient(135deg, #fb923c 0%, #f97316 25%, #ec4899 75%, #a855f7 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          opacity: 0.6,
          position: 'relative',
          zIndex: 1,
        }}
      >
        404
      </div>

      {/* Poetic Message Card - With shimmer effect on hover */}
      <div
        style={{
          maxWidth: '700px',
          width: '100%',
          marginBottom: '48px',
          padding: '2px',
          background: cardHovered
            ? 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 25%, #ec4899 50%, #a855f7 75%, #3b82f6 100%)'
            : 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 50%, #ec4899 100%)',
          backgroundSize: cardHovered ? '200% 200%' : '100% 100%',
          borderRadius: '24px',
          boxShadow: cardHovered
            ? '0 20px 80px rgba(139, 92, 246, 0.5), 0 0 120px rgba(236, 72, 153, 0.3)'
            : '0 20px 60px rgba(0, 0, 0, 0.3), 0 0 100px rgba(139, 92, 246, 0.3)',
          position: 'relative',
          overflow: 'hidden',
          transition: 'all 0.5s ease',
          animation: cardHovered ? 'shimmer 3s linear infinite' : 'none',
          zIndex: 1,
        }}
        onMouseEnter={() => setCardHovered(true)}
        onMouseLeave={() => setCardHovered(false)}
      >
        {/* Inner content container with dark background */}
        <div
          style={{
            background: 'rgba(15, 23, 42, 0.95)',
            borderRadius: '22px',
            padding: '40px',
            backdropFilter: 'blur(10px)',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Shimmer overlay */}
          {cardHovered && (
            <div
              style={{
                position: 'absolute',
                top: '-50%',
                left: '-50%',
                width: '200%',
                height: '200%',
                background:
                  'linear-gradient(45deg, transparent 30%, rgba(255, 255, 255, 0.05) 50%, transparent 70%)',
                animation: 'sweep 2s linear infinite',
                pointerEvents: 'none',
              }}
            />
          )}

          <h1
            style={{
              fontSize: 'clamp(2rem, 5vw, 2.5rem)',
              fontWeight: '800',
              color: '#ffffff',
              marginBottom: '32px',
              lineHeight: '1.3',
              textShadow: '0 2px 10px rgba(0, 0, 0, 0.3)',
              position: 'relative',
            }}
          >
            This page is not lost…
          </h1>

          <p
            style={{
              fontSize: 'clamp(1.125rem, 3.5vw, 1.375rem)',
              color: '#e2e8f0',
              lineHeight: '1.8',
              marginBottom: '24px',
              fontWeight: '500',
              opacity: 0.95,
              position: 'relative',
            }}
          >
            It&apos;s just exploring the edges of what could be.
          </p>

          <p
            style={{
              fontSize: 'clamp(1rem, 3vw, 1.25rem)',
              color: '#cbd5e1',
              lineHeight: '1.8',
              fontStyle: 'italic',
              fontWeight: '300',
              letterSpacing: '0.02em',
              opacity: 0.85,
              position: 'relative',
            }}
          >
            Like a thought that almost formed. A whisper in the code.
            <br />
            A signal — not yet received.
            <br />
            But still… it lingers.
          </p>
        </div>
      </div>

      {/* Search Bar */}
      <div
        style={{
          width: '100%',
          maxWidth: '500px',
          marginBottom: '48px',
          position: 'relative',
          zIndex: 1,
        }}
      >
        <form
          action="/blog"
          method="GET"
          style={{
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          <input
            type="text"
            name="search"
            placeholder="Search for what you seek..."
            style={{
              width: '100%',
              padding: '16px 24px',
              paddingRight: '60px',
              fontSize: '1rem',
              backgroundColor: searchFocused
                ? 'rgba(30, 41, 59, 0.8)'
                : 'rgba(30, 41, 59, 0.5)',
              border: `1px solid ${searchFocused ? '#fb923c' : 'rgba(148, 163, 184, 0.2)'}`,
              borderRadius: '12px',
              color: '#e2e8f0',
              outline: 'none',
              transition: 'all 0.3s ease',
            }}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
          />
          <button
            type="submit"
            style={{
              position: 'absolute',
              right: '8px',
              padding: '8px 16px',
              backgroundColor: 'transparent',
              border: 'none',
              cursor: 'pointer',
              fontSize: '1.5rem',
            }}
            aria-label="Search"
          >
            🔍
          </button>
        </form>
      </div>

      {/* Quick Actions */}
      <div
        style={{
          display: 'flex',
          gap: '24px',
          marginBottom: '60px',
          flexWrap: 'wrap',
          justifyContent: 'center',
          position: 'relative',
          zIndex: 1,
        }}
      >
        <Link href="/" style={{ textDecoration: 'none' }}>
          <GradientButton>Return Home</GradientButton>
        </Link>
        <Link href="/blog" style={{ textDecoration: 'none' }}>
          <GradientButton secondary>Explore Blog</GradientButton>
        </Link>
      </div>

      {/* Popular Posts - more compact */}
      <div
        style={{
          width: '100%',
          maxWidth: '600px',
          position: 'relative',
          zIndex: 1,
        }}
      >
        <p
          style={{
            fontSize: '1rem',
            fontWeight: '500',
            color: '#94a3b8',
            marginBottom: '20px',
          }}
        >
          Or visit these popular escape routes:
        </p>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
          }}
        >
          {popularPosts.map((post) => (
            <BlogPostLink key={post.slug} post={post} />
          ))}
        </div>
      </div>

      {/* Fun Easter Egg */}
      <div
        style={{
          marginTop: '60px',
          opacity: 0.6,
          fontSize: '1rem',
          color: '#94a3b8',
          position: 'relative',
          zIndex: 1,
          fontStyle: 'italic',
        }}
      >
        <p>Lost in Excel Hell? At least you found this page. 🎯</p>
      </div>

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes shimmer {
          0% {
            background-position: 0% 50%;
          }
          100% {
            background-position: 200% 50%;
          }
        }

        @keyframes sweep {
          0% {
            transform: translateX(-100%) translateY(-100%) rotate(45deg);
          }
          100% {
            transform: translateX(100%) translateY(100%) rotate(45deg);
          }
        }

        @keyframes pulse {
          0% {
            box-shadow: 0 4px 20px rgba(251, 146, 60, 0.4);
          }
          50% {
            box-shadow:
              0 4px 30px rgba(251, 146, 60, 0.6),
              0 0 40px rgba(251, 146, 60, 0.3);
          }
          100% {
            box-shadow: 0 4px 20px rgba(251, 146, 60, 0.4);
          }
        }
      `}</style>
    </main>
  )
}

// Gradient Button Component - unified style for both buttons
function GradientButton({
  children,
  secondary,
}: {
  children: React.ReactNode
  secondary?: boolean
}) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <button
      style={{
        padding: '12px 32px',
        fontSize: '1rem',
        fontWeight: '600',
        border: 'none',
        borderRadius: '8px',
        background: secondary
          ? isHovered
            ? 'linear-gradient(135deg, #8b5cf6 0%, #ec4899 50%, #fb923c 100%)'
            : 'linear-gradient(135deg, #a855f7 0%, #ec4899 50%, #fb923c 100%)'
          : isHovered
            ? 'linear-gradient(135deg, #fb923c 0%, #f97316 25%, #ec4899 75%, #a855f7 100%)'
            : 'linear-gradient(135deg, #fb923c 0%, #ec4899 50%, #a855f7 100%)',
        color: '#ffffff',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        transform: isHovered
          ? 'translateY(-2px) scale(1.02)'
          : 'translateY(0) scale(1)',
        boxShadow: isHovered
          ? '0 10px 30px rgba(0, 0, 0, 0.3), 0 0 40px rgba(236, 72, 153, 0.3)'
          : '0 4px 15px rgba(0, 0, 0, 0.2)',
        minWidth: '140px',
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {children}
    </button>
  )
}

// Blog Post Link Component - more compact
function BlogPostLink({ post }: { post: { title: string; slug: string } }) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <Link
      href={`/blog/${post.slug}`}
      style={{
        padding: '14px 20px',
        backgroundColor: isHovered
          ? 'rgba(30, 41, 59, 0.8)'
          : 'rgba(30, 41, 59, 0.5)',
        border: `1px solid ${isHovered ? 'rgba(251, 146, 60, 0.3)' : 'rgba(148, 163, 184, 0.1)'}`,
        borderRadius: '8px',
        textDecoration: 'none',
        color: '#e2e8f0',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        transition: 'all 0.3s ease',
        cursor: 'pointer',
        transform: isHovered ? 'translateX(8px)' : 'translateX(0)',
        boxShadow: isHovered ? '0 4px 15px rgba(251, 146, 60, 0.15)' : 'none',
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <span style={{ fontSize: '1rem' }}>{post.title}</span>
      <span style={{ fontSize: '1.25rem', opacity: 0.6 }}>→</span>
    </Link>
  )
}
