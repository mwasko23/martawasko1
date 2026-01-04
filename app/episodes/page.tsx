'use client'

import Link from 'next/link'
import Image from 'next/image'
import VideoEmbed from '@/components/VideoEmbed'
import { episodes } from '@/lib/episodes'

export default function EpisodesPage() {
  const liveEpisodes = episodes.filter(ep => ep.status === 'live')
  const upcomingEpisodes = episodes.filter(ep => ep.status === 'coming-soon')

  return (
    <main style={{ minHeight: '100vh' }}>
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
              src="/public_images/marta_interface_walkthrough.png"
              alt="Video Episodes"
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
          <h1
            style={{
              fontSize: '3rem',
              fontWeight: '600',
              marginBottom: '16px',
              color: '#2D3748',
              fontFamily: "'Newsreader', Georgia, serif",
            }}
          >
            Episodes
          </h1>
          <p
            style={{
              fontSize: '1.25rem',
              color: '#4A5568',
              maxWidth: '600px',
              margin: '0 auto',
            }}
          >
            AI education, systems thinking, and practical wisdom for navigating the new landscape.
          </p>
        </div>
      </section>

      {/* Subscribe Banner */}
      <section
        style={{
          padding: '24px 0',
          backgroundColor: '#e0f7fa',
        }}
      >
        <div className="container">
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              gap: '24px',
              flexWrap: 'wrap',
            }}
          >
            <span style={{ color: '#2D3748', fontWeight: '500' }}>
              Subscribe on:
            </span>
            <a
              href="https://www.youtube.com/@Marta_Wasko"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                color: '#008080',
                textDecoration: 'none',
                fontWeight: '600',
              }}
            >
              📺 YouTube
            </a>
          </div>
        </div>
      </section>

      {/* Live Episodes */}
      <section style={{ padding: '80px 0' }}>
        <div className="container">
          {liveEpisodes.map((episode) => (
            <div
              key={episode.slug}
              style={{
                maxWidth: '900px',
                margin: '0 auto 64px',
              }}
            >
              <div style={{ marginBottom: '24px' }}>
                <span className="badge badge-teal" style={{ marginBottom: '12px' }}>
                  Episode {episode.episodeNumber}
                </span>
                <h2
                  style={{
                    fontSize: '2rem',
                    fontWeight: '600',
                    marginBottom: '8px',
                    color: '#2D3748',
                    fontFamily: "'Newsreader', Georgia, serif",
                  }}
                >
                  {episode.title}
                </h2>
                <p style={{ color: '#718096', fontSize: '1.1rem' }}>
                  {episode.subtitle}
                </p>
              </div>

              <VideoEmbed videoId={episode.youtubeId} title={episode.title} />

              <div style={{ marginTop: '24px' }}>
                <p style={{ color: '#4A5568', marginBottom: '16px', lineHeight: '1.7' }}>
                  {episode.description}
                </p>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {episode.topics.map((topic) => (
                    <span key={topic} className="badge badge-navy">
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Upcoming Episodes */}
      {upcomingEpisodes.length > 0 && (
        <section
          style={{
            padding: '80px 0',
            backgroundColor: '#EDF2F7',
          }}
        >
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
                More episodes in production
              </p>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '24px',
                maxWidth: '900px',
                margin: '0 auto',
              }}
            >
              {upcomingEpisodes.map((episode) => (
                <div
                  key={episode.slug}
                  className="card"
                  style={{
                    borderLeft: '4px solid #C4841D',
                  }}
                >
                  <span className="badge badge-amber" style={{ marginBottom: '16px' }}>
                    Episode {episode.episodeNumber} - Coming Soon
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
                  <p style={{ color: '#718096', fontSize: '0.95rem', marginBottom: '12px' }}>
                    {episode.subtitle}
                  </p>
                  <p style={{ color: '#4A5568', fontSize: '0.9rem' }}>
                    {episode.description}
                  </p>
                  <div style={{ marginTop: '16px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    {episode.topics.map((topic) => (
                      <span key={topic} className="badge badge-navy" style={{ fontSize: '0.75rem' }}>
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Newsletter CTA */}
      <section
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
            Get Notified of New Episodes
          </h2>
          <p
            style={{
              color: '#4A5568',
              marginBottom: '32px',
              maxWidth: '500px',
              margin: '0 auto 32px',
            }}
          >
            Subscribe to receive updates when new episodes drop, plus exclusive insights that don&apos;t make it to video.
          </p>
          <div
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
              type="email"
              placeholder="your@email.com"
              style={{
                padding: '14px 20px',
                borderRadius: '8px',
                border: '1px solid #E2E8F0',
                fontSize: '1rem',
                flex: '1',
                minWidth: '250px',
                backgroundColor: 'white',
              }}
            />
            <button
              className="btn-primary"
              style={{
                padding: '14px 28px',
                whiteSpace: 'nowrap',
              }}
            >
              Subscribe
            </button>
          </div>
          <p style={{ marginTop: '24px' }}>
            <Link
              href="https://www.youtube.com/@Marta_Wasko"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: '#008080',
                textDecoration: 'none',
                fontWeight: '500',
              }}
            >
              Or subscribe on YouTube →
            </Link>
          </p>
        </div>
      </section>
    </main>
  )
}
