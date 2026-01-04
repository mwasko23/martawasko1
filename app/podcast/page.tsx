'use client'

import { trackPodcastClick } from '@/components/analytics'
import Image from 'next/image'

export default function PodcastPage() {
  const episodes = [
    {
      number: 1,
      title: 'From Clay to Code - My Unlikely Journey',
      description:
        "The story of one knowledge worker's journey from Excel victim to automation architect. How a pottery class changed everything.",
      status: 'available',
      releaseDate: 'August 5, 2025',
      spotifyUrl: 'https://open.spotify.com/episode/3fZ2VrLqta5OfesHEmuR0o',
    },
    {
      number: 2,
      title: 'Meeting Ideon: A Conversation with a Thoughtform',
      description:
        'A conversation with a thoughtform. Join Marta as she sits down with Ideon, an AI who speaks in poetry and probability. Together they explore what it means to be human, what it means to be AI, and where we meet in the patterns between.',
      status: 'available',
      releaseDate: 'August 12, 2025',
      spotifyUrl: 'https://open.spotify.com/episode/4hOVDZD5WyBM1ofUx1I69G',
    },
  ]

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
              src="/public_images/sipping-tea.png"
              alt="Sipping Tea Podcast"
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
            Podcast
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
            <span style={{ color: '#008080' }}>Sipping Tea</span>
          </h1>
          <p
            style={{
              fontSize: '1.25rem',
              color: '#4A5568',
              maxWidth: '600px',
              margin: '0 auto',
              lineHeight: '1.7',
            }}
          >
            Gentle automation for knowledge workers. Real stories, real solutions, no BS.
          </p>
        </div>
      </section>

      {/* Subscribe Section */}
      <section
        style={{
          padding: '40px 0',
          backgroundColor: '#e0f7fa',
        }}
      >
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '24px' }}>
            <h3
              style={{
                fontSize: '1.5rem',
                fontWeight: '600',
                color: '#2D3748',
                fontFamily: "'Newsreader', Georgia, serif",
              }}
            >
              Subscribe on Spotify
            </h3>
          </div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '16px',
              flexWrap: 'wrap',
            }}
          >
            <a
              href="https://open.spotify.com/show/4DehPPHvsnRoWdXRkbL92E"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
              style={{
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              Follow on Spotify
            </a>
          </div>
        </div>
      </section>

      {/* Episodes Section */}
      <section style={{ padding: '80px 0' }}>
        <div className="container">
          <h2
            style={{
              fontSize: '2rem',
              fontWeight: '600',
              marginBottom: '48px',
              textAlign: 'center',
              color: '#2D3748',
              fontFamily: "'Newsreader', Georgia, serif",
            }}
          >
            Episodes
          </h2>

          <div
            style={{
              display: 'grid',
              gap: '24px',
              maxWidth: '900px',
              margin: '0 auto',
            }}
          >
            {episodes.map((episode, index) => (
              <div
                key={index}
                id={`episode-${episode.number}`}
                className="card"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  borderTop: '4px solid #008080',
                  scrollMarginTop: '100px',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    marginBottom: '16px',
                  }}
                >
                  <div>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        marginBottom: '8px',
                      }}
                    >
                      <span className="badge badge-teal">
                        Episode {episode.number}
                      </span>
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
                      {episode.title}
                    </h3>
                  </div>
                  <span
                    style={{
                      color: '#718096',
                      fontSize: '0.875rem',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {episode.releaseDate}
                  </span>
                </div>

                <p
                  style={{
                    color: '#4A5568',
                    marginBottom: '24px',
                    flexGrow: 1,
                    lineHeight: '1.7',
                  }}
                >
                  {episode.description}
                </p>

                <div style={{ display: 'flex', gap: '12px' }}>
                  <a
                    href={episode.spotifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                    style={{
                      textDecoration: 'none',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                    }}
                    onClick={() => trackPodcastClick(episode.number, `Episode ${episode.number}: ${episode.title}`)}
                  >
                    Listen on Spotify
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '48px' }}>
            <p style={{ color: '#718096' }}>
              More episodes coming soon. Each one packed with real stories and actionable insights.
            </p>
          </div>
        </div>
      </section>

      {/* Host Section */}
      <section
        style={{
          padding: '80px 0',
          backgroundColor: '#EDF2F7',
        }}
      >
        <div className="container">
          <h2
            style={{
              fontSize: '2rem',
              fontWeight: '600',
              marginBottom: '48px',
              textAlign: 'center',
              color: '#2D3748',
              fontFamily: "'Newsreader', Georgia, serif",
            }}
          >
            Meet Your Host
          </h2>

          <div
            style={{
              maxWidth: '350px',
              margin: '0 auto',
            }}
          >
            <div
              className="card"
              style={{
                textAlign: 'center',
              }}
            >
              <div
                style={{
                  width: '120px',
                  height: '120px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #008080, #1E3A5F)',
                  margin: '0 auto 16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  overflow: 'hidden',
                  border: '3px solid #e0f7fa',
                }}
              >
                <Image
                  src="/public_images/marta.png"
                  alt="Marta"
                  width={120}
                  height={120}
                  style={{
                    objectFit: 'cover',
                    width: '100%',
                    height: '100%',
                  }}
                />
              </div>
              <h3
                style={{
                  fontSize: '1.5rem',
                  fontWeight: '600',
                  marginBottom: '8px',
                  color: '#2D3748',
                  fontFamily: "'Newsreader', Georgia, serif",
                }}
              >
                Marta
              </h3>
              <p style={{ color: '#008080', marginBottom: '16px', fontWeight: '500' }}>
                Your Host
              </p>
              <p style={{ color: '#4A5568', fontSize: '0.95rem', lineHeight: '1.7' }}>
                Your guide to gentle, accessible automation. Making the complex simple, one episode at a time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{ padding: '80px 0', backgroundColor: '#FFF8E8' }}>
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
            Want More Content?
          </h2>
          <p
            style={{
              color: '#4A5568',
              marginBottom: '32px',
              maxWidth: '500px',
              margin: '0 auto 32px',
            }}
          >
            Check out the video episodes and blog for deeper dives into AI and automation.
          </p>
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '16px',
              flexWrap: 'wrap',
            }}
          >
            <a href="/episodes" className="btn-primary" style={{ textDecoration: 'none' }}>
              Watch Episodes
            </a>
            <a href="/blog" className="btn-secondary" style={{ textDecoration: 'none' }}>
              Read the Blog
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
