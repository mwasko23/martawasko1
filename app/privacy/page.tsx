import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy - HitIt.ai',
  description:
    'Privacy Policy for HitIt.ai - Learn how we protect your data and respect your privacy.',
}

export default function PrivacyPolicy() {
  return (
    <main style={{ padding: '80px 24px', maxWidth: '800px', margin: '0 auto' }}>
      <h1
        style={{
          fontSize: '3rem',
          fontWeight: '800',
          marginBottom: '24px',
          background:
            'linear-gradient(135deg, #fb923c 0%, #f97316 25%, #ec4899 75%, #a855f7 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        }}
      >
        Privacy Policy
      </h1>

      <p
        style={{ fontSize: '1.125rem', color: '#64748b', marginBottom: '48px' }}
      >
        Last updated:{' '}
        {new Date().toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        })}
      </p>

      <div style={{ color: '#e2e8f0', lineHeight: '1.8' }}>
        <section style={{ marginBottom: '48px' }}>
          <h2
            style={{
              fontSize: '2rem',
              fontWeight: '700',
              marginBottom: '16px',
              color: '#f1f5f9',
            }}
          >
            Introduction
          </h2>
          <p style={{ marginBottom: '16px' }}>
            At HitIt.ai, we take your privacy seriously. This Privacy Policy
            explains how we collect, use, disclose, and safeguard your
            information when you visit our website and use our services.
          </p>
        </section>

        <section style={{ marginBottom: '48px' }}>
          <h2
            style={{
              fontSize: '2rem',
              fontWeight: '700',
              marginBottom: '16px',
              color: '#f1f5f9',
            }}
          >
            Information We Collect
          </h2>
          <h3
            style={{
              fontSize: '1.5rem',
              fontWeight: '600',
              marginBottom: '12px',
              color: '#cbd5e1',
            }}
          >
            Personal Information
          </h3>
          <ul style={{ marginLeft: '24px', marginBottom: '24px' }}>
            <li>
              Name and email address (when you subscribe to our newsletter)
            </li>
            <li>
              Contact information (when you reach out through our contact form)
            </li>
            <li>
              Professional information (when you join our waitlist or apply for
              beta access)
            </li>
          </ul>

          <h3
            style={{
              fontSize: '1.5rem',
              fontWeight: '600',
              marginBottom: '12px',
              color: '#cbd5e1',
            }}
          >
            Automatically Collected Information
          </h3>
          <ul style={{ marginLeft: '24px' }}>
            <li>Browser type and version</li>
            <li>Operating system</li>
            <li>IP address</li>
            <li>Pages visited and time spent on our site</li>
            <li>Referring website</li>
          </ul>
        </section>

        <section style={{ marginBottom: '48px' }}>
          <h2
            style={{
              fontSize: '2rem',
              fontWeight: '700',
              marginBottom: '16px',
              color: '#f1f5f9',
            }}
          >
            How We Use Your Information
          </h2>
          <p style={{ marginBottom: '16px' }}>
            We use the information we collect to:
          </p>
          <ul style={{ marginLeft: '24px' }}>
            <li>
              Send you our newsletter and updates about Excel automation tips
            </li>
            <li>Notify you about new tools and features</li>
            <li>Respond to your inquiries and provide customer support</li>
            <li>Improve our website and services</li>
            <li>Analyze usage patterns and optimize user experience</li>
            <li>Comply with legal obligations</li>
          </ul>
        </section>

        <section style={{ marginBottom: '48px' }}>
          <h2
            style={{
              fontSize: '2rem',
              fontWeight: '700',
              marginBottom: '16px',
              color: '#f1f5f9',
            }}
          >
            Data Protection
          </h2>
          <p style={{ marginBottom: '16px' }}>
            We implement appropriate technical and organizational security
            measures to protect your personal information against accidental or
            unlawful destruction, loss, alteration, unauthorized disclosure, or
            access.
          </p>
        </section>

        <section style={{ marginBottom: '48px' }}>
          <h2
            style={{
              fontSize: '2rem',
              fontWeight: '700',
              marginBottom: '16px',
              color: '#f1f5f9',
            }}
          >
            Third-Party Services
          </h2>
          <p style={{ marginBottom: '16px' }}>
            We may use third-party services that collect information including:
          </p>
          <ul style={{ marginLeft: '24px' }}>
            <li>Email service providers for newsletter distribution</li>
            <li>Analytics services to understand website usage</li>
            <li>Cloud hosting services for website infrastructure</li>
          </ul>
        </section>

        <section style={{ marginBottom: '48px' }}>
          <h2
            style={{
              fontSize: '2rem',
              fontWeight: '700',
              marginBottom: '16px',
              color: '#f1f5f9',
            }}
          >
            Your Rights
          </h2>
          <p style={{ marginBottom: '16px' }}>You have the right to:</p>
          <ul style={{ marginLeft: '24px' }}>
            <li>Access the personal information we hold about you</li>
            <li>Request correction of inaccurate information</li>
            <li>Request deletion of your personal information</li>
            <li>Opt-out of marketing communications</li>
            <li>Withdraw consent at any time</li>
          </ul>
        </section>

        <section style={{ marginBottom: '48px' }}>
          <h2
            style={{
              fontSize: '2rem',
              fontWeight: '700',
              marginBottom: '16px',
              color: '#f1f5f9',
            }}
          >
            Cookies
          </h2>
          <p>
            We use cookies and similar tracking technologies to enhance your
            experience on our website. You can control cookie preferences
            through your browser settings.
          </p>
        </section>

        <section style={{ marginBottom: '48px' }}>
          <h2
            style={{
              fontSize: '2rem',
              fontWeight: '700',
              marginBottom: '16px',
              color: '#f1f5f9',
            }}
          >
            Contact Us
          </h2>
          <p>
            If you have any questions about this Privacy Policy or our data
            practices, please contact us at:
          </p>
          <p style={{ marginTop: '16px' }}>
            Email:{' '}
            <a
              href="mailto:hello@hitit.ai"
              style={{ color: '#fb923c', textDecoration: 'none' }}
            >
              hello@hitit.ai
            </a>
          </p>
        </section>

        <section>
          <h2
            style={{
              fontSize: '2rem',
              fontWeight: '700',
              marginBottom: '16px',
              color: '#f1f5f9',
            }}
          >
            Updates to This Policy
          </h2>
          <p>
            We may update this Privacy Policy from time to time. We will notify
            you of any changes by posting the new Privacy Policy on this page
            and updating the &quot;Last updated&quot; date.
          </p>
        </section>
      </div>
    </main>
  )
}
