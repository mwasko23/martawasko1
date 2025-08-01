// types/supabase.ts

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      email_subscribers: {
        Row: {
          id: string
          email: string
          source: string
          subscriber_type: 'general' | 'inner-circle' | 'beta-tester'
          status: string
          tags: string[]
          metadata: Json
          confirmed: boolean
          confirmed_at: string | null
          unsubscribed: boolean
          unsubscribed_at: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          email: string
          source: string
          subscriber_type: 'general' | 'inner-circle' | 'beta-tester'
          status?: string
          tags?: string[]
          metadata?: Json
          confirmed?: boolean
          confirmed_at?: string | null
          unsubscribed?: boolean
          unsubscribed_at?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          source?: string
          subscriber_type?: 'general' | 'inner-circle' | 'beta-tester'
          status?: string
          tags?: string[]
          metadata?: Json
          confirmed?: boolean
          confirmed_at?: string | null
          unsubscribed?: boolean
          unsubscribed_at?: string | null
          created_at?: string
          updated_at?: string
        }
      }
    }
    Views: {
      subscriber_stats: {
        Row: {
          subscriber_type: string
          total_count: number
          confirmed_count: number
          active_count: number
          new_this_week: number
          new_this_month: number
        }
      }
    }
    Functions: {
      upsert_subscriber: {
        Args: {
          p_email: string
          p_source: string
          p_type: string
          p_tags?: string[]
          p_metadata?: Json
        }
        Returns: {
          success: boolean
          message: string
          subscriber_id: string | null
        }[]
      }
      get_subscriber_growth: {
        Args: {
          p_days?: number
          p_type?: string
        }
        Returns: {
          date: string
          total_subscribers: number
          new_subscribers: number
        }[]
      }
    }
  }
}

// Helper types
export type EmailSubscriber =
  Database['public']['Tables']['email_subscribers']['Row']
export type NewEmailSubscriber =
  Database['public']['Tables']['email_subscribers']['Insert']
export type SubscriberType =
  Database['public']['Tables']['email_subscribers']['Row']['subscriber_type']
export type SubscriberStats =
  Database['public']['Views']['subscriber_stats']['Row']

// API Response types
export interface SubscriptionResponse {
  success: boolean
  message?: string
  type?: SubscriberType
  error?: string
}

export interface SubscriptionStatus {
  subscribed: boolean
  types: {
    type: SubscriberType
    status: string
    confirmed: boolean
    since: string
  }[]
}
