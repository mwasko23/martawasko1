'use client'

import CTAButton from '@/components/CTAButton'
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
      spotifyUrl: 'https://spotifycreators-web.app.link/e/0sgCRF9dzVb',
    },
    {
      number: 2,
      title: 'The Power of Small Automations',
      description:
        'Why you don\'t need to automate everything at once. Start small, win big. Real examples of 5-minute automations that save hours every week.',
      status: 'available',
      releaseDate: 'August 12, 2025',
      spotifyUrl: 'https://spotifycreators-web.app.link/e/IzwNP6mkHVb',
    },
  ]

  return (
    <main
      style={{
        minHeight: '100vh',
        backgroundColor: 'var(--color-slate-50)',
        color: 'var(--color-charcoal)',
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
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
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
              fontWeight: '600',
              marginBottom: '24px',
            }}
          >
            <span className="text-teal">Sipping Tea</span>
          </h1>
          <p
            style={{
              fontSize: '1.5rem',
              color: 'var(--color-charcoal-muted)',
              maxWidth: '700px',
              margin: '0 auto 32px',
            }}
          >
            Gentle Automation for Knowledge Workers
          </p>
          <p
            style={{
              fontSize: '1.125rem',
              color: 'var(--color-charcoal-light)',
              maxWidth: '600px',
              margin: '0 auto',
            }}
          >
            Join Marta on a journey from manual tasks
            to automation freedom. Real stories, real solutions, no BS.
          </p>
        </div>
      </section>

      {/* Subscribe Section */}
      <section
        className="section-teal-light"
        style={{ padding: '40px 0' }}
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
              href="https://open.spotify.com/show/0DDefQYwjYMD2sfVNp1YER"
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
              fontSize: '2.5rem',
              fontWeight: '600',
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
                className="card card-teal"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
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
                      }}
                    >
                      {episode.title}
                    </h3>
                  </div>
                  <span
                    style={{
                      color: 'var(--color-charcoal-muted)',
                      fontSize: '0.875rem',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {episode.releaseDate}
                  </span>
                </div>

                <p
                  style={{
                    color: 'var(--color-charcoal-light)',
                    marginBottom: '24px',
                    flexGrow: 1,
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
                      gap: '8px'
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
            <p style={{ color: 'var(--color-charcoal-muted)', marginBottom: '24px' }}>
              More episodes coming soon. Each one packed with real
              stories and actionable insights.
            </p>
          </div>
        </div>
      </section>

      {/* Host Section */}
      <section
        className="section-slate"
        style={{ padding: '80px 0' }}
      >
        <div className="container">
          <h2
            style={{
              fontSize: '2.5rem',
              fontWeight: '600',
              marginBottom: '48px',
              textAlign: 'center',
            }}
          >
            Meet Your Host
          </h2>

          <div
            style={{
              maxWidth: '300px',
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
                  background: 'linear-gradient(135deg, var(--color-teal), var(--color-navy))',
                  margin: '0 auto 16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  overflow: 'hidden',
                  border: '3px solid var(--color-teal-100)',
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
              <p style={{ color: 'var(--color-teal)', marginBottom: '16px', fontWeight: '500' }}>
                Your Host
              </p>
              <p style={{ color: 'var(--color-charcoal-light)', fontSize: '0.875rem' }}>
                Your guide to gentle, accessible automation. Making the complex simple, one episode at a time.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
