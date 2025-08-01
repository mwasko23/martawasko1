import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Terms of Service - HitIt.ai',
  description:
    'Terms of Service for HitIt.ai - Our terms and conditions for using our services.',
}

export default function TermsOfService() {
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
        Terms of Service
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
            1. Acceptance of Terms
          </h2>
          <p style={{ marginBottom: '16px' }}>
            By accessing and using HitIt.ai (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;), you accept
            and agree to be bound by the terms and provision of this agreement.
            If you do not agree to these terms, please do not use our services.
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
            2. Description of Service
          </h2>
          <p style={{ marginBottom: '16px' }}>
            HitIt.ai provides AI-powered automation tools and resources designed
            to help knowledge workers escape repetitive Excel tasks. Our
            services include:
          </p>
          <ul style={{ marginLeft: '24px' }}>
            <li>Educational content about automation and AI</li>
            <li>Newsletter with tips and insights</li>
            <li>Access to automation tools (when available)</li>
            <li>Community resources and support</li>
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
            3. User Accounts
          </h2>
          <p style={{ marginBottom: '16px' }}>
            When you create an account or subscribe to our services, you must
            provide accurate and complete information. You are responsible for:
          </p>
          <ul style={{ marginLeft: '24px' }}>
            <li>Maintaining the confidentiality of your account</li>
            <li>All activities that occur under your account</li>
            <li>Notifying us immediately of any unauthorized use</li>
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
            4. Acceptable Use
          </h2>
          <p style={{ marginBottom: '16px' }}>You agree not to:</p>
          <ul style={{ marginLeft: '24px' }}>
            <li>Use our services for any illegal or unauthorized purpose</li>
            <li>Violate any laws in your jurisdiction</li>
            <li>Transmit any malicious code or viruses</li>
            <li>Attempt to gain unauthorized access to our systems</li>
            <li>Harass, abuse, or harm other users</li>
            <li>Use our content without proper attribution</li>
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
            5. Intellectual Property
          </h2>
          <p style={{ marginBottom: '16px' }}>
            All content on HitIt.ai, including text, graphics, logos, and
            software, is the property of HitIt.ai or its content suppliers and
            is protected by intellectual property laws. You may not:
          </p>
          <ul style={{ marginLeft: '24px' }}>
            <li>Copy, modify, or distribute our content without permission</li>
            <li>Use our trademarks without written consent</li>
            <li>Remove any copyright or proprietary notices</li>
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
            6. Disclaimer of Warranties
          </h2>
          <p>
            Our services are provided &quot;as is&quot; without any warranties, express or
            implied. We do not warrant that:
          </p>
          <ul style={{ marginLeft: '24px', marginTop: '16px' }}>
            <li>The services will be uninterrupted or error-free</li>
            <li>The results obtained will be accurate or reliable</li>
            <li>Any errors in the service will be corrected</li>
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
            7. Limitation of Liability
          </h2>
          <p>
            In no event shall HitIt.ai be liable for any indirect, incidental,
            special, consequential, or punitive damages resulting from your use
            or inability to use our services.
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
            8. Indemnification
          </h2>
          <p>
            You agree to indemnify and hold harmless HitIt.ai from any claims,
            losses, damages, liabilities, and expenses arising from your use of
            our services or violation of these terms.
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
            9. Termination
          </h2>
          <p>
            We reserve the right to terminate or suspend your access to our
            services at any time, without prior notice, for any reason,
            including breach of these terms.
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
            10. Governing Law
          </h2>
          <p>
            These terms shall be governed by and construed in accordance with
            the laws of the jurisdiction in which HitIt.ai operates, without
            regard to its conflict of law provisions.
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
            11. Changes to Terms
          </h2>
          <p>
            We reserve the right to modify these terms at any time. We will
            notify users of any material changes by posting the new terms on
            this page and updating the &quot;Last updated&quot; date.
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
            12. Contact Information
          </h2>
          <p>
            If you have any questions about these Terms of Service, please
            contact us at:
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
      </div>
    </main>
  )
}
