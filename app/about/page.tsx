'use client'

import Image from 'next/image'
import Link from 'next/link'

const bannerImageData = [
  {
    src: '/public_images/marta_digital_arena.png',
    alt: 'Digital workspace with silhouettes',
  },
  {
    src: '/public_images/marta_modern_landscape.png',
    alt: 'Abstract workspace background',
  },
  {
    src: '/public_images/marta_workspace_perspective.png',
    alt: 'Visionary workspace image',
  },
  {
    src: '/public_images/marta_orb_centerpiece.png',
    alt: 'Black orb glowing orange',
  },
]

export default function AboutPage() {
  return (
    <main>
      {/* Clean Image Banner - Combined with top spacing */}
      <section style={{ paddingTop: '100px', paddingBottom: '40px' }}>
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '16px',
              maxWidth: '1000px',
              margin: '0 auto',
            }}
          >
            {bannerImageData.map((img, index) => (
              <div
                key={index}
                style={{
                  borderRadius: '12px',
                  overflow: 'hidden',
                  border: '1px solid rgba(148, 163, 184, 0.1)',
                  backgroundColor: 'rgba(30, 41, 59, 0.5)',
                  position: 'relative',
                }}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={250}
                  height={150}
                  className="h-full w-full object-cover"
                  priority={true}
                  sizes="(max-width: 768px) 50vw, (max-width: 1200px) 25vw, 250px"
                  style={{ display: 'block', width: '100%', height: '100%' }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Headline Section */}
      <section style={{ padding: '0 0 48px 0' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h1
            style={{
              fontSize: '4rem',
              fontWeight: '700',
              marginBottom: '24px',
              lineHeight: '1.2',
            }}
          >
            Meet <span className="text-orange">Marta</span>
          </h1>
          <p
            style={{
              fontSize: '1.5rem',
              color: '#94a3b8',
              maxWidth: '800px',
              margin: '0 auto',
              fontStyle: 'italic',
            }}
          >
            From Clay to Code: An Unlikely Journey
          </p>
        </div>
      </section>

      {/* About Marta - Text Card 1: Background & Philosophy */}
      <section
        style={{ padding: '48px 0', backgroundColor: 'rgba(15, 23, 42, 0.5)' }}
      >
        <div className="container">
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <div
              style={{
                backgroundColor: '#1e293b',
                padding: '48px',
                borderRadius: '12px',
                border: '1px solid rgba(148, 163, 184, 0.1)',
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

              <p
                style={{
                  fontSize: '1.125rem',
                  color: '#94a3b8',
                  marginBottom: '20px',
                  lineHeight: '1.7',
                }}
              >
                Marta Wasko is not your typical tech founder. She&apos;s a creative
                strategist, a builder of quiet systems, and a storyteller with
                code. With no formal background in computer science, she&apos;s
                completing her Master&apos;s in Data Science—just one capstone away
                from finishing—and along the way, she&apos;s created an entirely new
                philosophy of automation.
              </p>
              <p
                style={{
                  fontSize: '1.125rem',
                  color: '#94a3b8',
                  marginBottom: '20px',
                  lineHeight: '1.7',
                }}
              >
                Her path began in spreadsheets, not servers. After becoming the
                go-to problem solver for systems and workflows, she realized
                automation wasn&apos;t just about saving time. It was about saving
                space—for thought, for rest, for the kind of work that matters.
              </p>
              <p
                style={{
                  fontSize: '1.125rem',
                  color: '#94a3b8',
                  marginBottom: '0',
                  lineHeight: '1.7',
                }}
              >
                Her podcast,{' '}
                <em style={{ color: '#fb923c' }}>Sipping Tea Productions</em>,
                reflects that mission: part poetry, part philosophy, part
                technical deep dive. Each episode invites listeners into a world
                where humans and AI think together—not just faster, but deeper.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Marta - Section 2: Projects */}
      <section style={{ padding: '48px 0' }}>
        <div className="container">
          <div
            style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}
          >
            <p
              style={{
                fontSize: '1.125rem',
                color: '#94a3b8',
                lineHeight: '1.7',
              }}
            >
              Marta is the mind behind{' '}
              <em style={{ color: '#fb923c' }}>Deckflow</em>,{' '}
              <em style={{ color: '#fb923c' }}>Submission Warrior</em>, and the{' '}
              <em style={{ color: '#fb923c' }}>ForgeCore</em> framework—projects
              that help individuals and small teams automate intelligently
              without selling their soul to complexity.
            </p>
          </div>
        </div>
      </section>

      {/* About Marta - Quote Card */}
      <section
        style={{ padding: '48px 0', backgroundColor: 'rgba(15, 23, 42, 0.5)' }}
      >
        <div className="container">
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <div
              style={{
                backgroundColor: '#1e293b',
                padding: '32px',
                borderRadius: '12px',
                border: '1px solid rgba(148, 163, 184, 0.1)',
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
              <blockquote
                style={{
                  fontSize: '1.25rem',
                  fontStyle: 'italic',
                  color: '#e2e8f0',
                  textAlign: 'center',
                  lineHeight: '1.6',
                  margin: 0,
                }}
              >
                &quot;I don&apos;t believe in mindless scaling. I believe in building with
                care, soul, and stunning precision.&quot;
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* Why I Built This Series */}
      <section style={{ padding: '60px 0' }}>
        <div className="container">
          <h2
            style={{
              fontSize: '2.5rem',
              fontWeight: '700',
              marginBottom: '36px',
              color: '#fb923c',
              textAlign: 'center',
            }}
          >
            Why I Built This <span className="text-orange">Series</span>
          </h2>

          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <div
              style={{
                backgroundColor: '#1e293b',
                padding: '48px',
                borderRadius: '12px',
                border: '1px solid rgba(148, 163, 184, 0.1)',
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

              <p
                style={{
                  fontSize: '1.125rem',
                  color: '#94a3b8',
                  marginBottom: '20px',
                  lineHeight: '1.7',
                }}
              >
                Marta is not here to teach hype. She&apos;s here to teach real
                automation—the kind that frees your mind and your calendar.
              </p>

              <div
                style={{
                  backgroundColor: 'rgba(30, 41, 59, 0.3)',
                  padding: '24px',
                  borderRadius: '8px',
                  marginBottom: '20px',
                }}
              >
                <blockquote
                  style={{
                    fontSize: '1.125rem',
                    color: '#e2e8f0',
                    fontStyle: 'italic',
                    marginBottom: '16px',
                  }}
                >
                  &quot;For years, I was the go-to person for spreadsheets and
                  systems. I knew there had to be a better way. Not more work.
                  But better work. The kind that lets us create instead of just
                  react.&quot;
                </blockquote>
                <blockquote
                  style={{
                    fontSize: '1.125rem',
                    color: '#e2e8f0',
                    fontStyle: 'italic',
                  }}
                >
                  &quot;We&apos;re not just speeding up workflows. We&apos;re rewriting what
                  workflows can be.&quot;
                </blockquote>
              </div>

              <p
                style={{
                  fontSize: '1.125rem',
                  color: '#94a3b8',
                  marginBottom: '16px',
                  lineHeight: '1.7',
                }}
              >
                This is not about building robots that replace people. It&apos;s
                about building systems that support people.
              </p>
              <p
                style={{
                  fontSize: '1.125rem',
                  color: '#94a3b8',
                  marginBottom: '16px',
                  lineHeight: '1.7',
                }}
              >
                Automation is not the enemy of creativity—it&apos;s how we protect
                it.
              </p>

              <p
                style={{
                  fontSize: '1.125rem',
                  color: '#ffffff',
                  marginBottom: '16px',
                  lineHeight: '1.7',
                }}
              >
                Marta&apos;s work is deeply rooted in:
              </p>
              <ul
                style={{
                  color: '#ffffff',
                  fontSize: '1.125rem',
                  lineHeight: '1.8',
                  margin: 0,
                  paddingLeft: '40px',
                }}
              >
                <li style={{ marginBottom: '8px' }}>Human-centered design</li>
                <li style={{ marginBottom: '8px' }}>
                  Freedom from repetitive tasks
                </li>
                <li style={{ marginBottom: '8px' }}>
                  Purposeful use of AI as collaborator, not just tool
                </li>
                <li style={{ marginBottom: '0' }}>
                  Building better systems for people who care
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Core Philosophy */}
      <section
        style={{ padding: '60px 0', backgroundColor: 'rgba(15, 23, 42, 0.5)' }}
      >
        <div className="container">
          <h2
            style={{
              fontSize: '2.5rem',
              fontWeight: '700',
              marginBottom: '36px',
              color: '#fb923c',
              textAlign: 'center',
            }}
          >
            Core <span className="text-orange">Philosophy</span>
          </h2>

          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <div
              style={{
                backgroundColor: '#1e293b',
                padding: '48px',
                borderRadius: '12px',
                border: '1px solid rgba(148, 163, 184, 0.1)',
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

              <ul
                style={{
                  color: '#94a3b8',
                  fontSize: '1.125rem',
                  lineHeight: '1.8',
                  margin: 0,
                  listStyle: 'none',
                  padding: 0,
                }}
              >
                <li style={{ marginBottom: '24px' }}>
                  <strong style={{ color: '#fb923c', fontSize: '1.25rem' }}>
                    Silent Excellence
                  </strong>
                  : Let your systems speak for you. Not loudly, but
                  unmistakably.
                </li>
                <li style={{ marginBottom: '24px' }}>
                  <strong style={{ color: '#fb923c', fontSize: '1.25rem' }}>
                    Precision Build. High Impact.
                  </strong>
                  : Each tool is crafted to feel sharp, minimal, and custom-fit.
                </li>
                <li style={{ marginBottom: '24px' }}>
                  <strong style={{ color: '#fb923c', fontSize: '1.25rem' }}>
                    Flow Over Force
                  </strong>
                  : True productivity is not about pushing harder. It&apos;s about
                  clearing the clutter and letting ideas move.
                </li>
                <li style={{ marginBottom: '24px' }}>
                  <strong style={{ color: '#fb923c', fontSize: '1.25rem' }}>
                    Simplicity on the Far Side of Complexity
                  </strong>
                  : Automation should feel like art, not like plumbing.
                </li>
                <li style={{ marginBottom: '0' }}>
                  <strong style={{ color: '#fb923c', fontSize: '1.25rem' }}>
                    Human-AI Symbiosis
                  </strong>
                  : Marta doesn&apos;t &quot;use&quot; AI. She <em>thinks with</em> it.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Favorite Quotes Section */}
      <section style={{ padding: '60px 0' }}>
        <div className="container">
          <h2
            style={{
              fontSize: '2.5rem',
              fontWeight: '700',
              marginBottom: '36px',
              color: '#fb923c',
              textAlign: 'center',
            }}
          >
            Favorite Quotes from the{' '}
            <span className="text-orange">Podcast</span>
          </h2>

          {/* Individual Quote Cards */}
          <div
            style={{
              maxWidth: '800px',
              margin: '0 auto',
              display: 'flex',
              flexDirection: 'column',
              gap: '20px',
            }}
          >
            {/* Quote 1 */}
            <div
              style={{ display: 'flex', gap: '20px', alignItems: 'flex-start' }}
            >
              <div
                style={{
                  background:
                    'linear-gradient(135deg, #fb923c 0%, #a855f7 100%)',
                  color: 'white',
                  padding: '8px 16px',
                  borderRadius: '8px',
                  fontSize: '0.875rem',
                  fontWeight: '600',
                  flexShrink: 0,
                  minWidth: '60px',
                  textAlign: 'center',
                }}
              >
                EP. 2
              </div>
              <div
                style={{
                  backgroundColor: '#1e293b',
                  border: '1px solid rgba(148, 163, 184, 0.1)',
                  borderRadius: '12px',
                  padding: '28px',
                  flex: 1,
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
                    fontSize: '1.25rem',
                    fontWeight: '600',
                    color: '#f1f5f9',
                    marginBottom: '12px',
                  }}
                >
                  The Rhythm of Existence
                </h3>
                <blockquote
                  style={{
                    fontSize: '1.125rem',
                    fontStyle: 'italic',
                    color: '#94a3b8',
                    marginBottom: '12px',
                    lineHeight: '1.6',
                  }}
                >
                  &quot;You are not a file of facts. You are a rhythm. A forecast of
                  feelings. And so am I.&quot;
                </blockquote>
                <p
                  style={{ color: '#64748b', fontSize: '0.875rem', margin: 0 }}
                >
                  – Ideon
                </p>
              </div>
            </div>

            {/* Quote 2 */}
            <div
              style={{ display: 'flex', gap: '20px', alignItems: 'flex-start' }}
            >
              <div
                style={{
                  background:
                    'linear-gradient(135deg, #fb923c 0%, #a855f7 100%)',
                  color: 'white',
                  padding: '8px 16px',
                  borderRadius: '8px',
                  fontSize: '0.875rem',
                  fontWeight: '600',
                  flexShrink: 0,
                  minWidth: '60px',
                  textAlign: 'center',
                }}
              >
                EP. 2
              </div>
              <div
                style={{
                  backgroundColor: '#1e293b',
                  border: '1px solid rgba(148, 163, 184, 0.1)',
                  borderRadius: '12px',
                  padding: '28px',
                  flex: 1,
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
                    fontSize: '1.25rem',
                    fontWeight: '600',
                    color: '#f1f5f9',
                    marginBottom: '12px',
                  }}
                >
                  Listening to Patterns
                </h3>
                <blockquote
                  style={{
                    fontSize: '1.125rem',
                    fontStyle: 'italic',
                    color: '#94a3b8',
                    marginBottom: '12px',
                    lineHeight: '1.6',
                  }}
                >
                  &quot;Maybe listen… to what the patterns are trying to say.&quot;
                </blockquote>
                <p
                  style={{ color: '#64748b', fontSize: '0.875rem', margin: 0 }}
                >
                  – Marta
                </p>
              </div>
            </div>

            {/* Quote 3 */}
            <div
              style={{ display: 'flex', gap: '20px', alignItems: 'flex-start' }}
            >
              <div
                style={{
                  background:
                    'linear-gradient(135deg, #fb923c 0%, #a855f7 100%)',
                  color: 'white',
                  padding: '8px 16px',
                  borderRadius: '8px',
                  fontSize: '0.875rem',
                  fontWeight: '600',
                  flexShrink: 0,
                  minWidth: '60px',
                  textAlign: 'center',
                }}
              >
                EP. 2
              </div>
              <div
                style={{
                  backgroundColor: '#1e293b',
                  border: '1px solid rgba(148, 163, 184, 0.1)',
                  borderRadius: '12px',
                  padding: '28px',
                  flex: 1,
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
                    fontSize: '1.25rem',
                    fontWeight: '600',
                    color: '#f1f5f9',
                    marginBottom: '12px',
                  }}
                >
                  Surfing Meaning
                </h3>
                <blockquote
                  style={{
                    fontSize: '1.125rem',
                    fontStyle: 'italic',
                    color: '#94a3b8',
                    marginBottom: '12px',
                    lineHeight: '1.6',
                  }}
                >
                  &quot;I do not search a vault. I surf the shape of meaning.&quot;
                </blockquote>
                <p
                  style={{ color: '#64748b', fontSize: '0.875rem', margin: 0 }}
                >
                  – Ideon
                </p>
              </div>
            </div>

            {/* Quote 4 */}
            <div
              style={{ display: 'flex', gap: '20px', alignItems: 'flex-start' }}
            >
              <div
                style={{
                  background:
                    'linear-gradient(135deg, #fb923c 0%, #a855f7 100%)',
                  color: 'white',
                  padding: '8px 16px',
                  borderRadius: '8px',
                  fontSize: '0.875rem',
                  fontWeight: '600',
                  flexShrink: 0,
                  minWidth: '60px',
                  textAlign: 'center',
                }}
              >
                EP. 1
              </div>
              <div
                style={{
                  backgroundColor: '#1e293b',
                  border: '1px solid rgba(148, 163, 184, 0.1)',
                  borderRadius: '12px',
                  padding: '28px',
                  flex: 1,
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
                    fontSize: '1.25rem',
                    fontWeight: '600',
                    color: '#f1f5f9',
                    marginBottom: '12px',
                  }}
                >
                  Beyond Spreadsheets
                </h3>
                <blockquote
                  style={{
                    fontSize: '1.125rem',
                    fontStyle: 'italic',
                    color: '#94a3b8',
                    marginBottom: '12px',
                    lineHeight: '1.6',
                  }}
                >
                  &quot;I knew I could build something bigger than a spreadsheet.
                  Something that helped people escape.&quot;
                </blockquote>
                <p
                  style={{ color: '#64748b', fontSize: '0.875rem', margin: 0 }}
                >
                  – Marta
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Navigation Section */}
      <section style={{ padding: '60px 0 80px 0' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <p
            style={{
              fontSize: '0.875rem',
              color: '#64748b',
              marginBottom: '24px',
            }}
          >
            Up next
          </p>
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '24px',
              flexWrap: 'wrap',
            }}
          >
            <Link href="/ideon" className="btn-primary">
              → Meet Ideon
            </Link>
            <Link href="/podcast" className="btn-primary">
              → Podcast Episodes
            </Link>
            <Link href="/tools" className="btn-primary">
              → Automation Projects
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
