import { createClient } from '@supabase/supabase-js'

// Client-side Supabase client
export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

// Admin client for server-side operations (with service role key)
export const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_KEY!,
  {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  }
)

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
