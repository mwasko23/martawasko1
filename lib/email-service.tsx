// Updated email-service.tsx to support multiple subscriber types per email
import React from 'react'
import { Resend } from 'resend'
import { getSupabaseAdmin } from './supabase'
import WelcomeEmail from '@/emails/welcome'
import BetaAccessWelcomeEmail from '@/emails/beta-access-welcome'
import InnerCircleWelcomeEmail from '@/emails/inner-circle-welcome'
// Removed render import - Resend handles React components directly

export interface SendEmailOptions {
  to: string
  subject: string
  html?: string
  react?: React.ReactElement
  from?: string
  replyTo?: string
}

export class EmailService {
  private from: string
  private resend: Resend | null = null
  private supabaseAdmin: any = null

  constructor() {
    // Configure your "from" email - must be verified in Resend
    this.from = process.env.EMAIL_FROM || 'HitIt.ai <hello@hitit.ai>'
  }

  private getResend() {
    if (!this.resend) {
      console.log('Initializing Resend with API key:', process.env.RESEND_API_KEY ? 'SET' : 'NOT SET');
      this.resend = new Resend(process.env.RESEND_API_KEY)
    }
    return this.resend
  }

  private getSupabaseAdmin() {
    if (!this.supabaseAdmin) {
      this.supabaseAdmin = getSupabaseAdmin()
    }
    return this.supabaseAdmin
  }

  /**
   * Send an email using Resend
   */
  async sendEmail(options: SendEmailOptions) {
    try {
      const { to, subject, html, react, from = this.from, replyTo } = options

      console.log('Sending email:', { to, subject, from });

      // Validate input
      if (!react && !html) {
        throw new Error('Either html or react component must be provided')
      }

      console.log('Using Resend API with key:', process.env.RESEND_API_KEY ? 'SET' : 'NOT SET');
      
      // Resend can accept either html string or react component directly
      const emailPayload: any = {
        from,
        to,
        subject,
        reply_to: replyTo,
      };
      
      if (react) {
        console.log('Using React component directly with Resend');
        emailPayload.react = react;
      } else {
        console.log('Using HTML string with Resend');
        emailPayload.html = html;
      }
      
      const { data, error } = await this.getResend().emails.send(emailPayload)

      if (error) {
        console.error('Resend API error:', error);
        throw error
      }

      console.log('Email sent successfully:', data);
      return { success: true, data }
    } catch (error) {
      console.error('Error sending email:', error)
      return { success: false, error }
    }
  }

  /**
   * Send welcome email to new subscriber
   */
  async sendWelcomeEmail(email: string, subscriberId: string, subscriberType: string, metadata?: Record<string, any>) {
    // Prepare welcome email for subscriber
    try {
      // Extract name from metadata
      const name = metadata?.name || '';
      console.log(`Preparing welcome email for ${name || email}`);
      
      // Customize subject based on subscriber type
      let subject = 'Welcome to Hitit.ai - Your Excel Escape Journey Begins!'
      
      if (subscriberType === 'beta-tester') {
        subject = 'Welcome to Hitit.ai Beta - Help Shape the Future!'
      } else if (subscriberType === 'inner-circle') {
        subject = 'Welcome to the Hitit.ai Inner Circle - Exclusive Access Granted!'
      }

      // Select the appropriate email template based on subscriber type
      let emailTemplate;
      if (subscriberType === 'beta-tester') {
        emailTemplate = <BetaAccessWelcomeEmail email={email} name={name} />;
      } else if (subscriberType === 'inner-circle') {
        emailTemplate = <InnerCircleWelcomeEmail email={email} name={name} />;
      } else {
        emailTemplate = <WelcomeEmail email={email} name={name} subscriberType={subscriberType} />;
      }

      // Send the email with welcome-specific from address
      const result = await this.sendEmail({
        to: email,
        subject,
        react: emailTemplate,
        from: process.env.EMAIL_FROM_WELCOME || this.from,
      })
      // Email sent successfully

      // Log the email send
      await this.logEmail({
        subscriber_id: subscriberId,
        email_type: 'welcome',
        subject,
        status: result.success ? 'sent' : 'failed',
        sent_at: result.success ? new Date().toISOString() : null,
        error_message: result.error ? String(result.error) : null,
        metadata: { subscriber_type: subscriberType }
      })

      return result
    } catch (error) {
      console.error('Error sending welcome email:', error)
      return { success: false, error }
    }
  }

  /**
   * Subscribe a new email address
   * Now supports multiple subscriber types for the same email
   */
  async subscribe(
    email: string,
    options: {
      source?: string
      subscriberType?: 'general' | 'beta-tester' | 'inner-circle'
      tags?: string[]
      metadata?: Record<string, unknown>
      sendWelcome?: boolean
    } = {}
  ) {
    const {
      source = 'website',
      subscriberType = 'general',
      tags = [],
      metadata = {},
      sendWelcome = true,
    } = options

    try {
      // Check if this specific email + subscriberType combination exists
      const { data: existing } = await this.getSupabaseAdmin()
        .from('email_subscribers')
        .select('id, unsubscribed, subscriber_type')
        .eq('email', email)
        .eq('subscriber_type', subscriberType)
        .single()

      if (existing) {
        // If they unsubscribed from this specific type, resubscribe them
        if (existing.unsubscribed) {
          const { error } = await this.getSupabaseAdmin()
            .from('email_subscribers')
            .update({
              unsubscribed: false,
              unsubscribed_at: null,
              status: 'active',
              updated_at: new Date().toISOString(),
            })
            .eq('id', existing.id)

          if (error) throw error

          // Send welcome email for resubscribed user
          if (sendWelcome) {
            await this.sendWelcomeEmail(email, existing.id, subscriberType, metadata)
          }

          return {
            success: true,
            message: `Successfully resubscribed to ${subscriberType}!`,
            id: existing.id,
          }
        }

        return { 
          success: false, 
          message: `Email already subscribed to ${subscriberType} list` 
        }
      }

      // Create new subscriber for this specific type
      const { data: subscriber, error } = await this.getSupabaseAdmin()
        .from('email_subscribers')
        .insert({
          email: email.toLowerCase().trim(),
          source,
          subscriber_type: subscriberType,
          tags,
          metadata,
          status: 'active',
          confirmed: false, // You might want to implement double opt-in
        })
        .select()
        .single()

      if (error) throw error

      // Generate confirmation token (for double opt-in)
      const confirmToken = await this.generateConfirmationToken(subscriber.id)

      // Check what other groups this email belongs to
      const { data: otherGroups } = await this.getSupabaseAdmin()
        .from('email_subscribers')
        .select('subscriber_type')
        .eq('email', email)
        .neq('subscriber_type', subscriberType)

      const belongsToOtherGroups = otherGroups && otherGroups.length > 0

      // Send welcome email
      if (sendWelcome) {
        console.log(`Sending welcome email to ${email} (${subscriberType})`);
        // Pass the metadata which contains the name
        const emailResult = await this.sendWelcomeEmail(email, subscriber.id, subscriberType, metadata);
        console.log('Welcome email result:', emailResult);
      } else {
        console.log(`Skipping welcome email for ${email} (sendWelcome: false)`);
      }

      return {
        success: true,
        message: belongsToOtherGroups 
          ? `Successfully added to ${subscriberType} list!`
          : `Successfully subscribed to ${subscriberType} list!`,
        id: subscriber.id,
        confirmToken, // Include this in confirmation link
        otherGroups: otherGroups?.map(g => g.subscriber_type) || []
      }
    } catch (error) {
      console.error('Error subscribing:', error)
      return { success: false, error }
    }
  }

  /**
   * Get all subscriber types for an email
   */
  async getSubscriberGroups(email: string) {
    try {
      const { data, error } = await this.getSupabaseAdmin()
        .from('email_subscribers')
        .select('subscriber_type, status, confirmed, created_at, tags')
        .eq('email', email.toLowerCase().trim())
        .order('created_at')

      if (error) throw error

      return {
        success: true,
        groups: data || []
      }
    } catch (error) {
      console.error('Error getting subscriber groups:', error)
      return { success: false, error, groups: [] }
    }
  }

  /**
   * Unsubscribe an email from a specific type or all types
   */
  async unsubscribe(token: string, unsubscribeAll: boolean = false) {
    try {
      // Verify token
      const { data: tokenData, error: tokenError } = await this.getSupabaseAdmin()
        .from('unsubscribe_tokens')
        .select('subscriber_id, used, expires_at')
        .eq('token', token)
        .single()

      if (tokenError || !tokenData) {
        return { success: false, message: 'Invalid unsubscribe link' }
      }

      if (tokenData.used) {
        return {
          success: false,
          message: 'This unsubscribe link has already been used',
        }
      }

      if (new Date(tokenData.expires_at) < new Date()) {
        return { success: false, message: 'This unsubscribe link has expired' }
      }

      // Mark token as used
      await this.getSupabaseAdmin()
        .from('unsubscribe_tokens')
        .update({ used: true })
        .eq('token', token)

      // Get the subscriber details
      const { data: subscriber } = await this.getSupabaseAdmin()
        .from('email_subscribers')
        .select('email, subscriber_type')
        .eq('id', tokenData.subscriber_id)
        .single()

      if (!subscriber) {
        return { success: false, message: 'Subscriber not found' }
      }

      if (unsubscribeAll) {
        // Unsubscribe from all types
        const { error } = await this.getSupabaseAdmin()
          .from('email_subscribers')
          .update({
            unsubscribed: true,
            unsubscribed_at: new Date().toISOString(),
            status: 'inactive',
          })
          .eq('email', subscriber.email)

        if (error) throw error

        return { success: true, message: 'Successfully unsubscribed from all lists' }
      } else {
        // Unsubscribe only from the specific type
        const { error } = await this.getSupabaseAdmin()
          .from('email_subscribers')
          .update({
            unsubscribed: true,
            unsubscribed_at: new Date().toISOString(),
            status: 'inactive',
          })
          .eq('id', tokenData.subscriber_id)

        if (error) throw error

        return { 
          success: true, 
          message: `Successfully unsubscribed from ${subscriber.subscriber_type} list` 
        }
      }
    } catch (error) {
      console.error('Error unsubscribing:', error)
      return { success: false, error }
    }
  }

  /**
   * Confirm email address (double opt-in) for a specific type
   */
  async confirmEmail(token: string) {
    try {
      // Verify token
      const { data: tokenData, error: tokenError } = await this.getSupabaseAdmin()
        .from('confirmation_tokens')
        .select('subscriber_id, used, expires_at')
        .eq('token', token)
        .single()

      if (tokenError || !tokenData) {
        return { success: false, message: 'Invalid confirmation link' }
      }

      if (tokenData.used) {
        return { success: false, message: 'Email already confirmed' }
      }

      if (new Date(tokenData.expires_at) < new Date()) {
        return { success: false, message: 'This confirmation link has expired' }
      }

      // Mark token as used
      await this.getSupabaseAdmin()
        .from('confirmation_tokens')
        .update({ used: true })
        .eq('token', token)

      // Confirm the email
      const { error } = await this.getSupabaseAdmin()
        .from('email_subscribers')
        .update({
          confirmed: true,
          confirmed_at: new Date().toISOString(),
        })
        .eq('id', tokenData.subscriber_id)

      if (error) throw error

      return { success: true, message: 'Email confirmed successfully!' }
    } catch (error) {
      console.error('Error confirming email:', error)
      return { success: false, error }
    }
  }

  /**
   * Generate a unique unsubscribe token
   */
  async generateUnsubscribeToken(subscriberId: string): Promise<string> {
    const token = crypto.randomUUID()

    await this.getSupabaseAdmin().from('unsubscribe_tokens').insert({
      subscriber_id: subscriberId,
      token,
    })

    return token
  }

  /**
   * Generate a confirmation token
   */
  async generateConfirmationToken(subscriberId: string): Promise<string> {
    const token = crypto.randomUUID()

    await this.getSupabaseAdmin().from('confirmation_tokens').insert({
      subscriber_id: subscriberId,
      token,
    })

    return token
  }

  /**
   * Log email activity
   */
  private async logEmail(log: {
    subscriber_id: string
    campaign_id?: string
    email_type: 'welcome' | 'campaign' | 'transactional' | 'notification'
    subject: string
    status:
      | 'pending'
      | 'sent'
      | 'delivered'
      | 'opened'
      | 'clicked'
      | 'bounced'
      | 'failed'
    sent_at?: string | null
    error_message?: string | null
    metadata?: Record<string, unknown>
  }) {
    try {
      await this.getSupabaseAdmin().from('email_logs').insert(log)
    } catch (error) {
      console.error('Error logging email:', error)
    }
  }

  /**
   * Get subscriber statistics with support for multiple groups
   */
  async getSubscriberStats() {
    const { data, error } = await this.getSupabaseAdmin()
      .from('subscriber_stats')
      .select('*')
      .single()

    if (error) {
      console.error('Error fetching stats:', error)
      return null
    }

    return data
  }

  /**
   * Get detailed statistics about subscriber groups
   */
  async getDetailedStats() {
    try {
      // Get basic stats
      const stats = await this.getSubscriberStats()

      // Get overlap statistics
      const { data: overlap } = await this.getSupabaseAdmin()
        .rpc('get_subscriber_overlap_stats')

      return {
        ...stats,
        overlap
      }
    } catch (error) {
      console.error('Error fetching detailed stats:', error)
      return null
    }
  }
}

// Export a singleton instance
export const emailService = new EmailService()