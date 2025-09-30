'use client'

import { useEffect } from 'react'

interface BlogAnalyticsProps {
  postTitle: string
  postCategory: string
  postTags: string[]
  readTime: string
}

export default function BlogAnalytics({ 
  postTitle, 
  postCategory, 
  postTags, 
  readTime 
}: BlogAnalyticsProps) {
  useEffect(() => {
    // Analytics tracking has been removed
    // Vercel Analytics handles basic page view tracking automatically
    
    // You can add custom analytics here in the future if needed
    console.log('Blog post viewed:', {
      title: postTitle,
      category: postCategory,
      tags: postTags,
      readTime: readTime
    })
  }, [postTitle, postCategory, postTags, readTime])

  return null // This component doesn't render anything
}

// Utility functions for tracking specific blog interactions
export const trackEmailSignup = (source: string, postTitle?: string) => {
  // Log email signup for development/debugging
  console.log('Email signup:', {
    source: source,
    postTitle: postTitle || 'unknown'
  })
}

export const trackPodcastClick = (episodeNumber?: number, postTitle?: string) => {
  // Log podcast click for development/debugging
  console.log('Podcast click:', {
    episode: episodeNumber || 'unknown',
    postTitle: postTitle || 'unknown'
  })
}

export const trackRelatedPostClick = (targetSlug: string, sourcePost: string) => {
  // Log related post click for development/debugging
  console.log('Related post click:', {
    target: targetSlug,
    source: sourcePost
  })
}
