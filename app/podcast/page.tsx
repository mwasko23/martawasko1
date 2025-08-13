'use client'

import CTAButton from '@/components/CTAButton'
import { trackPodcastClick } from '@/components/analytics'
// import EmailCapture from '@/components/EmailCapture'  // Keeping for future use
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
      spotifyUrl: 'https://spotifycreators-web.app.link/e/0sgCRF9dzVb',
    },
    {
      number: 2,
      title: 'Meet Ideon',
      description:
        'A conversation with a thoughtform. Join Marta as she sits down with Ideon, an AI who speaks in poetry and probability. Together they explore what it means to be human, what it means to be AI, and where we meet in the patterns between.',
      status: 'available',
      releaseDate: 'August 12, 2025',
      spotifyUrl: 'https://spotifycreators-web.app.link/e/IzwNP6mkHVb',
    },
    {
      number: 3,
      title: 'The Problem with Productivity Culture',
      description:
        "Why 'work smarter not harder' is gaslighting when you're drowning in manual tasks. A honest conversation about burnout.",
      status: 'coming-soon',
      releaseDate: 'August 19, 2025',
    },
    {
      number: 4,
      title: "What I&apos;m Actually Building",
      description:
        'Behind the scenes of creating automation tools for real humans. No coding required, just common sense.',
      status: 'coming-soon',
      releaseDate: 'August 26, 2025',
    },
    {
      number: 12,
      title: 'Off-the-Record Builder Blueprint (Expanded)',
      description:
        'The unfiltered truth about building automation solutions. Extended episode with bonus content for serious builders.',
      status: 'premium',
      releaseDate: 'October 21, 2025',
    },
  ]

  const platforms = [
    { name: 'Spotify', icon: '🎵', color: '#1DB954' },
    { name: 'Apple Podcasts', icon: '🎙️', color: '#9333ea' },
    { name: 'YouTube', icon: '📺', color: '#FF0000' },
    { name: 'RSS Feed', icon: '📡', color: '#fb923c' },
  ]

  return (
    <main
      style={{
        minHeight: '100vh',
        backgroundColor: '#0f172a',
        color: '#e2e8f0',
      }}
    >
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
              src="/public_images/sipping-tea.png"
              alt="Sipping Tea Podcast"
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
      <section style={{ padding: '0 0 80px', textAlign: 'center' }}>
        <div className="container">
          <h1
            style={{
              fontSize: '3.5rem',
              fontWeight: '700',
              marginBottom: '24px',
            }}
          >
            <span className="text-orange">Sipping Tea</span>
          </h1>
          <p
            style={{
              fontSize: '1.5rem',
              color: '#94a3b8',
              maxWidth: '700px',
              margin: '0 auto 32px',
            }}
          >
            Gentle Automation for Knowledge Workers
          </p>
          <p
            style={{
              fontSize: '1.125rem',
              color: '#cbd5e1',
              maxWidth: '600px',
              margin: '0 auto',
            }}
          >
            Join Marta and her AI companion Ideon on a journey from Excel Hell
            to automation freedom. Real stories, real solutions, no BS.
          </p>
        </div>
      </section>

      {/* Subscribe Section */}
      <section
        style={{ padding: '40px 0', backgroundColor: 'rgba(30, 41, 59, 0.3)' }}
      >
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '32px' }}>
            <h3
              style={{
                fontSize: '1.5rem',
                fontWeight: '600',
                marginBottom: '16px',
              }}
            >
              Subscribe on Your Favorite Platform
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
            {platforms.map((platform, index) => (
              <CTAButton
                key={index}
                text={`${platform.icon} ${platform.name}`}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Episodes Section */}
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
                style={{
                  backgroundColor: '#1e293b',
                  padding: '32px',
                  borderRadius: '12px',
                  position: 'relative',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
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
                      <span
                        style={{
                          background:
                            'linear-gradient(135deg, #fb923c, #a855f7)',
                          color: 'white',
                          padding: '4px 12px',
                          borderRadius: '20px',
                          fontSize: '0.875rem',
                          fontWeight: '600',
                        }}
                      >
                        Episode {episode.number}
                      </span>
                      {episode.status === 'premium' && (
                        <span
                          style={{
                            background:
                              'linear-gradient(135deg, #10b981, #3b82f6)',
                            color: 'white',
                            padding: '4px 12px',
                            borderRadius: '20px',
                            fontSize: '0.875rem',
                            fontWeight: '600',
                          }}
                        >
                          Premium
                        </span>
                      )}
                    </div>
                    <h3
                      style={{
                        fontSize: '1.5rem',
                        fontWeight: '600',
                        marginBottom: '12px',
                      }}
                    >
                      {episode.title}
                    </h3>
                  </div>
                  <span
                    style={{
                      color: '#64748b',
                      fontSize: '0.875rem',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {episode.releaseDate}
                  </span>
                </div>

                <p
                  style={{
                    color: '#94a3b8',
                    marginBottom: '24px',
                    flexGrow: 1,
                  }}
                >
                  {episode.description}
                </p>

                <div style={{ display: 'flex', gap: '12px' }}>
                  {episode.status === 'available' ? (
                    <a
                      href={episode.spotifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary"
                      style={{
                        textDecoration: 'none',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '8px'
                      }}
                      onClick={() => trackPodcastClick(episode.number, `Episode ${episode.number}: ${episode.title}`)}
                    >
                      🎵 Listen on Spotify
                    </a>
                  ) : (
                    <button
                      className="btn-primary"
                      disabled
                      style={{ opacity: 0.5, cursor: 'not-allowed' }}
                    >
                      Coming Soon
                    </button>
                  )}
                  {episode.status !== 'available' && <CTAButton text="Get Notified" />}
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '48px' }}>
            <p style={{ color: '#94a3b8', marginBottom: '24px' }}>
              More episodes coming throughout 2025. Each one packed with real
              stories and actionable insights.
            </p>
          </div>
        </div>
      </section>

      {/* Host Section */}
      <section
        style={{ padding: '80px 0', backgroundColor: 'rgba(30, 41, 59, 0.3)' }}
      >
        <div className="container">
          <h2
            style={{
              fontSize: '2.5rem',
              fontWeight: '700',
              marginBottom: '48px',
              textAlign: 'center',
            }}
          >
            Meet Your Hosts
          </h2>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '32px',
              maxWidth: '600px',
              margin: '0 auto',
            }}
          >
            <div
              style={{
                backgroundColor: '#1e293b',
                padding: '32px',
                borderRadius: '12px',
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
              <div
                style={{
                  width: '120px',
                  height: '120px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #fb923c, #ef4444)',
                  margin: '0 auto 16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  overflow: 'hidden',
                  border: '2px solid rgba(251, 146, 60, 0.3)',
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
                }}
              >
                Marta
              </h3>
              <p style={{ color: '#94a3b8', marginBottom: '16px' }}>
                Human Host
              </p>
              <p style={{ color: '#cbd5e1', fontSize: '0.875rem' }}>
                Your guide to gentle, accessible automation.
              </p>
            </div>

            <div
              style={{
                backgroundColor: '#1e293b',
                padding: '32px',
                borderRadius: '12px',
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
              <div
                style={{
                  width: '120px',
                  height: '120px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
                  margin: '0 auto 16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  overflow: 'hidden',
                  border: '2px solid rgba(59, 130, 246, 0.3)',
                }}
              >
                <Image
                  src="/public_images/meet_ideon.png"
                  alt="Ideon"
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
                }}
              >
                Ideon
              </h3>
              <p style={{ color: '#94a3b8', marginBottom: '16px' }}>
                AI Companion
              </p>
              <p style={{ color: '#cbd5e1', fontSize: '0.875rem' }}>
                Your friendly AI co-host. Here to demystify automation and make
                the technical feel approachable.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
