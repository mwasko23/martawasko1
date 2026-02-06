'use client'

import { blogPosts } from '@/lib/blog-posts'
import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'

export default function BlogPage() {
  const categories = [
    'All',
    'Building in Public',
    'Automation Stories',
    'Automation Wins',
    'AI Tools',
    'Productivity Culture',
  ]
  const [selectedCategory, setSelectedCategory] = useState<string>('All')

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Building in Public':
        return '#7C3AED'
      case 'Automation Stories':
        return '#008080'
      case 'Automation Wins':
        return '#1E3A5F'
      case 'AI Tools':
        return '#C4841D'
      case 'Productivity Culture':
        return '#008080'
      default:
        return '#008080'
    }
  }

  const today = new Date()
  today.setHours(23, 59, 59, 999)

  const filteredPosts = blogPosts
    .filter((post) => new Date(post.date) <= today)
    .filter((post) =>
      selectedCategory === 'All' ? true : post.category === selectedCategory
    )
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  return (
    <main>
      {/* Banner Image Section */}
      <section style={{ paddingTop: '120px', paddingBottom: '40px' }}>
        <div className="container">
          <div
            style={{
              maxWidth: '900px',
              margin: '0 auto',
              borderRadius: '12px',
              overflow: 'hidden',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
              position: 'relative',
              height: '280px',
            }}
          >
            <Image
              src="/public_images/blog.png"
              alt="Blog - Automation Insights"
              width={900}
              height={280}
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
        style={{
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
            The Blog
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
            Insights & <span style={{ color: '#008080' }}>Ideas</span>
          </h1>
          <p
            style={{
              fontSize: '1.25rem',
              color: '#4A5568',
              maxWidth: '600px',
              margin: '0 auto',
            }}
          >
            Deeper dives into AI, systems thinking, and practical wisdom.
            No fluff, just thoughtful content.
          </p>
        </div>
      </section>

      {/* Categories Section */}
      <section style={{ padding: '24px 0', backgroundColor: '#EDF2F7' }}>
        <div className="container">
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '12px',
              flexWrap: 'wrap',
            }}
          >
            {categories.map((category) => {
              const isSelected = selectedCategory === category
              return (
                <button
                  key={category}
                  style={{
                    padding: '8px 20px',
                    borderRadius: '20px',
                    border: `2px solid ${isSelected ? '#008080' : '#E2E8F0'}`,
                    background: isSelected ? '#e0f7fa' : 'white',
                    color: isSelected ? '#008080' : '#4A5568',
                    fontSize: '0.875rem',
                    fontWeight: '500',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                  }}
                  onClick={() => setSelectedCategory(category)}
                  onMouseEnter={(e) => {
                    if (!isSelected) {
                      e.currentTarget.style.borderColor = '#008080'
                      e.currentTarget.style.color = '#008080'
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isSelected) {
                      e.currentTarget.style.borderColor = '#E2E8F0'
                      e.currentTarget.style.color = '#4A5568'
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

      {/* Blog Posts */}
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
              const categoryColor = getCategoryColor(post.category)
              return (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  style={{ textDecoration: 'none' }}
                >
                  <article
                    className="card"
                    style={{
                      borderLeft: `4px solid ${categoryColor}`,
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '12px',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '16px',
                        flexWrap: 'wrap',
                      }}
                    >
                      <span
                        className="badge"
                        style={{
                          backgroundColor: `${categoryColor}15`,
                          color: categoryColor,
                        }}
                      >
                        {post.category}
                      </span>
                      <span style={{ fontSize: '0.875rem', color: '#718096' }}>
                        {new Date(post.date).toLocaleDateString('en-US', {
                          month: 'long',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </span>
                      <span style={{ fontSize: '0.875rem', color: '#718096' }}>
                        {post.readTime}
                      </span>
                    </div>

                    <h2
                      style={{
                        fontSize: '1.5rem',
                        fontWeight: '600',
                        color: '#2D3748',
                        lineHeight: '1.4',
                        fontFamily: "'Newsreader', Georgia, serif",
                        margin: 0,
                      }}
                    >
                      {post.title}
                    </h2>

                    <p
                      style={{
                        color: '#4A5568',
                        lineHeight: '1.7',
                        margin: 0,
                      }}
                    >
                      {post.excerpt}
                    </p>

                    <span
                      style={{
                        color: '#008080',
                        fontWeight: '500',
                        fontSize: '0.95rem',
                      }}
                    >
                      Read more →
                    </span>
                  </article>
                </Link>
              )
            })}
          </div>

          {filteredPosts.length === 0 && (
            <div style={{ textAlign: 'center', padding: '60px 0' }}>
              <p style={{ color: '#718096', fontSize: '1.1rem' }}>
                No posts found in this category yet.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter CTA */}
      <section style={{ padding: '60px 0', backgroundColor: '#FFF8E8' }}>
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
            Want More?
          </h2>
          <p
            style={{
              color: '#4A5568',
              marginBottom: '32px',
              maxWidth: '500px',
              margin: '0 auto 32px',
            }}
          >
            Check out the video series for visual explorations of these ideas.
          </p>
          <Link href="/episodes" className="btn-primary">
            Watch Episodes
          </Link>
        </div>
      </section>
    </main>
  )
}
