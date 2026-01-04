'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Home, BookOpen, Search, ArrowRight } from 'lucide-react'

export default function NotFound() {
  const [searchFocused, setSearchFocused] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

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
        padding: '120px 24px 60px 24px',
        textAlign: 'center',
        background: 'linear-gradient(180deg, #e0f7fa 0%, #F7FAFC 50%, #ffffff 100%)',
        position: 'relative',
      }}
    >
      {/* Decorative circles */}
      <div
        style={{
          position: 'absolute',
          top: '10%',
          left: '5%',
          width: '200px',
          height: '200px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0, 128, 128, 0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '15%',
          right: '10%',
          width: '300px',
          height: '300px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(196, 132, 29, 0.06) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      {/* 404 Number */}
      <div
        style={{
          fontSize: 'clamp(100px, 20vw, 180px)',
          fontWeight: '900',
          lineHeight: '1',
          marginBottom: '24px',
          color: '#1E3A5F',
          opacity: 0.1,
          fontFamily: "'Newsreader', Georgia, serif",
          position: 'relative',
          zIndex: 1,
        }}
      >
        404
      </div>

      {/* Main Message Card */}
      <div
        style={{
          maxWidth: '600px',
          width: '100%',
          marginTop: '-60px',
          marginBottom: '40px',
          padding: '40px',
          backgroundColor: 'white',
          borderRadius: '16px',
          boxShadow: '0 4px 24px rgba(30, 58, 95, 0.08)',
          border: '1px solid rgba(0, 128, 128, 0.1)',
          position: 'relative',
          zIndex: 2,
        }}
      >
        <h1
          style={{
            fontSize: 'clamp(1.75rem, 4vw, 2.25rem)',
            fontWeight: '700',
            color: '#1E3A5F',
            marginBottom: '16px',
            fontFamily: "'Newsreader', Georgia, serif",
          }}
        >
          Page Not Found
        </h1>

        <p
          style={{
            fontSize: '1.1rem',
            color: '#4A5568',
            lineHeight: '1.7',
            marginBottom: '8px',
          }}
        >
          This page seems to have wandered off the path.
        </p>

        <p
          style={{
            fontSize: '1rem',
            color: '#718096',
            lineHeight: '1.6',
            fontStyle: 'italic',
          }}
        >
          Like a thought that almost formed — a signal not yet received.
        </p>
      </div>

      {/* Search Bar */}
      <div
        style={{
          width: '100%',
          maxWidth: '500px',
          marginBottom: '40px',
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
          <div
            style={{
              position: 'absolute',
              left: '16px',
              color: searchFocused ? '#008080' : '#718096',
              transition: 'color 0.2s ease',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <Search size={20} />
          </div>
          <input
            type="text"
            name="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search for what you're looking for..."
            style={{
              width: '100%',
              padding: '16px 24px',
              paddingLeft: '48px',
              fontSize: '1rem',
              backgroundColor: 'white',
              border: `2px solid ${searchFocused ? '#008080' : '#E2E8F0'}`,
              borderRadius: '12px',
              color: '#2D3748',
              outline: 'none',
              transition: 'all 0.2s ease',
              boxShadow: searchFocused
                ? '0 4px 12px rgba(0, 128, 128, 0.15)'
                : '0 2px 8px rgba(0, 0, 0, 0.04)',
            }}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
          />
          {searchQuery && (
            <button
              type="submit"
              style={{
                position: 'absolute',
                right: '8px',
                padding: '8px 16px',
                backgroundColor: '#008080',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                color: 'white',
                fontWeight: '600',
                fontSize: '0.9rem',
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
              }}
            >
              Search
              <ArrowRight size={16} />
            </button>
          )}
        </form>
      </div>

      {/* Quick Actions */}
      <div
        style={{
          display: 'flex',
          gap: '16px',
          marginBottom: '48px',
          flexWrap: 'wrap',
          justifyContent: 'center',
          position: 'relative',
          zIndex: 1,
        }}
      >
        <Link href="/" style={{ textDecoration: 'none' }}>
          <ActionButton primary icon={<Home size={18} />}>
            Return Home
          </ActionButton>
        </Link>
        <Link href="/blog" style={{ textDecoration: 'none' }}>
          <ActionButton icon={<BookOpen size={18} />}>
            Explore Blog
          </ActionButton>
        </Link>
      </div>

      {/* Popular Posts */}
      <div
        style={{
          width: '100%',
          maxWidth: '550px',
          position: 'relative',
          zIndex: 1,
        }}
      >
        <p
          style={{
            fontSize: '0.9rem',
            fontWeight: '600',
            color: '#718096',
            marginBottom: '16px',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
          }}
        >
          Popular Articles
        </p>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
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
          marginTop: '48px',
          padding: '12px 24px',
          backgroundColor: 'rgba(196, 132, 29, 0.1)',
          borderRadius: '8px',
          position: 'relative',
          zIndex: 1,
        }}
      >
        <p
          style={{
            fontSize: '0.95rem',
            color: '#92400E',
            fontStyle: 'italic',
          }}
        >
          Lost in Excel Hell? At least you found this page.
        </p>
      </div>
    </main>
  )
}

// Action Button Component
function ActionButton({
  children,
  primary,
  icon,
}: {
  children: React.ReactNode
  primary?: boolean
  icon?: React.ReactNode
}) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <button
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        padding: '14px 28px',
        fontSize: '1rem',
        fontWeight: '600',
        border: primary ? 'none' : '2px solid #008080',
        borderRadius: '10px',
        backgroundColor: primary
          ? isHovered
            ? '#006666'
            : '#008080'
          : isHovered
            ? 'rgba(0, 128, 128, 0.08)'
            : 'white',
        color: primary ? 'white' : '#008080',
        cursor: 'pointer',
        transition: 'all 0.2s ease',
        transform: isHovered ? 'translateY(-2px)' : 'translateY(0)',
        boxShadow: isHovered
          ? '0 6px 20px rgba(0, 128, 128, 0.25)'
          : '0 2px 8px rgba(0, 0, 0, 0.08)',
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {icon}
      {children}
    </button>
  )
}

// Blog Post Link Component
function BlogPostLink({ post }: { post: { title: string; slug: string } }) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <Link
      href={`/blog/${post.slug}`}
      style={{
        padding: '14px 20px',
        backgroundColor: isHovered ? 'rgba(0, 128, 128, 0.04)' : 'white',
        border: `1px solid ${isHovered ? 'rgba(0, 128, 128, 0.3)' : '#E2E8F0'}`,
        borderRadius: '10px',
        textDecoration: 'none',
        color: '#2D3748',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        transition: 'all 0.2s ease',
        cursor: 'pointer',
        transform: isHovered ? 'translateX(4px)' : 'translateX(0)',
        boxShadow: isHovered
          ? '0 4px 12px rgba(0, 128, 128, 0.1)'
          : '0 1px 4px rgba(0, 0, 0, 0.04)',
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <span style={{ fontSize: '0.95rem', fontWeight: '500' }}>{post.title}</span>
      <ArrowRight
        size={18}
        style={{
          color: isHovered ? '#008080' : '#A0AEC0',
          transition: 'color 0.2s ease',
        }}
      />
    </Link>
  )
}
