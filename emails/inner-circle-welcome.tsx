import {
  Body,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Link,
  Preview,
  Section,
  Text,
  Button,
} from '@react-email/components'
import * as React from 'react'

interface InnerCircleWelcomeEmailProps {
  email: string
  name?: string
}

export const InnerCircleWelcomeEmail = ({
  email = 'subscriber@example.com',
  name,
}: InnerCircleWelcomeEmailProps) => {
  const previewText = `Welcome to the Excel Hell Inner Circle - Your exclusive access awaits`

  return (
    <Html>
      <Head />
      <Preview>{previewText}</Preview>
      <Body style={main}>
        <Container style={container}>
          {/* Header with Logo */}
          <Section style={header}>
            <Heading style={logo}>Hitit.ai Inner Circle</Heading>
            <Text style={tagline}>For the Automation Elite</Text>
          </Section>

          <Section style={contentSection}>
            <Text style={greeting}>
              Welcome to the Inner Circle, {name || email.split('@')[0]}!
            </Text>

            <Text style={paragraph}>
              You&apos;ve just joined an exclusive group of Excel escapees who are
              ready to lead the automation revolution in their organizations.
            </Text>

            <Text style={paragraph}>
              <strong>This isn&apos;t just another email list.</strong> You&apos;re now
              part of a community of forward-thinking professionals who refuse
              to accept the status quo.
            </Text>

            <Heading style={subheading}>Your Inner Circle Benefits:</Heading>

            <Section style={benefitsList}>
              <div style={benefitItem}>
                <div style={benefitBadge}>EARLY ACCESS</div>
                <Text style={benefitText}>
                  Get new tools months before public release. You&apos;ll be the
                  first to test IdeaDeck, DeckFlow, and all our advanced
                  automation systems.
                </Text>
              </div>
              <div style={benefitItem}>
                <div style={benefitBadge}>AI TEAM TOOLS</div>
                <Text style={benefitText}>
                  Access to Supervisor, Observer, and Router agents when they
                  launch in 2026. Build AI teams that work while you sleep.
                </Text>
              </div>
              <div style={benefitItem}>
                <div style={benefitBadge}>DIRECT SUPPORT</div>
                <Text style={benefitText}>
                  Private Slack community + monthly Q&A sessions with me. Get
                  your questions answered directly.
                </Text>
              </div>
              <div style={benefitItem}>
                <div style={benefitBadge}>EXCLUSIVE CONTENT</div>
                <Text style={benefitText}>
                  Advanced automation strategies, case studies, and
                  implementation guides not available anywhere else.
                </Text>
              </div>
            </Section>

            <Text style={importantNote}>
              <strong>Important:</strong> Inner Circle membership officially
              opens in 2026, but you&apos;re on the priority list. I&apos;ll be sharing
              exclusive previews and early insights with you throughout 2025.
            </Text>

            <Text style={signature}>
              Ready to revolutionize how work gets done?
              <br />
              <br />
              <strong>Marta</strong>
              <br />
              <span style={signatureTitle}>Founder, Hitit.ai</span>
            </Text>
          </Section>

          <Hr style={hr} />

          <Section style={footer}>
            <Text style={footerText}>
              You&apos;re receiving this because you joined the Inner Circle waitlist
              at{' '}
              <Link href="https://hitit.ai" style={link}>
                hitit.ai
              </Link>
            </Text>
            <Text style={footerLinks}>
              <Link
                href={`https://hitit.ai/unsubscribe?email=${encodeURIComponent(email)}`}
                style={footerLink}
              >
                Unsubscribe
              </Link>
              {' • '}
              <Link href="https://hitit.ai/privacy" style={footerLink}>
                Privacy Policy
              </Link>
              {' • '}
              <Link href="https://hitit.ai" style={footerLink}>
                Visit Website
              </Link>
            </Text>
            <Text style={address}>
              Hitit.ai Inner Circle • Exclusive Access for Automation Leaders
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  )
}

export default InnerCircleWelcomeEmail

// Styles
const main = {
  backgroundColor: '#0f172a',
  fontFamily:
    '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Oxygen-Sans,Ubuntu,Cantarell,"Helvetica Neue",sans-serif',
}

const container = {
  backgroundColor: '#1e293b',
  margin: '0 auto',
  padding: '0',
  marginBottom: '64px',
  maxWidth: '600px',
  borderRadius: '12px',
  overflow: 'hidden',
  boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)',
  border: '2px solid rgba(59, 130, 246, 0.3)',
}

const header = {
  background: 'linear-gradient(135deg, #3b82f6 0%, #10b981 50%, #fbbf24 100%)',
  padding: '48px',
  textAlign: 'center' as const,
}

const logo = {
  color: '#ffffff',
  fontSize: '36px',
  fontWeight: '700',
  margin: '0',
  padding: '0',
  lineHeight: '42px',
}

const tagline = {
  color: 'rgba(255, 255, 255, 0.95)',
  fontSize: '14px',
  margin: '8px 0 0 0',
  textTransform: 'uppercase' as const,
  letterSpacing: '2px',
}

const contentSection = {
  padding: '48px',
}

const greeting = {
  color: '#f1f5f9',
  fontSize: '20px',
  lineHeight: '28px',
  margin: '0 0 24px',
  fontWeight: '600',
}

const subheading = {
  color: '#f1f5f9',
  fontSize: '20px',
  fontWeight: '600',
  margin: '32px 0 24px',
  lineHeight: '28px',
}

const paragraph = {
  color: '#cbd5e1',
  fontSize: '16px',
  lineHeight: '26px',
  margin: '16px 0',
}

const benefitsList = {
  margin: '24px 0 32px',
}

const benefitItem = {
  marginBottom: '24px',
  backgroundColor: 'rgba(168, 85, 247, 0.15)',
  padding: '20px',
  borderRadius: '8px',
  border: '1px solid rgba(168, 85, 247, 0.3)',
}

const benefitBadge = {
  display: 'inline-block',
  background: 'linear-gradient(135deg, #3b82f6, #10b981)',
  color: '#ffffff',
  fontSize: '12px',
  fontWeight: '700',
  padding: '6px 12px',
  borderRadius: '20px',
  letterSpacing: '0.5px',
  marginBottom: '12px',
}

const benefitText = {
  color: '#cbd5e1',
  fontSize: '15px',
  lineHeight: '24px',
  margin: '0',
}

const ctaSection = {
  textAlign: 'center' as const,
  margin: '40px 0',
}

const ctaButton = {
  background: 'linear-gradient(135deg, #3b82f6 0%, #10b981 50%, #fbbf24 100%)',
  borderRadius: '8px',
  color: '#ffffff',
  fontSize: '16px',
  fontWeight: '600',
  textDecoration: 'none',
  textAlign: 'center' as const,
  padding: '16px 40px',
  display: 'inline-block',
  boxShadow: '0 4px 12px rgba(59, 130, 246, 0.4)',
}

const importantNote = {
  backgroundColor: 'rgba(168, 85, 247, 0.15)',
  border: '1px solid rgba(168, 85, 247, 0.3)',
  borderRadius: '8px',
  padding: '16px',
  color: '#fbbf24',
  fontSize: '15px',
  lineHeight: '24px',
  margin: '32px 0',
}

const signature = {
  color: '#cbd5e1',
  fontSize: '16px',
  lineHeight: '26px',
  margin: '32px 0 0',
}

const signatureTitle = {
  color: '#94a3b8',
  fontSize: '14px',
}

const signaturePS = {
  color: '#60a5fa',
  fontSize: '14px',
  fontStyle: 'italic' as const,
  display: 'block',
  marginTop: '16px',
}

const hr = {
  borderColor: '#334155',
  margin: '0',
}

const footer = {
  padding: '32px 48px',
  backgroundColor: '#0f172a',
}

const footerText = {
  color: '#64748b',
  fontSize: '14px',
  lineHeight: '20px',
  textAlign: 'center' as const,
  margin: '0 0 8px',
}

const footerLinks = {
  color: '#64748b',
  fontSize: '14px',
  lineHeight: '20px',
  textAlign: 'center' as const,
  margin: '0 0 8px',
}

const link = {
  color: '#60a5fa',
  textDecoration: 'underline',
}

const footerLink = {
  color: '#64748b',
  textDecoration: 'underline',
  margin: '0 8px',
}

const address = {
  color: '#64748b',
  fontSize: '12px',
  lineHeight: '20px',
  textAlign: 'center' as const,
  margin: '16px 0 0',
}
