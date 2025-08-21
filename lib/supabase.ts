import { createClient } from '@supabase/supabase-js'

// Lazy initialization function for client-side Supabase client
export const getSupabase = () => {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    throw new Error('Missing Supabase environment variables')
  }
  
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  )
}

// Lazy initialization function for admin client
export const getSupabaseAdmin = () => {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.SUPABASE_SERVICE_KEY) {
    throw new Error('Missing Supabase admin environment variables')
  }
  
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.SUPABASE_SERVICE_KEY,
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    }
  )
}

// For backward compatibility - these will only initialize when actually used
export const supabase = typeof window !== 'undefined' && process.env.NEXT_PUBLIC_SUPABASE_URL 
  ? createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    )
  : null as ReturnType<typeof createClient> | null

export const supabaseAdmin = process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_KEY
  ? createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL,
      process.env.SUPABASE_SERVICE_KEY,
      {
        auth: {
          autoRefreshToken: false,
          persistSession: false,
        },
      }
    )
  : null as ReturnType<typeof createClient> | null

// Types for our database
export interface EmailSubscriber {
  id: string
  email: string
  source: string
  subscriber_type: 'general' | 'beta-tester' | 'inner-circle'
  tags: string[]
  metadata: Record<string, unknown>
  status: 'active' | 'inactive'
  confirmed: boolean
  unsubscribed: boolean
  created_at: string
  updated_at: string
  confirmed_at?: string
  unsubscribed_at?: string
}

export interface SubscriberStats {
  total_subscribers: number
  general_subscribers: number
  beta_testers: number
  inner_circle: number
  active_subscribers: number
  confirmed_subscribers: number
  recent_signups: number
}

export interface ContactMessage {
  id: string
  name: string
  email: string
  subject: string
  message: string
  ip_address?: string
  user_agent?: string
  status: 'new' | 'read' | 'replied' | 'archived'
  replied_at?: string
  notes?: string
  created_at: string
  updated_at: string
}

export interface ContactStats {
  total_messages: number
  new_messages: number
  read_messages: number
  replied_messages: number
  messages_today: number
  messages_this_week: number
  messages_by_subject: Record<string, number>
}
