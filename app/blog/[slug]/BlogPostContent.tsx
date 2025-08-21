'use client'

import { BlogPost } from '@/lib/blog-posts'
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
      {/* Hero Section */}
      <section
        className="hero-section"
        style={{ paddingTop: '140px', paddingBottom: '60px' }}
      >
        <div className="container" style={{ maxWidth: '800px' }}>
          {/* Category */}
          <div style={{ textAlign: 'center', marginBottom: '24px' }}>
            <span
              style={{
                fontSize: '0.875rem',
                fontWeight: '600',
                color: '#fb923c',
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
            }}
          >
            <span className="text-orange">{post.title}</span>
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
                      color: '#a855f7',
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
              color: '#94a3b8',
              fontSize: '0.875rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #fb923c, #ef4444)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.25rem',
                }}
              >
                {post.author.avatar}
              </div>
              <span style={{ fontWeight: '500' }}>{post.author.name}</span>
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
              backgroundColor: '#1e293b',
              padding: '48px',
              borderRadius: '12px',
              border: '1px solid rgba(148, 163, 184, 0.1)',
              position: 'relative',
              overflow: 'hidden',
              marginBottom: '48px',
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
                background: 'linear-gradient(135deg, #fb923c 0%, #a855f7 100%)',
              }}
            ></div>

            <article
              className="blog-content"
              style={{
                fontSize: '1.125rem',
                lineHeight: '1.7',
                color: '#e2e8f0',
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
                          '<h3 style="font-size: 1.5rem; font-weight: 600; margin: 36px 0 20px; color: #fb923c;">Ten Steps to Happiness</h3>'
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
                            // const stepNumber = stepCount + 1  // Not used but keeping for reference
                            const gradients = [
                              'linear-gradient(135deg, rgba(239, 68, 68, 0.1) 0%, rgba(185, 28, 28, 0.1) 100%)',
                              'linear-gradient(135deg, rgba(168, 85, 247, 0.1) 0%, rgba(124, 58, 237, 0.1) 100%)',
                              'linear-gradient(135deg, rgba(59, 130, 246, 0.1) 0%, rgba(37, 99, 235, 0.1) 100%)',
                              'linear-gradient(135deg, rgba(34, 197, 94, 0.1) 0%, rgba(21, 128, 61, 0.1) 100%)',
                              'linear-gradient(135deg, rgba(251, 146, 60, 0.1) 0%, rgba(234, 88, 12, 0.1) 100%)',
                            ]
                            const borderColors = [
                              '#ef4444',
                              '#a855f7',
                              '#3b82f6',
                              '#22c55e',
                              '#fb923c',
                            ]

                            stepsHtml += `
                        <div style="
                          background: ${gradients[stepCount]};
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
                            color: #f1f5f9;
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
                            stepsHtml += `<p style="margin-bottom: 20px; color: #94a3b8; font-style: italic; font-size: 1.125rem; line-height: 1.7; text-align: center;">${lines[i]}</p>`
                            lines[i] = '' // Clear this line
                            break
                          }
                        }

                        return stepsHtml
                      }

                      if (line.startsWith('### ')) {
                        return `<h3 style="font-size: 1.5rem; font-weight: 600; margin: 36px 0 20px; color: #fb923c;">${line.substring(4)}</h3>`
                      } else if (line.startsWith('## ')) {
                        return `<h2 style="font-size: 2rem; font-weight: 700; margin: 48px 0 24px; color: #f1f5f9;">${line.substring(3)}</h2>`
                      } else if (line.startsWith('**') && line.endsWith('**')) {
                        return `<p style="margin-bottom: 20px;"><strong style="color: #fb923c; font-weight: 600;">${line.substring(2, line.length - 2)}</strong></p>`
                      } else if (line.includes('**')) {
                        return `<p style="margin-bottom: 20px; color: #94a3b8; font-size: 1.125rem; line-height: 1.7;">${line.replace(/\*\*(.*?)\*\*/g, '<strong style="color: #fb923c; font-weight: 600;">$1</strong>')}</p>`
                      } else if (line.startsWith('> ')) {
                        return `<blockquote style="border-left: 4px solid #fb923c; padding-left: 24px; margin: 24px 0; font-style: italic; color: #e2e8f0; font-size: 1.125rem;">${line.substring(2)}</blockquote>`
                      } else if (line.startsWith('- ')) {
                        return `<li style="margin-bottom: 12px; color: #94a3b8; font-size: 1.125rem; line-height: 1.7; margin-left: 24px;">${line.substring(2)}</li>`
                      } else if (line.startsWith('1. ')) {
                        return `<li style="margin-bottom: 12px; color: #94a3b8; font-size: 1.125rem; line-height: 1.7; margin-left: 24px; list-style: decimal;">${line.substring(3)}</li>`
                      } else if (line.startsWith('*') && line.endsWith('*')) {
                        return `<p style="margin-bottom: 20px; color: #94a3b8; font-style: italic; font-size: 1.125rem; line-height: 1.7;">${line.substring(1, line.length - 1)}</p>`
                      } else if (line.trim() === '---') {
                        return '<hr style="border: none; border-top: 1px solid rgba(148, 163, 184, 0.2); margin: 48px 0;" />'
                      } else if (line.trim() === '') {
                        return ''
                      } else {
                        return `<p style="margin-bottom: 20px; color: #94a3b8; font-size: 1.125rem; line-height: 1.7;">${line}</p>`
                      }
                    })
                    .join(''),
                }}
              />
            </article>
          </div>

          {/* Tags Section - Updated styling */}
          <div
            style={{
              backgroundColor: '#1e293b',
              padding: '32px',
              borderRadius: '12px',
              border: '1px solid rgba(148, 163, 184, 0.1)',
              marginBottom: '48px',
            }}
          >
            <h4
              style={{
                fontSize: '1.25rem',
                fontWeight: '600',
                color: '#f1f5f9',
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
                    backgroundColor: 'rgba(251, 146, 60, 0.1)',
                    border: '1px solid rgba(251, 146, 60, 0.2)',
                    color: '#fb923c',
                    fontSize: '0.875rem',
                    fontWeight: '500',
                  }}
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Related Podcast Episode - Already well styled */}
          {post.relatedPodcastEpisode && (
            <div
              style={{
                backgroundColor: '#1e293b',
                border: '1px solid rgba(251, 146, 60, 0.3)',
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
                    'linear-gradient(135deg, #fb923c 0%, #a855f7 100%)',
                }}
              ></div>
              <h3
                style={{
                  fontSize: '1.5rem',
                  fontWeight: '600',
                  marginBottom: '16px',
                  color: '#f1f5f9',
                }}
              >
                🎙️ Listen to Related Podcast Episode
              </h3>
              <p
                style={{
                  color: '#94a3b8',
                  marginBottom: '24px',
                  fontSize: '1.125rem',
                }}
              >
                Dive deeper into this topic in Episode{' '}
                {post.relatedPodcastEpisode} of our podcast journey from Excel
                Hell to automation freedom.
              </p>
              <Link 
                href="/podcast" 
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
              backgroundColor: '#1e293b',
              padding: '40px',
              borderRadius: '12px',
              border: '1px solid rgba(148, 163, 184, 0.1)',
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
                background: 'linear-gradient(135deg, #fb923c 0%, #a855f7 100%)',
              }}
            ></div>
            <h4
              style={{
                fontSize: '1.5rem',
                fontWeight: '600',
                marginBottom: '20px',
                color: '#f1f5f9',
              }}
            >
              Share the Revolution
            </h4>
            <p
              style={{
                color: '#94a3b8',
                marginBottom: '24px',
                fontSize: '1rem',
              }}
            >
              Help others escape Excel Hell by sharing this post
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
                    '0 8px 20px rgba(251, 146, 60, 0.3)'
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
                    `${post.title} - Escape Excel Hell with @martawasko`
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
                    '0 8px 20px rgba(251, 146, 60, 0.3)'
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
                      '0 8px 20px rgba(251, 146, 60, 0.3)'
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

      {/* Newsletter Section - Add alternating background */}
      <section
        style={{ padding: '80px 0', backgroundColor: 'rgba(15, 23, 42, 0.5)' }}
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
            }}
          >
            Join the <span className="text-orange">Excel Liberation</span>{' '}
            Movement
          </h2>
          <p
            style={{
              fontSize: '1.125rem',
              color: '#94a3b8',
              marginBottom: '40px',
            }}
          >
            Get weekly automation insights, Excel escape strategies, and early
            access to our revolutionary tools.
          </p>
          <EmailCapture />
        </div>
      </section>

      {/* Related Posts Section - Updated card styling */}
      <section style={{ padding: '80px 0' }}>
        <div className="container">
          <h2
            style={{
              fontSize: '2.5rem',
              fontWeight: '700',
              marginBottom: '48px',
              textAlign: 'center',
            }}
          >
            Related <span className="text-orange">Escape</span>{' '}
            <span className="text-purple">Routes</span>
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
              // Get category styles
              const getCategoryStyles = (category: string) => {
                switch (category) {
                  case 'Excel Horror Stories':
                    return {
                      gradient:
                        'linear-gradient(135deg, rgba(239, 68, 68, 0.2) 0%, rgba(185, 28, 28, 0.3) 100%)',
                      color: '#ef4444',
                      borderColor: 'rgba(239, 68, 68, 0.3)',
                    }
                  case 'Automation Wins':
                    return {
                      gradient:
                        'linear-gradient(135deg, rgba(34, 197, 94, 0.2) 0%, rgba(21, 128, 61, 0.3) 100%)',
                      color: '#22c55e',
                      borderColor: 'rgba(34, 197, 94, 0.3)',
                    }
                  case 'AI Tools':
                    return {
                      gradient:
                        'linear-gradient(135deg, rgba(168, 85, 247, 0.2) 0%, rgba(124, 58, 237, 0.3) 100%)',
                      color: '#a855f7',
                      borderColor: 'rgba(168, 85, 247, 0.3)',
                    }
                  case 'Productivity Culture':
                    return {
                      gradient:
                        'linear-gradient(135deg, rgba(251, 146, 60, 0.2) 0%, rgba(234, 88, 12, 0.3) 100%)',
                      color: '#fb923c',
                      borderColor: 'rgba(251, 146, 60, 0.3)',
                    }
                  default:
                    return {
                      gradient:
                        'linear-gradient(135deg, rgba(251, 146, 60, 0.2) 0%, rgba(234, 88, 12, 0.3) 100%)',
                      color: '#fb923c',
                      borderColor: 'rgba(251, 146, 60, 0.3)',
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
                    className="related-post-card"
                    style={{
                      background: categoryStyle.gradient,
                      borderRadius: '12px',
                      border: `1px solid ${categoryStyle.borderColor}`,
                      padding: '32px',
                      transition: 'all 0.3s ease',
                      cursor: 'pointer',
                      position: 'relative',
                      overflow: 'hidden',
                      display: 'flex',
                      flexDirection: 'column',
                      height: '100%',
                      minHeight: '380px',
                      backdropFilter: 'blur(10px)',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-4px)'
                      e.currentTarget.style.boxShadow = `0 12px 24px ${categoryStyle.borderColor}`
                      e.currentTarget.style.borderColor = categoryStyle.color
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)'
                      e.currentTarget.style.boxShadow = 'none'
                      e.currentTarget.style.borderColor =
                        categoryStyle.borderColor
                    }}
                  >
                    {/* Top gradient border */}
                    <div
                      style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        height: '3px',
                        background: `linear-gradient(90deg, ${categoryStyle.color} 0%, transparent 100%)`,
                        opacity: 0.8,
                      }}
                    ></div>

                    {/* Category Badge */}
                    <div style={{ marginBottom: '16px' }}>
                      <span
                        style={{
                          fontSize: '0.75rem',
                          fontWeight: '700',
                          color: categoryStyle.color,
                          textTransform: 'uppercase',
                          letterSpacing: '0.1em',
                          padding: '6px 12px',
                          borderRadius: '4px',
                          backgroundColor: 'rgba(30, 41, 59, 0.5)',
                          display: 'inline-block',
                        }}
                      >
                        {relatedPost.category}
                      </span>
                    </div>

                    {/* Title */}
                    <h3
                      style={{
                        fontSize: '1.5rem',
                        fontWeight: '700',
                        marginBottom: '16px',
                        color: '#f1f5f9',
                        lineHeight: '1.3',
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
                        color: '#94a3b8',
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
                        color: '#cbd5e1',
                        marginBottom: '24px',
                        lineHeight: '1.6',
                        fontSize: '1rem',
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
                        color: categoryStyle.color,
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
