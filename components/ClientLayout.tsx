'use client'

// import { useState, useEffect } from 'react'  // Removed - no longer needed

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // Email modal functionality removed
  return <>{children}</>
}
