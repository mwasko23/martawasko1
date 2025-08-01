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

interface BetaAccessWelcomeEmailProps {
  email: string
  name?: string
}

export const BetaAccessWelcomeEmail = ({
  email = 'subscriber@example.com',
  name,
}: BetaAccessWelcomeEmailProps) => {
  const previewText = `Beta Access Approved - Get ready to test the future of Excel automation`

  return (
    <Html>
      <Head />
      <Preview>{previewText}</Preview>
      <Body style={main}>
        <Container style={container}>
          {/* Header with Logo */}
          <Section style={header}>
            <Heading style={logo}>Hitit.ai Beta Program</Heading>
            <Text style={tagline}>Shape the Future of Automation</Text>
          </Section>

          <Section style={contentSection}>
            <Text style={greeting}>
              Congratulations {name || email.split('@')[0]}!
            </Text>

            <Text style={heroText}>
              Your beta access application has been approved!
            </Text>

            <Text style={paragraph}>
              You&apos;re now part of an exclusive group of early adopters who will
              test and shape our Excel automation tools before anyone else.
            </Text>

            <Text style={paragraph}>
              <strong>Why this matters:</strong> Your feedback will directly
              influence what we build. You&apos;re not just a tester - you&apos;re a
              co-creator.
            </Text>

            <Heading style={subheading}>Your Beta Tester Benefits:</Heading>

            <Section style={benefitsList}>
              <div style={benefitItem}>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <div style={percentBadge}>50% OFF</div>
                  <div style={{ flex: 1 }}>
                    <Text style={benefitTitle}>Half-price access forever</Text>
                    <Text style={benefitDescription}>
                      This discount stays with you even after public launch
                    </Text>
                  </div>
                </div>
              </div>
              <div style={benefitItem}>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <div style={iconBadge}>DIRECT ACCESS</div>
                  <div style={{ flex: 1 }}>
                    <Text style={benefitTitle}>Direct line to Marta</Text>
                    <Text style={benefitDescription}>
                      Your feedback goes straight to the founder
                    </Text>
                  </div>
                </div>
              </div>
              <div style={benefitItem}>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <div
                    style={{
                      ...iconBadge,
                      background: 'linear-gradient(135deg, #10b981, #059669)',
                    }}
                  >
                    LIFETIME
                  </div>
                  <div style={{ flex: 1 }}>
                    <Text style={benefitTitle}>Lifetime updates</Text>
                    <Text style={benefitDescription}>
                      Every improvement, every new feature, forever
                    </Text>
                  </div>
                </div>
              </div>
            </Section>

            <Section style={timelineSection}>
              <Heading style={timelineHeading}>What&apos;s Coming:</Heading>
              <div style={comingSoonBox}>
                <Text style={comingSoonTitle}>
                  Exciting Tools in Development
                </Text>
                <Text style={comingSoonText}>
                  We&apos;re building something special for Excel escapees. As a beta
                  tester, you&apos;ll be the first to know when new tools are ready
                  for testing.
                </Text>
                <div style={comingSoonBadge}>MORE DETAILS COMING SOON</div>
              </div>
            </Section>

            <Section style={ctaSection}>
              <Button href="https://hitit.ai" style={ctaButton}>
                Visit Hitit.ai
              </Button>
            </Section>

            <Text style={importantNote}>
              <strong>Action Required:</strong> Watch for our beta testing
              surveys. Your input shapes everything we build.
            </Text>

            <Text style={signature}>
              Welcome to the revolution,
              <br />
              <br />
              <strong>Marta</strong>
              <br />
              <span style={signatureTitle}>Founder, Hitit.ai</span>
              <br />
              <span style={signaturePS}>
                P.S. Stay tuned - we&apos;ll be in touch soon with exciting updates
                about what&apos;s coming!
              </span>
            </Text>
          </Section>

          <Hr style={hr} />

          <Section style={footer}>
            <Text style={footerText}>
              You&apos;re receiving this because you applied for beta access at{' '}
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
              Hitit.ai Beta Program • Building the Future Together
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  )
}

export default BetaAccessWelcomeEmail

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
  border: '2px solid rgba(251, 146, 60, 0.3)',
}

const header = {
  background: 'linear-gradient(135deg, #fb923c 0%, #a855f7 100%)',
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
  margin: '0 0 16px',
  fontWeight: '600',
}

const heroText = {
  color: '#fb923c',
  fontSize: '24px',
  lineHeight: '32px',
  margin: '0 0 24px',
  fontWeight: '700',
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
  marginBottom: '20px',
  backgroundColor: 'rgba(168, 85, 247, 0.15)',
  padding: '20px',
  borderRadius: '8px',
  border: '1px solid rgba(168, 85, 247, 0.3)',
}

const percentBadge = {
  background: 'linear-gradient(135deg, #fb923c, #f97316)',
  color: '#ffffff',
  fontSize: '20px',
  fontWeight: '700',
  padding: '12px 16px',
  borderRadius: '8px',
  marginRight: '16px',
  minWidth: '80px',
  textAlign: 'center' as const,
}

const iconBadge = {
  background: 'linear-gradient(135deg, #a855f7, #8b5cf6)',
  color: '#ffffff',
  fontSize: '12px',
  fontWeight: '700',
  padding: '6px 12px',
  borderRadius: '20px',
  marginRight: '16px',
  minWidth: '80px',
  textAlign: 'center' as const,
  display: 'inline-block',
}

const iconCircle = {
  width: '48px',
  height: '48px',
  borderRadius: '50%',
  background: 'linear-gradient(135deg, #a855f7, #8b5cf6)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: '24px',
  marginRight: '16px',
  flexShrink: 0,
}

const benefitText = {
  color: '#cbd5e1',
  fontSize: '15px',
  lineHeight: '24px',
  margin: '0',
  flex: '1',
}

const benefitTitle = {
  color: '#f1f5f9',
  fontSize: '16px',
  fontWeight: '600',
  lineHeight: '24px',
  margin: '0 0 4px 0',
}

const benefitDescription = {
  color: '#94a3b8',
  fontSize: '14px',
  lineHeight: '20px',
  margin: '0',
}

const comingSoonBox = {
  backgroundColor: 'rgba(168, 85, 247, 0.15)',
  border: '2px dashed rgba(168, 85, 247, 0.3)',
  borderRadius: '12px',
  padding: '32px',
  textAlign: 'center' as const,
}

const comingSoonTitle = {
  color: '#fb923c',
  fontSize: '20px',
  fontWeight: '600',
  marginBottom: '12px',
}

const comingSoonText = {
  color: '#cbd5e1',
  fontSize: '16px',
  lineHeight: '26px',
  marginBottom: '20px',
}

const comingSoonBadge = {
  display: 'inline-block',
  background: 'linear-gradient(135deg, #fb923c, #a855f7)',
  color: '#ffffff',
  fontSize: '12px',
  fontWeight: '700',
  padding: '8px 16px',
  borderRadius: '20px',
  letterSpacing: '1px',
}

const timelineSection = {
  margin: '40px 0',
}

const timelineHeading = {
  color: '#f1f5f9',
  fontSize: '18px',
  fontWeight: '600',
  margin: '0 0 20px',
}

const timelineItem = {
  marginBottom: '20px',
  paddingLeft: '20px',
  borderLeft: '2px solid rgba(148, 163, 184, 0.2)',
}

const timelineDate = {
  color: '#fb923c',
  fontSize: '14px',
  fontWeight: '600',
  marginBottom: '4px',
}

const timelineText = {
  color: '#94a3b8',
  fontSize: '15px',
  lineHeight: '24px',
  margin: '0',
}

const ctaSection = {
  textAlign: 'center' as const,
  margin: '40px 0',
}

const ctaButton = {
  background: 'linear-gradient(135deg, #fb923c 0%, #a855f7 100%)',
  borderRadius: '8px',
  color: '#ffffff',
  fontSize: '16px',
  fontWeight: '600',
  textDecoration: 'none',
  textAlign: 'center' as const,
  padding: '16px 40px',
  display: 'inline-block',
  boxShadow: '0 4px 12px rgba(251, 146, 60, 0.4)',
}

const importantNote = {
  backgroundColor: 'rgba(168, 85, 247, 0.15)',
  border: '1px solid rgba(168, 85, 247, 0.3)',
  borderRadius: '8px',
  padding: '16px',
  color: '#a855f7',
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
  color: '#fb923c',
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
  color: '#fb923c',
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
