'use client'

import Link from 'next/link'
import Image from 'next/image'

const bannerImages = [
  { src: '/public_images/marta_digital_arena.png', alt: 'Digital workspace' },
  { src: '/public_images/marta_modern_landscape.png', alt: 'Modern landscape' },
  { src: '/public_images/marta_workspace_perspective.png', alt: 'Workspace perspective' },
  { src: '/public_images/marta_orb_centerpiece.png', alt: 'Creative orb' },
]

export default function AboutPage() {
  return (
    <main>
      {/* Banner Image Section */}
      <section style={{ paddingTop: '120px', paddingBottom: '40px' }}>
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '16px',
              maxWidth: '900px',
              margin: '0 auto',
            }}
          >
            {bannerImages.map((img, index) => (
              <div
                key={index}
                style={{
                  borderRadius: '12px',
                  overflow: 'hidden',
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
                  position: 'relative',
                  aspectRatio: '1',
                }}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={220}
                  height={220}
                  priority={index < 2}
                  style={{
                    display: 'block',
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                  }}
                />
              </div>
            ))}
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
            About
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
            Meet <span style={{ color: '#008080' }}>Marta</span>
          </h1>
          <Link
            href="/podcast#episode-1"
            style={{
              fontSize: '1.25rem',
              color: '#008080',
              maxWidth: '600px',
              margin: '0 auto',
              fontStyle: 'italic',
              textDecoration: 'none',
              display: 'block',
            }}
          >
            From Clay to Code: An Unlikely Journey →
          </Link>
        </div>
      </section>

      {/* Background Section */}
      <section style={{ padding: '60px 0', backgroundColor: '#EDF2F7' }}>
        <div className="container">
          <div style={{ maxWidth: '700px', margin: '0 auto' }}>
            <div
              className="card"
              style={{
                borderLeft: '4px solid #008080',
              }}
            >
              <p
                style={{
                  fontSize: '1.1rem',
                  color: '#4A5568',
                  marginBottom: '20px',
                  lineHeight: '1.8',
                }}
              >
                Marta Wasko is not your typical tech founder. She&apos;s a creative
                strategist, a builder of quiet systems, and a storyteller with
                code. With no formal background in computer science, she&apos;s
                completing her Master&apos;s in Data Science—just one capstone away
                from finishing—and along the way, she&apos;s created an entirely new
                philosophy around AI and systems thinking.
              </p>
              <p
                style={{
                  fontSize: '1.1rem',
                  color: '#4A5568',
                  marginBottom: '20px',
                  lineHeight: '1.8',
                }}
              >
                Her path began in spreadsheets, not servers. After becoming the
                go-to problem solver for systems and workflows, she realized
                the world was changing faster than most people understood. AI
                wasn&apos;t just a tool—it was reshaping how we think, work, and create.
              </p>
              <p
                style={{
                  fontSize: '1.1rem',
                  color: '#4A5568',
                  lineHeight: '1.8',
                }}
              >
                Now she creates content that helps others navigate this new landscape—
                through video episodes, blog posts, and eventually a podcast. Each piece
                explores how we can think clearly about AI, recognize the systems we
                already run, and use these tools wisely.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section style={{ padding: '60px 0' }}>
        <div className="container">
          <div style={{ maxWidth: '700px', margin: '0 auto' }}>
            <blockquote
              style={{
                fontSize: '1.5rem',
                fontStyle: 'italic',
                color: '#2D3748',
                textAlign: 'center',
                lineHeight: '1.6',
                fontFamily: "'Newsreader', Georgia, serif",
                borderLeft: 'none',
                padding: '0',
              }}
            >
              &quot;I don&apos;t believe in mindless scaling. I believe in building with
              care, understanding, and intentional design.&quot;
            </blockquote>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section style={{ padding: '60px 0', backgroundColor: '#e0f7fa' }}>
        <div className="container">
          <h2
            style={{
              fontSize: '2rem',
              fontWeight: '600',
              marginBottom: '40px',
              color: '#2D3748',
              textAlign: 'center',
              fontFamily: "'Newsreader', Georgia, serif",
            }}
          >
            Core Philosophy
          </h2>

          <div style={{ maxWidth: '700px', margin: '0 auto' }}>
            <div
              className="card"
              style={{
                borderLeft: '4px solid #C4841D',
              }}
            >
              <ul
                style={{
                  color: '#4A5568',
                  fontSize: '1.1rem',
                  lineHeight: '1.8',
                  margin: 0,
                  listStyle: 'none',
                  padding: 0,
                }}
              >
                <li style={{ marginBottom: '24px' }}>
                  <strong style={{ color: '#008080', fontSize: '1.15rem' }}>
                    Systems Thinking First
                  </strong>
                  <br />
                  <span style={{ color: '#4A5568' }}>
                    Before you can use AI effectively, you need to see the systems
                    you&apos;re already part of—and the ones you&apos;ve built without realizing it.
                  </span>
                </li>
                <li style={{ marginBottom: '24px' }}>
                  <strong style={{ color: '#008080', fontSize: '1.15rem' }}>
                    AI as Tool, Not Oracle
                  </strong>
                  <br />
                  <span style={{ color: '#4A5568' }}>
                    AI is a capable assistant that needs guidance, context, and clear
                    direction. It amplifies your judgment—it doesn&apos;t replace it.
                  </span>
                </li>
                <li style={{ marginBottom: '24px' }}>
                  <strong style={{ color: '#008080', fontSize: '1.15rem' }}>
                    Bottom-Up Transformation
                  </strong>
                  <br />
                  <span style={{ color: '#4A5568' }}>
                    Real change doesn&apos;t come from grand strategies. It comes from
                    small, thoughtful improvements that compound over time.
                  </span>
                </li>
                <li style={{ marginBottom: '0' }}>
                  <strong style={{ color: '#008080', fontSize: '1.15rem' }}>
                    Human Judgment at the Center
                  </strong>
                  <br />
                  <span style={{ color: '#4A5568' }}>
                    Technology should amplify human capability, not diminish it.
                    The goal is clarity, not dependency.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* What I Create Section */}
      <section style={{ padding: '60px 0' }}>
        <div className="container">
          <h2
            style={{
              fontSize: '2rem',
              fontWeight: '600',
              marginBottom: '40px',
              color: '#2D3748',
              textAlign: 'center',
              fontFamily: "'Newsreader', Georgia, serif",
            }}
          >
            What I Create
          </h2>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '24px',
              maxWidth: '900px',
              margin: '0 auto',
            }}
          >
            <div className="card" style={{ borderLeft: '4px solid #008080' }}>
              <h3
                style={{
                  fontSize: '1.25rem',
                  fontWeight: '600',
                  marginBottom: '12px',
                  color: '#2D3748',
                  fontFamily: "'Newsreader', Georgia, serif",
                }}
              >
                Video Episodes
              </h3>
              <p style={{ color: '#4A5568', lineHeight: '1.7' }}>
                Educational content exploring AI, systems thinking, and practical
                wisdom for navigating our changing world.
              </p>
            </div>

            <div className="card" style={{ borderLeft: '4px solid #C4841D' }}>
              <h3
                style={{
                  fontSize: '1.25rem',
                  fontWeight: '600',
                  marginBottom: '12px',
                  color: '#2D3748',
                  fontFamily: "'Newsreader', Georgia, serif",
                }}
              >
                Written Articles
              </h3>
              <p style={{ color: '#4A5568', lineHeight: '1.7' }}>
                Deeper dives into specific topics, frameworks, and ideas that
                deserve more space to breathe.
              </p>
            </div>

            <Link href="/podcast" style={{ textDecoration: 'none' }}>
              <div className="card" style={{ borderLeft: '4px solid #1E3A5F', cursor: 'pointer', transition: 'transform 0.2s ease, box-shadow 0.2s ease' }}>
                <h3
                  style={{
                    fontSize: '1.25rem',
                    fontWeight: '600',
                    marginBottom: '12px',
                    color: '#2D3748',
                    fontFamily: "'Newsreader', Georgia, serif",
                  }}
                >
                  Podcast
                </h3>
                <p style={{ color: '#4A5568', lineHeight: '1.7' }}>
                  Conversations and explorations in audio format, for those who
                  prefer to listen and reflect.
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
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
            Ready to Explore?
          </h2>
          <p
            style={{
              color: '#4A5568',
              marginBottom: '32px',
              maxWidth: '500px',
              margin: '0 auto 32px',
            }}
          >
            Start with the video series or dive into the blog—wherever your curiosity takes you.
          </p>
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '16px',
              flexWrap: 'wrap',
            }}
          >
            <Link href="/episodes" className="btn-primary">
              Watch Episodes
            </Link>
            <Link href="/blog" className="btn-secondary">
              Read the Blog
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
