'use client'

import CTAButton from '@/components/CTAButton'
import Link from 'next/link'

export default function TestPage() {
  return (
    <main style={{minHeight: '100vh', backgroundColor: '#0f172a', color: '#e2e8f0', padding: '120px 0'}}>
      <div className="container" style={{maxWidth: '800px', margin: '0 auto'}}>
        <h1 style={{fontSize: '2.5rem', fontWeight: '700', marginBottom: '48px', textAlign: 'center'}}>
          Button Test Page
        </h1>
        
        <div style={{display: 'grid', gap: '24px'}}>
          {/* Test CTAButton with different actions */}
          <div style={{
            backgroundColor: '#1e293b',
            padding: '24px',
            borderRadius: '8px',
            border: '1px solid rgba(148, 163, 184, 0.1)'
          }}>
            <h3 style={{marginBottom: '16px'}}>CTAButton - Email Action (Default)</h3>
            <p style={{color: '#94a3b8', marginBottom: '16px', fontSize: '0.875rem'}}>
              Should navigate to /contact page since email modals are removed
            </p>
            <CTAButton text="Test Email Action" />
          </div>

          <div style={{
            backgroundColor: '#1e293b',
            padding: '24px',
            borderRadius: '8px',
            border: '1px solid rgba(148, 163, 184, 0.1)'
          }}>
            <h3 style={{marginBottom: '16px'}}>CTAButton - Contact Action</h3>
            <p style={{color: '#94a3b8', marginBottom: '16px', fontSize: '0.875rem'}}>
              Should navigate to /contact page
            </p>
            <CTAButton text="Test Contact Action" action="contact" />
          </div>

          <div style={{
            backgroundColor: '#1e293b',
            padding: '24px',
            borderRadius: '8px',
            border: '1px solid rgba(148, 163, 184, 0.1)'
          }}>
            <h3 style={{marginBottom: '16px'}}>CTAButton - Custom onClick</h3>
            <p style={{color: '#94a3b8', marginBottom: '16px', fontSize: '0.875rem'}}>
              Should show an alert when clicked
            </p>
            <CTAButton 
              text="Test Custom Action" 
              action="custom"
              onClick={() => alert('Custom onClick working!')}
            />
          </div>

          <div style={{
            backgroundColor: '#1e293b',
            padding: '24px',
            borderRadius: '8px',
            border: '1px solid rgba(148, 163, 184, 0.1)'
          }}>
            <h3 style={{marginBottom: '16px'}}>Regular Link Button</h3>
            <p style={{color: '#94a3b8', marginBottom: '16px', fontSize: '0.875rem'}}>
              Should navigate to /tools page
            </p>
            <Link href="/tools" className="btn-primary">
              Go to Tools Page →
            </Link>
          </div>

          <div style={{
            backgroundColor: '#1e293b',
            padding: '24px',
            borderRadius: '8px',
            border: '1px solid rgba(148, 163, 184, 0.1)'
          }}>
            <h3 style={{marginBottom: '16px'}}>Disabled Button</h3>
            <p style={{color: '#94a3b8', marginBottom: '16px', fontSize: '0.875rem'}}>
              Should not be clickable
            </p>
            <CTAButton 
              text="Disabled Button" 
              disabled={true}
              style={{opacity: 0.5, cursor: 'not-allowed'}}
            />
          </div>
        </div>

        <div style={{marginTop: '48px', textAlign: 'center'}}>
          <Link href="/" className="btn-primary">
            ← Back to Homepage
          </Link>
        </div>
      </div>
    </main>
  )
}
