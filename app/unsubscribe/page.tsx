'use client'

import { Suspense } from 'react'
import dynamic from 'next/dynamic'

// Force dynamic rendering to avoid prerendering issues with useSearchParams
export const dynamic = 'force-dynamic'

// Dynamically import the component that uses useSearchParams
const UnsubscribeContent = dynamic(
  () => import('./UnsubscribeContent'),
  {
    ssr: false,
    loading: () => (
      <main
        style={{
          minHeight: '100vh',
          backgroundColor: '#0f172a',
          color: '#e2e8f0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div style={{ textAlign: 'center' }}>
          <div 
            style={{
              width: '40px',
              height: '40px',
              margin: '0 auto',
              border: '3px solid #3b82f6',
              borderRadius: '50%',
              borderTopColor: 'transparent',
              animation: 'spin 1s linear infinite',
            }}
          />
          <style jsx>{`
            @keyframes spin {
              to { transform: rotate(360deg); }
            }
          `}</style>
        </div>
      </main>
    )
  }
)

export default function UnsubscribePage() {
  return <UnsubscribeContent />
}
