'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'
import VideoEmbed from '@/components/VideoEmbed'
import { episodes, getLatestEpisode } from '@/lib/episodes'
import { blogPosts } from '@/lib/blog-posts'

export default function Home() {
  const latestEpisode = getLatestEpisode()
  const liveEpisodes = episodes.filter(ep => ep.status === 'live')
  const previousEpisodes = liveEpisodes.filter(ep => ep.slug !== latestEpisode?.slug)
  const upcomingEpisodes = episodes.filter(ep => ep.status === 'coming-soon')
  const recentPosts = blogPosts.slice(0, 3)

  const [firstName, setFirstName] = useState('')
  const [email, setEmail] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [error, setError] = useState('')

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return

    setIsLoading(true)
    setError('')

    try {
      const response = await fetch('/api/kit-subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, firstName, formType: 'newsletter' }),
      })

      if (response.ok) {
        setIsSuccess(true)
        setFirstName('')
        setEmail('')
      } else {
        setError('Something went wrong. Please try again.')
      }
    } catch {
      setError('Something went wrong. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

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
              src="/public_images/hero_image_banner.png"
              alt="HitIt.ai - Small tools, big freedom"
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
          paddingBottom: '80px',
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
            AI Education for the Thoughtful Mind
          </p>
          <h1
            style={{
              fontSize: '3.5rem',
              fontWeight: '600',
              marginBottom: '24px',
              lineHeight: '1.2',
              color: '#2D3748',
              fontFamily: "'Newsreader', Georgia, serif",
              maxWidth: '800px',
              margin: '0 auto 24px',
            }}
          >
            Your World Is Different Now.
            <br />
            <span style={{ color: '#008080' }}>Let&apos;s Make Sense of It Together.</span>
          </h1>
          <p
            style={{
              fontSize: '1.25rem',
              marginBottom: '40px',
              color: '#4A5568',
              maxWidth: '600px',
              margin: '0 auto 40px',
              lineHeight: '1.7',
            }}
          >
            Systems thinking, AI philosophy, and practical wisdom for navigating our rapidly changing landscape.
          </p>

          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link
              href="/episodes"
              className="btn-primary"
              style={{
                padding: '14px 32px',
                fontSize: '1.1rem',
              }}
            >
              Watch Episodes
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Video Section */}
      {latestEpisode && (
        <section
          style={{
            padding: '80px 0',
            backgroundColor: '#EDF2F7',
          }}
        >
          <div className="container">
            <div style={{ textAlign: 'center', marginBottom: '40px' }}>
              <span className="badge badge-teal" style={{ marginBottom: '16px' }}>
                Latest Episode
              </span>
              <h2
                style={{
                  fontSize: '2rem',
                  fontWeight: '600',
                  marginBottom: '12px',
                  color: '#2D3748',
                  fontFamily: "'Newsreader', Georgia, serif",
                }}
              >
                Episode {latestEpisode.episodeNumber}: {latestEpisode.title}
              </h2>
              <p style={{ color: '#4A5568', maxWidth: '600px', margin: '0 auto' }}>
                {latestEpisode.subtitle}
              </p>
            </div>

            <div style={{ maxWidth: '800px', margin: '0 auto' }}>
              <VideoEmbed
                videoId={latestEpisode.youtubeId}
                title={latestEpisode.title}
              />
            </div>

            <div style={{ textAlign: 'center', marginTop: '32px' }}>
              <p style={{ color: '#4A5568', marginBottom: '24px', maxWidth: '600px', margin: '0 auto 24px' }}>
                {latestEpisode.description}
              </p>
              <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', flexWrap: 'wrap' }}>
                {latestEpisode.topics.map((topic) => (
                  <span key={topic} className="badge badge-navy">
                    {topic}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Previous Episodes */}
      {previousEpisodes.length > 0 && (
        <section style={{ padding: '80px 0' }}>
          <div className="container">
            <div style={{ textAlign: 'center', marginBottom: '48px' }}>
              <h2
                style={{
                  fontSize: '2rem',
                  fontWeight: '600',
                  marginBottom: '12px',
                  color: '#2D3748',
                  fontFamily: "'Newsreader', Georgia, serif",
                }}
              >
                Previous Episodes
              </h2>
              <p style={{ color: '#4A5568' }}>
                Catch up on earlier episodes
              </p>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
                gap: '32px',
                maxWidth: '900px',
                margin: '0 auto',
              }}
            >
              {previousEpisodes.map((episode) => (
                <div
                  key={episode.slug}
                  style={{
                    backgroundColor: 'white',
                    borderRadius: '12px',
                    overflow: 'hidden',
                    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.06)',
                    border: '1px solid #E2E8F0',
                  }}
                >
                  <VideoEmbed
                    videoId={episode.youtubeId}
                    title={episode.title}
                  />
                  <div style={{ padding: '24px' }}>
                    <span className="badge badge-teal" style={{ marginBottom: '12px' }}>
                      Episode {episode.episodeNumber}
                    </span>
                    <h3
                      style={{
                        fontSize: '1.25rem',
                        fontWeight: '600',
                        marginBottom: '8px',
                        color: '#2D3748',
                        fontFamily: "'Newsreader', Georgia, serif",
                      }}
                    >
                      {episode.title}
                    </h3>
                    <p style={{ color: '#4A5568', fontSize: '0.95rem', lineHeight: '1.6' }}>
                      {episode.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Coming Soon Episodes */}
      {upcomingEpisodes.length > 0 && (
        <section style={{ padding: '80px 0', backgroundColor: '#EDF2F7' }}>
          <div className="container">
            <div style={{ textAlign: 'center', marginBottom: '48px' }}>
              <h2
                style={{
                  fontSize: '2rem',
                  fontWeight: '600',
                  marginBottom: '12px',
                  color: '#2D3748',
                  fontFamily: "'Newsreader', Georgia, serif",
                }}
              >
                Coming Soon
              </h2>
              <p style={{ color: '#4A5568' }}>
                More episodes in the works
              </p>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '24px',
                maxWidth: '800px',
                margin: '0 auto',
              }}
            >
              {upcomingEpisodes.map((episode) => (
                <div
                  key={episode.slug}
                  className="episode-card coming-soon"
                  style={{
                    padding: '32px',
                    borderLeft: '4px solid #E2E8F0',
                  }}
                >
                  <span className="badge badge-coming-soon" style={{ marginBottom: '16px' }}>
                    Coming Soon
                  </span>
                  <h3
                    style={{
                      fontSize: '1.25rem',
                      fontWeight: '600',
                      marginBottom: '8px',
                      color: '#2D3748',
                      fontFamily: "'Newsreader', Georgia, serif",
                    }}
                  >
                    Episode {episode.episodeNumber}: {episode.title}
                  </h3>
                  <p style={{ color: '#718096', fontSize: '0.95rem', marginBottom: '16px' }}>
                    {episode.subtitle}
                  </p>
                  <p style={{ color: '#4A5568', fontSize: '0.9rem' }}>
                    {episode.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Philosophy Teaser */}
      <section
        style={{
          padding: '80px 0',
          backgroundColor: '#e0f7fa',
        }}
      >
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '64px',
              alignItems: 'center',
              maxWidth: '1000px',
              margin: '0 auto',
            }}
          >
            <div>
              <span
                style={{
                  fontSize: '0.875rem',
                  fontWeight: '600',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: '#008080',
                }}
              >
                The Philosophy
              </span>
              <h2
                style={{
                  fontSize: '2.25rem',
                  fontWeight: '600',
                  marginBottom: '24px',
                  marginTop: '12px',
                  color: '#2D3748',
                  fontFamily: "'Newsreader', Georgia, serif",
                }}
              >
                Systems Thinking Meets Practical AI Wisdom
              </h2>
              <ul style={{ listStyle: 'none', padding: 0 }}>
                {[
                  'Shadow systems you already run',
                  'AI as tool, not oracle',
                  'Bottom-up transformation',
                  'Human judgment at the center',
                ].map((item) => (
                  <li
                    key={item}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      marginBottom: '16px',
                      color: '#4A5568',
                      fontSize: '1.1rem',
                    }}
                  >
                    <span
                      style={{
                        color: '#008080',
                        marginRight: '12px',
                        fontSize: '1.25rem',
                      }}
                    >
                      →
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href="/about"
                style={{
                  color: '#008080',
                  fontWeight: '600',
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  marginTop: '16px',
                }}
              >
                Learn more about the approach →
              </Link>
            </div>
            <div
              style={{
                backgroundColor: 'white',
                padding: '48px',
                borderRadius: '12px',
                textAlign: 'center',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.06)',
              }}
            >
              <div
                style={{
                  fontSize: '4rem',
                  marginBottom: '24px',
                }}
              >
                🧭
              </div>
              <h3
                style={{
                  fontSize: '1.5rem',
                  fontWeight: '600',
                  marginBottom: '12px',
                  color: '#2D3748',
                  fontFamily: "'Newsreader', Georgia, serif",
                }}
              >
                Navigate the New Landscape
              </h3>
              <p style={{ color: '#4A5568' }}>
                Understanding AI isn&apos;t about knowing all the tools. It&apos;s about developing the thinking that lets you use any of them well.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section style={{ padding: '80px 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <h2
              style={{
                fontSize: '2rem',
                fontWeight: '600',
                marginBottom: '12px',
                color: '#2D3748',
                fontFamily: "'Newsreader', Georgia, serif",
              }}
            >
              From the Blog
            </h2>
            <p style={{ color: '#4A5568' }}>
              Deeper dives into AI, systems thinking, and practical wisdom
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '24px',
              maxWidth: '1000px',
              margin: '0 auto',
            }}
          >
            {recentPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                style={{ textDecoration: 'none' }}
              >
                <article
                  className="card"
                  style={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                  }}
                >
                  <span className="badge badge-teal" style={{ marginBottom: '16px', alignSelf: 'flex-start' }}>
                    {post.category}
                  </span>
                  <h3
                    style={{
                      fontSize: '1.25rem',
                      fontWeight: '600',
                      marginBottom: '12px',
                      color: '#2D3748',
                      fontFamily: "'Newsreader', Georgia, serif",
                      lineHeight: '1.4',
                    }}
                  >
                    {post.title}
                  </h3>
                  <p
                    style={{
                      color: '#4A5568',
                      fontSize: '0.95rem',
                      lineHeight: '1.6',
                      flexGrow: 1,
                    }}
                  >
                    {post.excerpt.slice(0, 150)}...
                  </p>
                  <div
                    style={{
                      marginTop: '16px',
                      color: '#718096',
                      fontSize: '0.875rem',
                    }}
                  >
                    {post.readTime}
                  </div>
                </article>
              </Link>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '40px' }}>
            <Link href="/blog" className="btn-secondary">
              View All Posts
            </Link>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section
        id="subscribe"
        style={{
          padding: '80px 0',
          backgroundColor: '#FFF8E8',
        }}
      >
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
            One idea per week that changes how you see AI.
          </h2>
          <p
            style={{
              color: '#4A5568',
              marginBottom: '32px',
              maxWidth: '500px',
              margin: '0 auto 32px',
            }}
          >
            Join knowledge workers making sense of the shift.
          </p>
          {isSuccess ? (
            <div
              style={{
                backgroundColor: 'rgba(0, 128, 128, 0.1)',
                border: '1px solid #008080',
                borderRadius: '12px',
                padding: '24px',
                maxWidth: '500px',
                margin: '0 auto',
              }}
            >
              <p style={{ color: '#008080', fontWeight: '600', fontSize: '1.1rem' }}>
                Thanks for subscribing!
              </p>
              <p style={{ color: '#4A5568', marginTop: '8px' }}>
                Check your inbox to confirm your subscription.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubscribe}
              style={{
                display: 'flex',
                gap: '12px',
                justifyContent: 'center',
                flexWrap: 'wrap',
                maxWidth: '500px',
                margin: '0 auto',
              }}
            >
              <input
                type="text"
                placeholder="First name"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                style={{
                  padding: '14px 20px',
                  borderRadius: '8px',
                  border: '1px solid #E2E8F0',
                  fontSize: '1rem',
                  flex: '1',
                  minWidth: '150px',
                  backgroundColor: 'white',
                }}
              />
              <input
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                style={{
                  padding: '14px 20px',
                  borderRadius: '8px',
                  border: '1px solid #E2E8F0',
                  fontSize: '1rem',
                  flex: '1',
                  minWidth: '200px',
                  backgroundColor: 'white',
                }}
              />
              <button
                type="submit"
                disabled={isLoading}
                className="btn-primary"
                style={{
                  padding: '14px 28px',
                  whiteSpace: 'nowrap',
                  opacity: isLoading ? 0.7 : 1,
                }}
              >
                {isLoading ? 'Subscribing...' : 'Subscribe'}
              </button>
              {error && (
                <p style={{ width: '100%', color: '#E53E3E', fontSize: '0.9rem', marginTop: '8px' }}>
                  {error}
                </p>
              )}
            </form>
          )}
        </div>
      </section>

      <style jsx>{`
        @media (max-width: 768px) {
          .container > div[style*="grid-template-columns: 1fr 1fr"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </main>
  )
}
