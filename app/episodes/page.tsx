'use client'

import Link from 'next/link'
import Image from 'next/image'
import VideoEmbed from '@/components/VideoEmbed'
import { getTutorials, getSeriesEpisodes } from '@/lib/episodes'

export default function EpisodesPage() {
  const tutorials = getTutorials()
  const seriesEpisodes = getSeriesEpisodes()
  const latestTutorial = tutorials[0]
  const otherTutorials = tutorials.slice(1)
  const liveSeriesEpisodes = seriesEpisodes.filter(ep => ep.status === 'live')
  const upcomingSeriesEpisodes = seriesEpisodes.filter(ep => ep.status === 'coming-soon')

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

      {/* Latest Video (Featured) */}
      {latestTutorial && (
        <section style={{ padding: '80px 0' }}>
          <div className="container">
            <div style={{ textAlign: 'center', marginBottom: '40px' }}>
              <span
                style={{
                  display: 'inline-block',
                  padding: '8px 16px',
                  backgroundColor: '#C4841D',
                  color: 'white',
                  borderRadius: '20px',
                  fontSize: '0.875rem',
                  fontWeight: '600',
                  marginBottom: '16px',
                }}
              >
                Latest Video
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
                {latestTutorial.title}
              </h2>
              <p style={{ color: '#718096', fontSize: '1.1rem' }}>
                {latestTutorial.subtitle}
              </p>
            </div>

            <div style={{ maxWidth: '800px', margin: '0 auto' }}>
              <VideoEmbed videoId={latestTutorial.youtubeId} title={latestTutorial.title} />
            </div>

            <div style={{ maxWidth: '800px', margin: '24px auto 0', textAlign: 'center' }}>
              <p style={{ color: '#4A5568', marginBottom: '16px', lineHeight: '1.7' }}>
                {latestTutorial.description}
              </p>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'center' }}>
                {latestTutorial.topics.map((topic) => (
                  <span key={topic} className="badge badge-amber">
                    {topic}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Tutorials Section */}
      {otherTutorials.length > 0 && (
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
                Tutorials & Demos
              </h2>
              <p style={{ color: '#4A5568' }}>
                Quick, practical demonstrations you can follow along with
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
              {otherTutorials.map((tutorial) => (
                <div
                  key={tutorial.slug}
                  style={{
                    backgroundColor: 'white',
                    borderRadius: '12px',
                    overflow: 'hidden',
                    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.06)',
                  }}
                >
                  <VideoEmbed videoId={tutorial.youtubeId} title={tutorial.title} />
                  <div style={{ padding: '24px' }}>
                    <span className="badge badge-amber" style={{ marginBottom: '12px' }}>
                      Tutorial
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
                      {tutorial.title}
                    </h3>
                    <p style={{ color: '#4A5568', fontSize: '0.95rem', lineHeight: '1.6' }}>
                      {tutorial.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Series Section */}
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
              The Series: AI for Knowledge Workers
            </h2>
            <p style={{ color: '#4A5568', maxWidth: '600px', margin: '0 auto' }}>
              A structured learning path for using AI effectively behind the firewall.
              Start from Episode 0 and work your way through.
            </p>
          </div>

          {/* Live Series Episodes */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
              gap: '32px',
              maxWidth: '1100px',
              margin: '0 auto',
            }}
          >
            {liveSeriesEpisodes.map((episode) => (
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
                <VideoEmbed videoId={episode.youtubeId} title={episode.title} />
                <div style={{ padding: '24px' }}>
                  <span className="badge badge-teal" style={{ marginBottom: '12px' }}>
                    Episode {episode.episodeNumber}
                  </span>
                  <h3
                    style={{
                      fontSize: '1.15rem',
                      fontWeight: '600',
                      marginBottom: '8px',
                      color: '#2D3748',
                      fontFamily: "'Newsreader', Georgia, serif",
                    }}
                  >
                    {episode.title}
                  </h3>
                  <p style={{ color: '#4A5568', fontSize: '0.9rem', lineHeight: '1.6' }}>
                    {episode.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Coming Soon Series Episodes */}
          {upcomingSeriesEpisodes.length > 0 && (
            <div style={{ marginTop: '48px' }}>
              <h3
                style={{
                  fontSize: '1.5rem',
                  fontWeight: '600',
                  marginBottom: '24px',
                  color: '#718096',
                  fontFamily: "'Newsreader', Georgia, serif",
                  textAlign: 'center',
                }}
              >
                Coming Soon
              </h3>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                  gap: '24px',
                  maxWidth: '900px',
                  margin: '0 auto',
                }}
              >
                {upcomingSeriesEpisodes.map((episode) => (
                  <div
                    key={episode.slug}
                    className="card"
                    style={{
                      borderLeft: '4px solid #E2E8F0',
                      opacity: 0.8,
                    }}
                  >
                    <span className="badge badge-coming-soon" style={{ marginBottom: '12px' }}>
                      Episode {episode.episodeNumber} - Coming Soon
                    </span>
                    <h4
                      style={{
                        fontSize: '1.1rem',
                        fontWeight: '600',
                        marginBottom: '8px',
                        color: '#4A5568',
                        fontFamily: "'Newsreader', Georgia, serif",
                      }}
                    >
                      {episode.title}
                    </h4>
                    <p style={{ color: '#718096', fontSize: '0.9rem' }}>
                      {episode.subtitle}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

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
