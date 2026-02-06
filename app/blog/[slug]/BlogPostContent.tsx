'use client'

import { BlogPost, getSeriesNavigation } from '@/lib/blog-posts'
import EmailCapture from '@/components/EmailCapture'
import Link from 'next/link'
import { useState } from 'react'
import { BlogAnalytics, trackPodcastClick, trackRelatedPostClick } from '@/components/analytics'

interface BlogPostContentProps {
  post: BlogPost
  relatedPosts: BlogPost[]
}

export default function BlogPostContent({
  post,
  relatedPosts,
}: BlogPostContentProps) {
  const [copyButtonText, setCopyButtonText] = useState('Copy Link')
  const [isCopied, setIsCopied] = useState(false)

  // Get series navigation info
  const seriesNav = post.series ? getSeriesNavigation(post.slug) : null

  const handleCopyLink = async () => {
    const shareUrl = `https://hitit.ai/blog/${post.slug}`
    try {
      await navigator.clipboard.writeText(shareUrl)
      setCopyButtonText('✅ Copied!')
      setIsCopied(true)
      setTimeout(() => {
        setCopyButtonText('Copy Link')
        setIsCopied(false)
      }, 2000)
    } catch (err) {
      console.error('Failed to copy:', err)
      // Fallback for older browsers
      const textArea = document.createElement('textarea')
      textArea.value = shareUrl
      document.body.appendChild(textArea)
      textArea.select()
      document.execCommand('copy')
      document.body.removeChild(textArea)
      setCopyButtonText('✅ Copied!')
      setIsCopied(true)
      setTimeout(() => {
        setCopyButtonText('Copy Link')
        setIsCopied(false)
      }, 2000)
    }
  }

  return (
    <main>
      {/* Analytics Tracking */}
      <BlogAnalytics 
        postTitle={post.title}
        postCategory={post.category}
        postTags={post.tags}
        readTime={post.readTime}
      />
      {/* Series Banner */}
      {seriesNav?.series && (
        <section
          style={{
            paddingTop: '120px',
            paddingBottom: '0',
            background: 'linear-gradient(135deg, #7C3AED10 0%, transparent 100%)',
          }}
        >
          <div className="container" style={{ maxWidth: '800px' }}>
            <Link
              href={`/blog/series/${seriesNav.series.slug}`}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '12px',
                padding: '16px 24px',
                background: 'white',
                borderRadius: '12px',
                border: '2px solid #7C3AED30',
                textDecoration: 'none',
                transition: 'all 0.2s ease',
              }}
            >
              <span
                style={{
                  background: '#7C3AED',
                  color: 'white',
                  fontSize: '0.75rem',
                  fontWeight: '600',
                  padding: '4px 10px',
                  borderRadius: '10px',
                }}
              >
                Part {seriesNav.series.order} of {seriesNav.totalPosts}
              </span>
              <span style={{ color: '#2D3748', fontWeight: '500' }}>
                {seriesNav.series.name}
              </span>
              <span style={{ color: '#7C3AED' }}>→</span>
            </Link>
          </div>
        </section>
      )}

      {/* Hero Section */}
      <section
        className="hero-section"
        style={{ paddingTop: seriesNav?.series ? '40px' : '140px', paddingBottom: '60px' }}
      >
        <div className="container" style={{ maxWidth: '800px' }}>
          {/* Category */}
          <div style={{ textAlign: 'center', marginBottom: '24px' }}>
            <span
              style={{
                fontSize: '0.875rem',
                fontWeight: '600',
                color: post.category === 'Building in Public' ? '#7C3AED' : '#008080',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
              }}
            >
              {post.category}
            </span>
          </div>

          {/* Title */}
          <h1
            className="hero-title"
            style={{
              fontSize: '3rem',
              marginBottom: '16px',
              lineHeight: '1.3',
              textAlign: 'center',
              color: '#2D3748',
            }}
          >
            {post.title}
          </h1>

          {/* Subtitle - Show if excerpt starts with a short subtitle-like sentence */}
          {(() => {
            // Check if excerpt has a subtitle pattern
            if (post.excerpt && post.excerpt.includes('. ')) {
              const firstSentence = post.excerpt.split('. ')[0] + '.'
              // If first sentence is short and punchy (likely a subtitle)
              if (firstSentence.length < 100) {
                return (
                  <p
                    style={{
                      fontSize: '1.5rem',
                      marginBottom: '32px',
                      lineHeight: '1.4',
                      textAlign: 'center',
                      color: '#1E3A5F',
                      fontWeight: '500',
                    }}
                  >
                    {firstSentence}
                  </p>
                )
              }
            }
            return null
          })()}

          {/* Author and Meta */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '24px',
              marginBottom: '48px',
              color: '#718096',
              fontSize: '0.875rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #008080, #1E3A5F)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.25rem',
                }}
              >
                {post.author.avatar}
              </div>
              <span style={{ fontWeight: '500', color: '#2D3748' }}>{post.author.name}</span>
            </div>
            <span>•</span>
            <span>
              {new Date(post.date).toLocaleDateString('en-US', {
                month: 'long',
                day: 'numeric',
                year: 'numeric',
              })}
            </span>
            <span>•</span>
            <span>{post.readTime}</span>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section style={{ padding: '0 0 80px' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          {/* Main Article Card */}
          <div
            style={{
              backgroundColor: 'white',
              padding: '48px',
              borderRadius: '12px',
              border: '1px solid #E2E8F0',
              position: 'relative',
              overflow: 'hidden',
              marginBottom: '48px',
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.06)',
            }}
          >
            {/* Top gradient border */}
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '4px',
                background: 'linear-gradient(135deg, #008080 0%, #1E3A5F 100%)',
              }}
            ></div>

            <article
              className="blog-content"
              style={{
                fontSize: '1.125rem',
                lineHeight: '1.7',
                color: '#4A5568',
              }}
            >
              <div
                dangerouslySetInnerHTML={{
                  __html: post.content
                    .trim()
                    .split('\n')
                    .map((line, lineIndex, lines) => {
                      // Convert markdown-like syntax to HTML with updated styling

                      // Special handling for "Ten Steps to Happiness" section in practice-being-happy post
                      if (
                        post.slug === 'practice-being-happy' &&
                        line === '### Ten Steps to Happiness'
                      ) {
                        // Find the steps that follow
                        let stepsHtml =
                          '<h3 style="font-size: 1.5rem; font-weight: 600; margin: 36px 0 20px; color: #008080;">Ten Steps to Happiness</h3>'
                        stepsHtml +=
                          '<div style="display: grid; gap: 16px; margin: 24px 0;">'

                        // Look for the next 5 lines that start with **Step
                        let stepCount = 0
                        for (
                          let i = lineIndex + 1;
                          i < lines.length && stepCount < 5;
                          i++
                        ) {
                          if (lines[i].startsWith('**Step')) {
                            const stepText = lines[i].replace(/\*\*/g, '')
                            const backgrounds = [
                              '#e0f7fa',
                              'rgba(30, 58, 95, 0.1)',
                              '#FFF8E8',
                              '#EDF2F7',
                              '#e0f7fa',
                            ]
                            const borderColors = [
                              '#008080',
                              '#1E3A5F',
                              '#C4841D',
                              '#008080',
                              '#1E3A5F',
                            ]

                            stepsHtml += `
                        <div style="
                          background: ${backgrounds[stepCount]};
                          border: 1px solid ${borderColors[stepCount]}30;
                          border-radius: 12px;
                          padding: 20px;
                          position: relative;
                          overflow: hidden;
                          transition: all 0.3s ease;
                        ">
                          <div style="
                            position: absolute;
                            top: 0;
                            left: 0;
                            width: 4px;
                            height: 100%;
                            background: ${borderColors[stepCount]};
                          "></div>
                          <p style="
                            margin: 0;
                            color: #2D3748;
                            font-size: 1.125rem;
                            font-weight: 600;
                            padding-left: 8px;
                          ">${stepText}</p>
                        </div>
                      `
                            stepCount++
                            lines[i] = '' // Clear this line so it doesn't get processed again
                          }
                        }

                        stepsHtml += '</div>'

                        // Find and include the "... and so on" line
                        for (let i = lineIndex + 1; i < lines.length; i++) {
                          if (lines[i].includes('... and so on')) {
                            stepsHtml += `<p style="margin-bottom: 20px; color: #718096; font-style: italic; font-size: 1.125rem; line-height: 1.7; text-align: center;">${lines[i]}</p>`
                            lines[i] = '' // Clear this line
                            break
                          }
                        }

                        return stepsHtml
                      }

                      if (line.startsWith('### ')) {
                        return `<h3 style="font-size: 1.5rem; font-weight: 600; margin: 36px 0 20px; color: #008080;">${line.substring(4)}</h3>`
                      } else if (line.startsWith('## ')) {
                        return `<h2 style="font-size: 2rem; font-weight: 700; margin: 48px 0 24px; color: #2D3748;">${line.substring(3)}</h2>`
                      } else if (line.startsWith('**') && line.endsWith('**')) {
                        return `<p style="margin-bottom: 20px;"><strong style="color: #008080; font-weight: 600;">${line.substring(2, line.length - 2)}</strong></p>`
                      } else if (line.includes('**')) {
                        return `<p style="margin-bottom: 20px; color: #4A5568; font-size: 1.125rem; line-height: 1.7;">${line.replace(/\*\*(.*?)\*\*/g, '<strong style="color: #008080; font-weight: 600;">$1</strong>')}</p>`
                      } else if (line.startsWith('> ')) {
                        return `<blockquote style="border-left: 4px solid #008080; padding-left: 24px; margin: 24px 0; font-style: italic; color: #2D3748; font-size: 1.125rem;">${line.substring(2)}</blockquote>`
                      } else if (line.startsWith('- ')) {
                        return `<li style="margin-bottom: 12px; color: #4A5568; font-size: 1.125rem; line-height: 1.7; margin-left: 24px;">${line.substring(2)}</li>`
                      } else if (line.startsWith('1. ')) {
                        return `<li style="margin-bottom: 12px; color: #4A5568; font-size: 1.125rem; line-height: 1.7; margin-left: 24px; list-style: decimal;">${line.substring(3)}</li>`
                      } else if (line.startsWith('*') && line.endsWith('*')) {
                        return `<p style="margin-bottom: 20px; color: #718096; font-style: italic; font-size: 1.125rem; line-height: 1.7;">${line.substring(1, line.length - 1)}</p>`
                      } else if (line.trim() === '---') {
                        return '<hr style="border: none; border-top: 1px solid #E2E8F0; margin: 48px 0;" />'
                      } else if (line.trim() === '') {
                        return ''
                      } else {
                        return `<p style="margin-bottom: 20px; color: #4A5568; font-size: 1.125rem; line-height: 1.7;">${line}</p>`
                      }
                    })
                    .join(''),
                }}
              />
            </article>
          </div>

          {/* Series Navigation */}
          {seriesNav?.series && (seriesNav.prevPost || seriesNav.nextPost) && (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: seriesNav.prevPost && seriesNav.nextPost ? '1fr 1fr' : '1fr',
                gap: '16px',
                marginBottom: '48px',
              }}
            >
              {seriesNav.prevPost && (
                <Link
                  href={`/blog/${seriesNav.prevPost.slug}`}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px',
                    padding: '24px',
                    background: '#7C3AED08',
                    border: '2px solid #7C3AED20',
                    borderRadius: '12px',
                    textDecoration: 'none',
                    transition: 'all 0.2s ease',
                  }}
                >
                  <span style={{ fontSize: '0.75rem', color: '#7C3AED', fontWeight: '600' }}>
                    ← Previous in Series
                  </span>
                  <span style={{ fontSize: '1rem', color: '#2D3748', fontWeight: '500', lineHeight: '1.4' }}>
                    {seriesNav.prevPost.title}
                  </span>
                </Link>
              )}
              {seriesNav.nextPost && (
                <Link
                  href={`/blog/${seriesNav.nextPost.slug}`}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px',
                    padding: '24px',
                    background: '#7C3AED08',
                    border: '2px solid #7C3AED20',
                    borderRadius: '12px',
                    textDecoration: 'none',
                    textAlign: 'right',
                    transition: 'all 0.2s ease',
                    marginLeft: seriesNav.prevPost ? '0' : 'auto',
                  }}
                >
                  <span style={{ fontSize: '0.75rem', color: '#7C3AED', fontWeight: '600' }}>
                    Next in Series →
                  </span>
                  <span style={{ fontSize: '1rem', color: '#2D3748', fontWeight: '500', lineHeight: '1.4' }}>
                    {seriesNav.nextPost.title}
                  </span>
                </Link>
              )}
            </div>
          )}

          {/* Tags Section - Updated styling */}
          <div
            style={{
              backgroundColor: '#EDF2F7',
              padding: '32px',
              borderRadius: '12px',
              border: '1px solid #E2E8F0',
              marginBottom: '48px',
            }}
          >
            <h4
              style={{
                fontSize: '1.25rem',
                fontWeight: '600',
                color: '#2D3748',
                marginBottom: '16px',
              }}
            >
              Tags
            </h4>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  style={{
                    padding: '8px 20px',
                    borderRadius: '20px',
                    backgroundColor: '#e0f7fa',
                    border: '1px solid #008080',
                    color: '#008080',
                    fontSize: '0.875rem',
                    fontWeight: '500',
                  }}
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Related Podcast Episode */}
          {post.relatedPodcastEpisode && (
            <div
              style={{
                backgroundColor: '#e0f7fa',
                border: '1px solid #008080',
                borderRadius: '12px',
                padding: '40px',
                marginBottom: '48px',
                textAlign: 'center',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '4px',
                  background:
                    'linear-gradient(135deg, #008080 0%, #1E3A5F 100%)',
                }}
              ></div>
              <h3
                style={{
                  fontSize: '1.5rem',
                  fontWeight: '600',
                  marginBottom: '16px',
                  color: '#2D3748',
                }}
              >
                🎙️ Listen to Related Podcast Episode
              </h3>
              <p
                style={{
                  color: '#4A5568',
                  marginBottom: '24px',
                  fontSize: '1.125rem',
                }}
              >
                Dive deeper into this topic in Episode{' '}
                {post.relatedPodcastEpisode} of our podcast.
              </p>
              <Link
                href="/episodes"
                className="btn-primary"
                onClick={() => trackPodcastClick(post.relatedPodcastEpisode, post.title)}
              >
                Listen to Episode {post.relatedPodcastEpisode} →
              </Link>
            </div>
          )}

          {/* Social Sharing - Updated styling */}
          <div
            style={{
              backgroundColor: '#FFF8E8',
              padding: '40px',
              borderRadius: '12px',
              border: '1px solid #E2E8F0',
              textAlign: 'center',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '4px',
                background: 'linear-gradient(135deg, #C4841D 0%, #008080 100%)',
              }}
            ></div>
            <h4
              style={{
                fontSize: '1.5rem',
                fontWeight: '600',
                marginBottom: '20px',
                color: '#2D3748',
              }}
            >
              Share This Article
            </h4>
            <p
              style={{
                color: '#4A5568',
                marginBottom: '24px',
                fontSize: '1rem',
              }}
            >
              Found this helpful? Share it with others who might benefit.
            </p>
            <div
              style={{
                display: 'flex',
                gap: '16px',
                justifyContent: 'center',
                flexWrap: 'wrap',
              }}
            >
              <button
                className="btn-primary"
                style={{
                  padding: '10px 24px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  transition: 'all 0.3s ease',
                }}
                onClick={() => {
                  const shareUrl = `https://hitit.ai/blog/${post.slug}`
                  window.open(
                    `https://linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`,
                    '_blank',
                    'width=600,height=600'
                  )
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)'
                  e.currentTarget.style.boxShadow =
                    '0 8px 20px rgba(196, 132, 29, 0.3)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)'
                  e.currentTarget.style.boxShadow = ''
                }}
              >
                <span style={{ fontSize: '1.2rem' }}>💼</span>
                Share on LinkedIn
              </button>
              <button
                className="btn-primary"
                style={{
                  padding: '10px 24px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  transition: 'all 0.3s ease',
                }}
                onClick={() => {
                  const shareUrl = `https://hitit.ai/blog/${post.slug}`
                  const shareText = encodeURIComponent(
                    `${post.title} by @martawasko`
                  )
                  window.open(
                    `https://twitter.com/intent/tweet?text=${shareText}&url=${encodeURIComponent(shareUrl)}`,
                    '_blank',
                    'width=600,height=400'
                  )
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)'
                  e.currentTarget.style.boxShadow =
                    '0 8px 20px rgba(196, 132, 29, 0.3)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)'
                  e.currentTarget.style.boxShadow = ''
                }}
              >
                <span style={{ fontSize: '1.2rem' }}>🐦</span>
                Share on X
              </button>
              <button
                className="btn-primary"
                style={{
                  padding: '10px 24px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  backgroundColor: isCopied ? '#22c55e' : '',
                  transition: 'all 0.3s ease',
                }}
                onClick={handleCopyLink}
                onMouseEnter={(e) => {
                  if (!isCopied) {
                    e.currentTarget.style.transform = 'translateY(-2px)'
                    e.currentTarget.style.boxShadow =
                      '0 8px 20px rgba(196, 132, 29, 0.3)'
                  }
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)'
                  e.currentTarget.style.boxShadow = ''
                }}
              >
                <span style={{ fontSize: '1.2rem' }}>
                  {isCopied ? '✅' : '🔗'}
                </span>
                {copyButtonText}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section
        style={{ padding: '80px 0', backgroundColor: '#e0f7fa' }}
      >
        <div
          className="container"
          style={{ maxWidth: '800px', textAlign: 'center' }}
        >
          <h2
            style={{
              fontSize: '2.5rem',
              fontWeight: '700',
              marginBottom: '24px',
              color: '#2D3748',
            }}
          >
            Stay <span style={{ color: '#008080' }}>Updated</span>
          </h2>
          <p
            style={{
              fontSize: '1.125rem',
              color: '#4A5568',
              marginBottom: '40px',
            }}
          >
            Get insights on AI, systems thinking, and practical wisdom delivered to your inbox.
          </p>
          <EmailCapture />
        </div>
      </section>

      {/* Related Posts Section */}
      <section style={{ padding: '80px 0', backgroundColor: '#EDF2F7' }}>
        <div className="container">
          <h2
            style={{
              fontSize: '2.5rem',
              fontWeight: '700',
              marginBottom: '48px',
              textAlign: 'center',
              color: '#2D3748',
            }}
          >
            Related <span style={{ color: '#008080' }}>Articles</span>
          </h2>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
              gap: '24px',
              maxWidth: '1200px',
              margin: '0 auto',
            }}
          >
            {relatedPosts.map((relatedPost) => {
              // Get category styles for light theme
              const getCategoryStyles = (category: string) => {
                switch (category) {
                  case 'Building in Public':
                    return {
                      borderColor: '#7C3AED',
                      badgeColor: '#7C3AED',
                      badgeBg: '#7C3AED15',
                    }
                  case 'Automation Stories':
                    return {
                      borderColor: '#008080',
                      badgeColor: '#008080',
                      badgeBg: '#e0f7fa',
                    }
                  case 'Automation Wins':
                    return {
                      borderColor: '#1E3A5F',
                      badgeColor: '#1E3A5F',
                      badgeBg: 'rgba(30, 58, 95, 0.1)',
                    }
                  case 'AI Tools':
                    return {
                      borderColor: '#C4841D',
                      badgeColor: '#C4841D',
                      badgeBg: '#FFF8E8',
                    }
                  case 'Productivity Culture':
                    return {
                      borderColor: '#008080',
                      badgeColor: '#008080',
                      badgeBg: '#e0f7fa',
                    }
                  default:
                    return {
                      borderColor: '#008080',
                      badgeColor: '#008080',
                      badgeBg: '#e0f7fa',
                    }
                }
              }

              const categoryStyle = getCategoryStyles(relatedPost.category)

              return (
                <Link
                  key={relatedPost.slug}
                  href={`/blog/${relatedPost.slug}`}
                  style={{ textDecoration: 'none' }}
                  onClick={() => trackRelatedPostClick(relatedPost.slug, post.title)}
                >
                  <article
                    className="card"
                    style={{
                      background: 'white',
                      borderRadius: '12px',
                      borderLeft: `4px solid ${categoryStyle.borderColor}`,
                      padding: '32px',
                      transition: 'all 0.3s ease',
                      cursor: 'pointer',
                      display: 'flex',
                      flexDirection: 'column',
                      height: '100%',
                      minHeight: '320px',
                    }}
                  >
                    {/* Category Badge */}
                    <div style={{ marginBottom: '16px' }}>
                      <span
                        style={{
                          fontSize: '0.75rem',
                          fontWeight: '600',
                          color: categoryStyle.badgeColor,
                          textTransform: 'uppercase',
                          letterSpacing: '0.05em',
                          padding: '6px 12px',
                          borderRadius: '20px',
                          backgroundColor: categoryStyle.badgeBg,
                          display: 'inline-block',
                        }}
                      >
                        {relatedPost.category}
                      </span>
                    </div>

                    {/* Title */}
                    <h3
                      style={{
                        fontSize: '1.25rem',
                        fontWeight: '600',
                        marginBottom: '16px',
                        color: '#2D3748',
                        lineHeight: '1.4',
                        fontFamily: "'Newsreader', Georgia, serif",
                      }}
                    >
                      {relatedPost.title}
                    </h3>

                    {/* Date and Read Time */}
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        marginBottom: '16px',
                        fontSize: '0.875rem',
                        color: '#718096',
                      }}
                    >
                      <span>
                        {new Date(relatedPost.date).toLocaleDateString(
                          'en-US',
                          {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric',
                          }
                        )}
                      </span>
                      <span>•</span>
                      <span>{relatedPost.readTime}</span>
                    </div>

                    {/* Excerpt */}
                    <p
                      style={{
                        color: '#4A5568',
                        marginBottom: '24px',
                        lineHeight: '1.6',
                        fontSize: '0.95rem',
                        flexGrow: 1,
                        overflow: 'hidden',
                        display: '-webkit-box',
                        WebkitLineClamp: 3,
                        WebkitBoxOrient: 'vertical',
                      }}
                    >
                      {relatedPost.excerpt}
                    </p>

                    {/* Read More Link */}
                    <div
                      style={{
                        color: '#008080',
                        fontWeight: '600',
                        fontSize: '0.95rem',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        marginTop: 'auto',
                      }}
                    >
                      Read More →
                    </div>
                  </article>
                </Link>
              )
            })}
          </div>
        </div>
      </section>
    </main>
  )
}
