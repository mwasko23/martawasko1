'use client'

import { blogPosts } from '@/lib/blog-posts'
// import EmailCapture from '@/components/EmailCapture'  // Keeping for future use
import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'

export default function BlogPage() {
  const categories = [
    'Excel Horror Stories',
    'Automation Wins',
    'AI Tools',
    'Productivity Culture',
  ]
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

  // Category-specific gradients and colors
  const getCategoryStyle = (category: string) => {
    switch (category) {
      case 'Excel Horror Stories':
        return {
          gradient:
            'linear-gradient(135deg, rgba(239, 68, 68, 0.15) 0%, rgba(185, 28, 28, 0.15) 100%)',
          accentColor: '#ef4444',
          borderGradient: 'linear-gradient(135deg, #ef4444 0%, #b91c1c 100%)',
        }
      case 'Automation Wins':
        return {
          gradient:
            'linear-gradient(135deg, rgba(34, 197, 94, 0.15) 0%, rgba(21, 128, 61, 0.15) 100%)',
          accentColor: '#22c55e',
          borderGradient: 'linear-gradient(135deg, #22c55e 0%, #15803d 100%)',
        }
      case 'AI Tools':
        return {
          gradient:
            'linear-gradient(135deg, rgba(168, 85, 247, 0.15) 0%, rgba(124, 58, 237, 0.15) 100%)',
          accentColor: '#a855f7',
          borderGradient: 'linear-gradient(135deg, #a855f7 0%, #7c3aed 100%)',
        }
      case 'Productivity Culture':
        return {
          gradient:
            'linear-gradient(135deg, rgba(251, 146, 60, 0.15) 0%, rgba(234, 88, 12, 0.15) 100%)',
          accentColor: '#fb923c',
          borderGradient: 'linear-gradient(135deg, #fb923c 0%, #ea580c 100%)',
        }
      default:
        return {
          gradient:
            'linear-gradient(135deg, rgba(251, 146, 60, 0.1) 0%, rgba(168, 85, 247, 0.1) 100%)',
          accentColor: '#fb923c',
          borderGradient: 'linear-gradient(135deg, #fb923c 0%, #a855f7 100%)',
        }
    }
  }

  // Format date to human-friendly format - keeping for future use
  // const formatDate = (dateString: string) => {
  //   const date = new Date(dateString)
  //   return date.toLocaleDateString('en-US', {
  //     month: 'long',
  //     day: 'numeric',
  //     year: 'numeric',
  //   })
  // }

  // Filter posts based on selected category and date
  const today = new Date()
  today.setHours(23, 59, 59, 999) // Include all of today

  const filteredPosts = blogPosts
    .filter((post) => new Date(post.date) <= today) // Only show posts from today or earlier
    .filter((post) =>
      selectedCategory ? post.category === selectedCategory : true
    )
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()) // Sort by date, newest first

  return (
    <main>
      {/* Banner Image Section */}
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
              src="/public_images/blog.png"
              alt="Excel Hell Chronicles & Automation Insights"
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
        style={{ paddingTop: '0', paddingBottom: '60px' }}
      >
        <div className="container">
          <h1
            className="hero-title"
            style={{ fontSize: '3.5rem', marginBottom: '24px' }}
          >
            Excel Hell Chronicles &{' '}
            <span className="text-orange">Automation Insights</span>
          </h1>
          <p
            style={{
              fontSize: '1.25rem',
              color: '#94a3b8',
              maxWidth: '800px',
              margin: '0 auto',
            }}
          >
            Real stories from the trenches of spreadsheet slavery. Plus the
            automation strategies that set knowledge workers free. No fluff,
            just revolutionary truth.
          </p>
        </div>
      </section>

      {/* Categories Section */}
      <section
        style={{ padding: '40px 0', backgroundColor: 'rgba(30, 41, 59, 0.3)' }}
      >
        <div className="container">
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '16px',
              flexWrap: 'wrap',
              marginBottom: '32px',
            }}
          >
            {/* All button */}
            <button
              style={{
                padding: '10px 24px',
                borderRadius: '24px',
                border: `2px solid ${selectedCategory === null ? '#fb923c' : 'rgba(148, 163, 184, 0.2)'}`,
                background:
                  selectedCategory === null
                    ? 'rgba(251, 146, 60, 0.1)'
                    : 'transparent',
                color: selectedCategory === null ? '#fb923c' : '#94a3b8',
                fontSize: '0.875rem',
                fontWeight: '600',
                letterSpacing: '0.02em',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
              }}
              onClick={() => setSelectedCategory(null)}
              onMouseEnter={(e) => {
                if (selectedCategory !== null) {
                  e.currentTarget.style.borderColor = '#fb923c'
                  e.currentTarget.style.color = '#fb923c'
                  e.currentTarget.style.background = 'rgba(251, 146, 60, 0.1)'
                  e.currentTarget.style.transform = 'translateY(-2px)'
                }
              }}
              onMouseLeave={(e) => {
                if (selectedCategory !== null) {
                  e.currentTarget.style.borderColor = 'rgba(148, 163, 184, 0.2)'
                  e.currentTarget.style.color = '#94a3b8'
                  e.currentTarget.style.background = 'transparent'
                  e.currentTarget.style.transform = 'translateY(0)'
                }
              }}
            >
              All
            </button>
            {categories.map((category) => {
              const style = getCategoryStyle(category)
              const isSelected = selectedCategory === category
              return (
                <button
                  key={category}
                  style={{
                    padding: '10px 24px',
                    borderRadius: '24px',
                    border: `2px solid ${isSelected ? style.accentColor : `${style.accentColor}20`}`,
                    background: isSelected
                      ? `${style.accentColor}10`
                      : 'transparent',
                    color: isSelected ? style.accentColor : '#94a3b8',
                    fontSize: '0.875rem',
                    fontWeight: '600',
                    letterSpacing: '0.02em',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                  }}
                  className="category-filter"
                  onClick={() => setSelectedCategory(category)}
                  onMouseEnter={(e) => {
                    if (!isSelected) {
                      e.currentTarget.style.borderColor = style.accentColor
                      e.currentTarget.style.color = style.accentColor
                      e.currentTarget.style.background = `${style.accentColor}10`
                      e.currentTarget.style.transform = 'translateY(-2px)'
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isSelected) {
                      e.currentTarget.style.borderColor = `${style.accentColor}20`
                      e.currentTarget.style.color = '#94a3b8'
                      e.currentTarget.style.background = 'transparent'
                      e.currentTarget.style.transform = 'translateY(0)'
                    }
                  }}
                >
                  {category}
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* Blog Posts List - Single Column */}
      <section style={{ padding: '60px 0' }}>
        <div className="container">
          <div
            style={{
              maxWidth: '800px',
              margin: '0 auto',
              display: 'flex',
              flexDirection: 'column',
              gap: '24px',
            }}
          >
            {filteredPosts.map((post) => {
              const categoryStyle = getCategoryStyle(post.category)
              return (
                <article
                  key={post.slug}
                  className="blog-card"
                  style={{
                    backgroundColor: '#1e293b',
                    borderRadius: '12px',
                    border: '1px solid rgba(148, 163, 184, 0.1)',
                    transition: 'all 0.3s ease',
                    cursor: 'pointer',
                    position: 'relative',
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'row',
                    minHeight: '200px',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-4px)'
                    e.currentTarget.style.boxShadow = `0 12px 24px ${categoryStyle.accentColor}30`
                    e.currentTarget.style.borderColor =
                      categoryStyle.accentColor
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)'
                    e.currentTarget.style.boxShadow = 'none'
                    e.currentTarget.style.borderColor =
                      'rgba(148, 163, 184, 0.1)'
                  }}
                >
                  {/* Left side - Date and Category */}
                  <div
                    style={{
                      width: '200px',
                      padding: '24px',
                      borderRight: '1px solid rgba(148, 163, 184, 0.1)',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: categoryStyle.gradient,
                    }}
                  >
                    <div
                      style={{
                        fontSize: '1rem',
                        fontWeight: '500',
                        color: '#94a3b8',
                        marginBottom: '16px',
                        textAlign: 'center',
                      }}
                    >
                      {new Date(post.date).toLocaleDateString('en-US', {
                        month: 'long',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </div>
                    <span
                      style={{
                        fontSize: '0.75rem',
                        fontWeight: '600',
                        color: categoryStyle.accentColor,
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                        backgroundColor: `${categoryStyle.accentColor}15`,
                        padding: '4px 12px',
                        borderRadius: '12px',
                        border: `1px solid ${categoryStyle.accentColor}30`,
                        textAlign: 'center',
                      }}
                    >
                      {post.category}
                    </span>
                  </div>

                  {/* Right side - Content */}
                  <div style={{ flex: 1, padding: '24px' }}>
                    <h2
                      style={{
                        fontSize: '1.75rem',
                        fontWeight: '600',
                        marginBottom: '12px',
                        color: '#f1f5f9',
                        lineHeight: '1.3',
                      }}
                    >
                      {post.title}
                    </h2>
                    <p
                      style={{
                        color: '#94a3b8',
                        marginBottom: '16px',
                        lineHeight: '1.6',
                      }}
                    >
                      {post.excerpt}
                    </p>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '24px',
                      }}
                    >
                      <span style={{ fontSize: '0.875rem', color: '#64748b' }}>
                        {post.readTime}
                      </span>
                      <Link
                        href={`/blog/${post.slug}`}
                        style={{
                          color: categoryStyle.accentColor,
                          fontWeight: '500',
                          textDecoration: 'none',
                          transition: 'color 0.3s ease',
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.color = '#f97316'
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.color =
                            categoryStyle.accentColor
                        }}
                      >
                        Read More →
                      </Link>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* Add this CSS to your global styles or in a style tag for mobile responsiveness */}
      <style jsx>{`
        @media (max-width: 768px) {
          .blog-card {
            flex-direction: column !important;
            min-height: auto !important;
          }

          .blog-card > div:first-child {
            width: 100% !important;
            flex-direction: row !important;
            padding: 16px !important;
            border-right: none !important;
            border-bottom: 1px solid rgba(148, 163, 184, 0.1) !important;
            justify-content: space-between !important;
          }

          .blog-card > div:first-child > div:first-child {
            font-size: 1.5rem !important;
          }

          .blog-card h2 {
            font-size: 1.5rem !important;
          }
        }
      `}</style>

      {/* Newsletter Section - Removed duplicate EmailCapture */}
    </main>
  )
}
