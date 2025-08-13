'use client'

import { trackEmailSignup } from './BlogAnalytics'

interface EmailCaptureTrackingProps {
  source: string
  postTitle?: string
  children: React.ReactNode
}

export default function EmailCaptureTracking({ 
  source, 
  postTitle, 
  children 
}: EmailCaptureTrackingProps) {
  const handleEmailSubmit = (e: React.FormEvent) => {
    // Track the email signup
    trackEmailSignup(source, postTitle)
    
    // Let the form submit normally
    // The actual form handling is done by your existing components
  }

  return (
    <div onSubmit={handleEmailSubmit}>
      {children}
    </div>
  )
}
