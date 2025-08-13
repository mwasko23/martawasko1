import type { Metadata } from 'next'
import './globals.css'
import Header from '../components/Header'
import Footer from '../components/Footer'
import ClientLayout from '../components/ClientLayout'
import { GoogleAnalytics } from '@next/third-parties/google'
import { Analytics } from '@vercel/analytics/react'

export const metadata: Metadata = {
  title: 'HitIt.ai - Escape Excel Hell',
  description:
    'AI automation for knowledge workers. Join the revolution where AI handles the grunt work, and you reclaim your creativity.',
  keywords:
    'Excel automation, AI tools, productivity, knowledge workers, automation revolution, Excel Hell',
  authors: [{ name: 'Marta Wasko' }],
  creator: 'Marta Wasko',
  publisher: 'HitIt.ai',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://hitit.ai'),
  openGraph: {
    title: 'HitIt.ai - Escape Excel Hell',
    description:
      'AI automation for knowledge workers. Join the revolution where AI handles the grunt work.',
    url: 'https://hitit.ai',
    siteName: 'HitIt.ai',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'HitIt.ai - Excel Hell Escape Tools',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'HitIt.ai - Escape Excel Hell',
    description: 'AI automation for knowledge workers. Join the revolution.',
    creator: '@martawasko',
    images: ['/twitter-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/manifest.json',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link
          rel="icon"
          type="image/png"
          href="/favicon-32x32.png"
          sizes="32x32"
        />
        <link
          rel="icon"
          type="image/png"
          href="/favicon-16x16.png"
          sizes="16x16"
        />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'HitIt.ai',
              url: 'https://hitit.ai',
              logo: 'https://hitit.ai/logo.png',
              description:
                'AI automation tools for knowledge workers escaping Excel Hell',
              founder: {
                '@type': 'Person',
                name: 'Marta Wasko',
                jobTitle: 'Founder & CEO',
              },
              sameAs: [
                'https://www.linkedin.com/in/marta-wasko-1424ab126/',
                'https://x.com/martawasko',
                'https://www.youtube.com/@Marta_Wasko',
              ],
            }),
          }}
        />
      </head>
      <body>
        <Header />
        <ClientLayout>{children}</ClientLayout>
        <Footer />
        {process.env.NEXT_PUBLIC_GA_ID && (
          <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />
        )}
        <Analytics />
      </body>
    </html>
  )
}
