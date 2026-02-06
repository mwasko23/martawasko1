import { getSeriesPosts, getAllSeries } from '@/lib/blog-posts'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'

export async function generateStaticParams() {
  const allSeries = getAllSeries()
  return allSeries.map((series) => ({
    seriesSlug: series.slug,
  }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ seriesSlug: string }>
}): Promise<Metadata> {
  const { seriesSlug } = await params
  const seriesPosts = getSeriesPosts(seriesSlug)

  if (seriesPosts.length === 0) {
    return { title: 'Series Not Found' }
  }

  const series = seriesPosts[0].series!
  return {
    title: `${series.name} | HitIt.ai Blog`,
    description: series.description || `Follow the ${series.name} series`,
    openGraph: {
      title: series.name,
      description: series.description || `Follow the ${series.name} series`,
      type: 'website',
    },
  }
}

export default async function SeriesPage({
  params,
}: {
  params: Promise<{ seriesSlug: string }>
}) {
  const { seriesSlug } = await params
  const seriesPosts = getSeriesPosts(seriesSlug)

  if (seriesPosts.length === 0) {
    notFound()
  }

  const series = seriesPosts[0].series!

  return (
    <main>
      {/* Hero Section */}
      <section
        style={{
          paddingTop: '120px',
          paddingBottom: '60px',
          background: 'linear-gradient(135deg, #7C3AED15 0%, #fff 100%)',
        }}
      >
        <div className="container">
          <Link
            href="/blog"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              color: '#7C3AED',
              fontSize: '0.875rem',
              fontWeight: '500',
              marginBottom: '24px',
              textDecoration: 'none',
            }}
          >
            <span>←</span> Back to Blog
          </Link>

          <p
            style={{
              fontSize: '0.875rem',
              fontWeight: '600',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: '#7C3AED',
              marginBottom: '16px',
            }}
          >
            Series • {seriesPosts.length} {seriesPosts.length === 1 ? 'Part' : 'Parts'}
          </p>

          <h1
            style={{
              fontSize: '2.5rem',
              fontWeight: '600',
              marginBottom: '24px',
              color: '#2D3748',
              fontFamily: "'Newsreader', Georgia, serif",
              maxWidth: '700px',
            }}
          >
            {series.name}
          </h1>

          {series.description && (
            <p
              style={{
                fontSize: '1.25rem',
                color: '#4A5568',
                maxWidth: '600px',
                lineHeight: '1.7',
              }}
            >
              {series.description}
            </p>
          )}
        </div>
      </section>

      {/* Series Posts */}
      <section style={{ padding: '60px 0' }}>
        <div className="container">
          <div
            style={{
              maxWidth: '800px',
              margin: '0 auto',
              display: 'flex',
              flexDirection: 'column',
              gap: '24px',
            }}
          >
            {seriesPosts.map((post, index) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                style={{ textDecoration: 'none' }}
              >
                <article
                  className="card"
                  style={{
                    borderLeft: '4px solid #7C3AED',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px',
                    position: 'relative',
                  }}
                >
                  {/* Part Number Badge */}
                  <div
                    style={{
                      position: 'absolute',
                      top: '-12px',
                      left: '20px',
                      background: '#7C3AED',
                      color: 'white',
                      fontSize: '0.75rem',
                      fontWeight: '600',
                      padding: '4px 12px',
                      borderRadius: '12px',
                    }}
                  >
                    Part {index + 1}
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '16px',
                      flexWrap: 'wrap',
                      marginTop: '8px',
                    }}
                  >
                    <span style={{ fontSize: '0.875rem', color: '#718096' }}>
                      {new Date(post.date).toLocaleDateString('en-US', {
                        month: 'long',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </span>
                    <span style={{ fontSize: '0.875rem', color: '#718096' }}>
                      {post.readTime}
                    </span>
                  </div>

                  <h2
                    style={{
                      fontSize: '1.5rem',
                      fontWeight: '600',
                      color: '#2D3748',
                      lineHeight: '1.4',
                      fontFamily: "'Newsreader', Georgia, serif",
                      margin: 0,
                    }}
                  >
                    {post.title}
                  </h2>

                  <p
                    style={{
                      color: '#4A5568',
                      lineHeight: '1.7',
                      margin: 0,
                    }}
                  >
                    {post.excerpt}
                  </p>

                  <span
                    style={{
                      color: '#7C3AED',
                      fontWeight: '500',
                      fontSize: '0.95rem',
                    }}
                  >
                    Read part {index + 1} →
                  </span>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{ padding: '60px 0', backgroundColor: '#7C3AED10' }}>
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
            Follow the Journey
          </h2>
          <p
            style={{
              color: '#4A5568',
              marginBottom: '32px',
              maxWidth: '500px',
              margin: '0 auto 32px',
            }}
          >
            New posts in this series will be added as the story unfolds.
            Subscribe to get notified.
          </p>
          <Link href="/blog" className="btn-primary">
            Explore More Posts
          </Link>
        </div>
      </section>
    </main>
  )
}
