import Link from 'next/link'
import Image from 'next/image'

export default function ContactPage() {
  const socialLinks = [
    {
      name: 'LinkedIn',
      icon: '💼',
      url: 'https://www.linkedin.com/in/marta-wasko-1424ab126/',
    },
    {
      name: 'X',
      icon: '🐦',
      url: 'https://x.com/martawasko',
    },
    {
      name: 'YouTube',
      icon: '📺',
      url: 'https://www.youtube.com/@Marta_Wasko',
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
              src="/public_images/contact.png"
              alt="Get in Touch"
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
            Contact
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
            Get in <span style={{ color: '#008080' }}>Touch</span>
          </h1>
          <p
            style={{
              fontSize: '1.25rem',
              color: '#4A5568',
              maxWidth: '600px',
              margin: '0 auto',
            }}
          >
            Have a question or want to collaborate? I&apos;d love to hear from you.
          </p>
        </div>
      </section>

      {/* Contact Info Section */}
      <section style={{ padding: '60px 0' }}>
        <div className="container">
          <div
            style={{
              maxWidth: '600px',
              margin: '0 auto',
            }}
          >
            {/* Email Card */}
            <div
              className="card"
              style={{
                borderTop: '4px solid #008080',
                marginBottom: '24px',
                textAlign: 'center',
              }}
            >
              <h2
                style={{
                  fontSize: '1.5rem',
                  fontWeight: '600',
                  marginBottom: '16px',
                  color: '#2D3748',
                  fontFamily: "'Newsreader', Georgia, serif",
                }}
              >
                Email Me
              </h2>
              <p style={{ color: '#4A5568', marginBottom: '20px', lineHeight: '1.7' }}>
                I read every message personally. Whether you have a question, feedback, or just want to say hi, I&apos;d love to hear from you.
              </p>
              <a
                href="mailto:marta@sferaa.com"
                className="btn-primary"
                style={{
                  display: 'inline-block',
                  textDecoration: 'none',
                  fontSize: '1.1rem',
                }}
              >
                marta@sferaa.com
              </a>
            </div>

            {/* Social Links Card */}
            <div
              className="card"
              style={{
                borderLeft: '4px solid #C4841D',
              }}
            >
              <h3
                style={{
                  fontSize: '1.25rem',
                  fontWeight: '600',
                  marginBottom: '16px',
                  color: '#2D3748',
                  fontFamily: "'Newsreader', Georgia, serif",
                }}
              >
                Connect on Social
              </h3>
              <p style={{ color: '#4A5568', marginBottom: '20px', lineHeight: '1.7' }}>
                Follow along for updates, insights, and behind-the-scenes content.
              </p>

              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                {socialLinks.map((link, index) => (
                  <a
                    key={index}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      textDecoration: 'none',
                    }}
                  >
                    <span>{link.icon}</span>
                    {link.name}
                  </a>
                ))}
              </div>
            </div>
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
            Explore More Content
          </h2>
          <p
            style={{
              color: '#4A5568',
              marginBottom: '32px',
              maxWidth: '500px',
              margin: '0 auto 32px',
            }}
          >
            Check out the latest episodes and blog posts.
          </p>
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '16px',
              flexWrap: 'wrap',
            }}
          >
            <Link href="/episodes" className="btn-primary" style={{ textDecoration: 'none' }}>
              Watch Episodes
            </Link>
            <Link href="/blog" className="btn-secondary" style={{ textDecoration: 'none' }}>
              Read the Blog
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
