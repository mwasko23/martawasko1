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
    // Only run analytics if in browser environment
    if (typeof window === 'undefined') return
    
    // Track page view with post metadata
    if (window.gtag) {
      window.gtag('event', 'page_view', {
        page_title: postTitle,
        page_location: window.location.href,
        content_group1: postCategory,
        content_group2: postTags.join(', '),
        custom_map: {
          dimension1: postCategory,
          dimension2: readTime,
        }
      })
    }

    // Track scroll depth
    let scrollDepth = 0
    const trackScrollDepth = () => {
      const scrollTop = window.pageYOffset
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const scrollPercent = Math.round((scrollTop / docHeight) * 100)
      
      if (scrollPercent > scrollDepth && scrollPercent % 25 === 0) {
        scrollDepth = scrollPercent
        if (window.gtag) {
          window.gtag('event', 'scroll', {
            event_category: 'engagement',
            event_label: `${scrollPercent}%`,
            value: scrollPercent,
            post_title: postTitle
          })
        }
      }
    }

    // Track reading time
    const startTime = Date.now()
    const trackReadingTime = () => {
      const timeSpent = Math.round((Date.now() - startTime) / 1000)
      if (timeSpent > 30 && window.gtag) { // Only track if spent more than 30 seconds
        window.gtag('event', 'engagement_time', {
          event_category: 'engagement',
          event_label: 'blog_post_reading',
          value: timeSpent,
          post_title: postTitle,
          post_category: postCategory
        })
      }
    }

    window.addEventListener('scroll', trackScrollDepth)
    window.addEventListener('beforeunload', trackReadingTime)
    
    return () => {
      window.removeEventListener('scroll', trackScrollDepth)
      window.removeEventListener('beforeunload', trackReadingTime)
    }
  }, [postTitle, postCategory, postTags, readTime])

  return null // This component doesn't render anything
}

// Utility functions for tracking specific blog interactions
export const trackEmailSignup = (source: string, postTitle?: string) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'email_signup', {
      event_category: 'conversion',
      event_label: source,
      post_title: postTitle || 'unknown',
      value: 1
    })
  }
}

export const trackPodcastClick = (episodeNumber?: number, postTitle?: string) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'podcast_click', {
      event_category: 'engagement',
      event_label: `episode_${episodeNumber || 'unknown'}`,
      post_title: postTitle || 'unknown',
      value: 1
    })
  }
}

export const trackRelatedPostClick = (targetSlug: string, sourcePost: string) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'related_post_click', {
      event_category: 'navigation',
      event_label: targetSlug,
      source_post: sourcePost,
      value: 1
    })
  }
}

// Add global gtag typing
declare global {
  interface Window {
    gtag: (
      command: string,
      targetId: string | Date,
      config?: Record<string, unknown>
    ) => void
  }
}
