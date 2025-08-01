import {
  Body,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Img,
  Link,
  Preview,
  Section,
  Text,
  Button,
} from '@react-email/components'
import * as React from 'react'

interface WelcomeEmailProps {
  email: string
  name?: string
  subscriberType?: string
}

export const WelcomeEmail = ({
  email = 'subscriber@example.com',
  name,
  subscriberType = 'general',
}: WelcomeEmailProps) => {
  const previewText = `Welcome to Hitit.ai - Your Excel Automation Journey Begins!`

  return (
    <Html>
      <Head />
      <Preview>{previewText}</Preview>
      <Body style={main}>
        <Container style={container}>
          {/* Header with Logo */}
          <Section style={header}>
            <Heading style={logo}>Hitit.ai</Heading>
            <Text style={tagline}>Escape Excel Hell</Text>
          </Section>

          <Section style={contentSection}>
            <Text style={greeting}>Hey {name || email.split('@')[0]},</Text>

            <Text style={paragraph}>
              You just took the first step towards escaping Excel Hell. That&apos;s
              huge!
            </Text>

            <Text style={paragraph}>
              I&apos;m Marta, and I&apos;ve been where you are - drowning in spreadsheets,
              fighting with formulas, and wondering if there&apos;s a better way.
            </Text>

            <Text style={paragraph}>
              <strong>Good news: There is, and you just found it.</strong>
            </Text>

            <Heading style={subheading}>Here&apos;s what happens next:</Heading>

            <Section style={benefitsList}>
              <div style={benefitItem}>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <div style={colorAccent}></div>
                  <Text style={benefitText}>
                    <strong>Automation tips</strong> that actually work (no
                    corporate BS)
                  </Text>
                </div>
              </div>
              <div style={benefitItem}>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <div
                    style={{
                      ...colorAccent,
                      background: 'linear-gradient(135deg, #ec4899, #a855f7)',
                    }}
                  ></div>
                  <Text style={benefitText}>
                    <strong>Free templates and tools</strong> to simplify your
                    work immediately
                  </Text>
                </div>
              </div>
              <div style={benefitItem}>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <div
                    style={{
                      ...colorAccent,
                      background: 'linear-gradient(135deg, #3b82f6, #10b981)',
                    }}
                  ></div>
                  <Text style={benefitText}>
                    <strong>Practical automation guides</strong> - Start small,
                    win big
                  </Text>
                </div>
              </div>
              <div style={benefitItem}>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <div
                    style={{
                      ...colorAccent,
                      background: 'linear-gradient(135deg, #a855f7, #fb923c)',
                    }}
                  ></div>
                  <Text style={benefitText}>
                    <strong>Real stories and case studies</strong> from Excel
                    escapees
                  </Text>
                </div>
              </div>
            </Section>

            <Section style={ctaSection}>
              <Button href="https://hitit.ai" style={ctaButton}>
                Explore Hitit.ai
              </Button>
            </Section>

            <Text style={signature}>
              Welcome to the community!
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
              You&apos;re receiving this because you subscribed at{' '}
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
              Hitit.ai • Escaping Excel Hell Since 2024
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  )
}

export default WelcomeEmail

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
  background:
    'linear-gradient(135deg, #fb923c 0%, #f97316 25%, #ec4899 75%, #a855f7 100%)',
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

const heroSection = {
  display: 'none' as const,
}

const heroGradient = {
  display: 'none' as const,
}

const heroTitle = {
  color: '#ffffff',
  fontSize: '28px',
  fontWeight: '600',
  margin: '0',
  lineHeight: '36px',
}

const contentSection = {
  padding: '48px',
}

const greeting = {
  color: '#f1f5f9',
  fontSize: '18px',
  lineHeight: '28px',
  margin: '0 0 16px',
  fontWeight: '500',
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

const colorAccent = {
  width: '4px',
  height: '40px',
  background: 'linear-gradient(135deg, #fb923c, #f97316)',
  borderRadius: '2px',
  marginRight: '16px',
  flexShrink: 0,
}

const benefitIcon = {
  fontSize: '24px',
  marginRight: '16px',
  marginTop: '2px',
  minWidth: '32px',
}

const benefitText = {
  color: '#cbd5e1',
  fontSize: '15px',
  lineHeight: '24px',
  margin: '0',
  flex: 1,
}

const ctaSection = {
  textAlign: 'center' as const,
  margin: '40px 0',
}

const ctaButton = {
  background: 'linear-gradient(135deg, #fb923c 0%, #f97316 50%, #ea580c 100%)',
  borderRadius: '8px',
  color: '#ffffff',
  fontSize: '16px',
  fontWeight: '600',
  textDecoration: 'none',
  textAlign: 'center' as const,
  padding: '14px 32px',
  display: 'inline-block',
  boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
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
