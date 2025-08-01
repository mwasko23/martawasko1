// import type { ReactElement } from 'react';  // Not currently used
import React from 'react'
import { Resend } from 'resend'
import { supabaseAdmin } from './supabase'
import { WelcomeEmail } from '@/emails/welcome'
import { render } from '@react-email/render'

// Initialize Resend with your API key
const resend = new Resend(process.env.RESEND_API_KEY)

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

  constructor() {
    // Configure your "from" email - must be verified in Resend
    this.from = process.env.EMAIL_FROM || 'Sipping Tea <hello@sippingtea.dev>'
  }

  /**
   * Send an email using Resend
   */
  async sendEmail(options: SendEmailOptions) {
    try {
      const { to, subject, html, react, from = this.from, replyTo } = options

      // If React component provided, render it to HTML
      const emailHtml = react ? render(react) : html

      if (!emailHtml) {
        throw new Error('Either html or react component must be provided')
      }

      const { data, error } = await resend.emails.send({
        from,
        to,
        subject,
        html: emailHtml,
        reply_to: replyTo,
      })

      if (error) {
        throw error
      }

      return { success: true, data }
    } catch (error) {
      console.error('Error sending email:', error)
      return { success: false, error }
    }
  }

  /**
   * Send welcome email to new subscriber
   */
  async sendWelcomeEmail(email: string, subscriberId: string) {
    console.log(
      'sendWelcomeEmail called for:',
      email,
      'subscriberId:',
      subscriberId
    )
    try {
      // Send the email
      const result = await this.sendEmail({
        to: email,
        subject: 'Welcome to Sipping Tea - Your Excel Escape Journey Begins!',
        react: <WelcomeEmail email={email} />,
      })
      console.log('Welcome email send result:', result)

      // Log the email send
      await this.logEmail({
        subscriber_id: subscriberId,
        email_type: 'welcome',
        subject: 'Welcome to Sipping Tea - Your Excel Escape Journey Begins!',
        status: result.success ? 'sent' : 'failed',
        sent_at: result.success ? new Date().toISOString() : null,
        error_message: result.error ? String(result.error) : null,
      })

      return result
    } catch (error) {
      console.error('Error sending welcome email:', error)
      return { success: false, error }
    }
  }

  /**
   * Subscribe a new email address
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
      // Check if email already exists
      const { data: existing } = await supabaseAdmin
        .from('email_subscribers')
        .select('id, unsubscribed')
        .eq('email', email)
        .single()

      if (existing) {
        // If they unsubscribed, resubscribe them
        if (existing.unsubscribed) {
          const { error } = await supabaseAdmin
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
            await this.sendWelcomeEmail(email, existing.id)
          }

          return {
            success: true,
            message: 'Successfully resubscribed!',
            id: existing.id,
          }
        }

        return { success: false, message: 'Email already subscribed' }
      }

      // Create new subscriber
      const { data: subscriber, error } = await supabaseAdmin
        .from('email_subscribers')
        .insert({
          email,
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

      // Send welcome email
      if (sendWelcome) {
        await this.sendWelcomeEmail(email, subscriber.id)
      }

      return {
        success: true,
        message: 'Successfully subscribed!',
        id: subscriber.id,
        confirmToken, // Include this in confirmation link
      }
    } catch (error) {
      console.error('Error subscribing:', error)
      return { success: false, error }
    }
  }

  /**
   * Unsubscribe an email
   */
  async unsubscribe(token: string) {
    try {
      // Verify token
      const { data: tokenData, error: tokenError } = await supabaseAdmin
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
      await supabaseAdmin
        .from('unsubscribe_tokens')
        .update({ used: true })
        .eq('token', token)

      // Unsubscribe the user
      const { error } = await supabaseAdmin
        .from('email_subscribers')
        .update({
          unsubscribed: true,
          unsubscribed_at: new Date().toISOString(),
          status: 'inactive',
        })
        .eq('id', tokenData.subscriber_id)

      if (error) throw error

      return { success: true, message: 'Successfully unsubscribed' }
    } catch (error) {
      console.error('Error unsubscribing:', error)
      return { success: false, error }
    }
  }

  /**
   * Confirm email address (double opt-in)
   */
  async confirmEmail(token: string) {
    try {
      // Verify token
      const { data: tokenData, error: tokenError } = await supabaseAdmin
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
      await supabaseAdmin
        .from('confirmation_tokens')
        .update({ used: true })
        .eq('token', token)

      // Confirm the email
      const { error } = await supabaseAdmin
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

    await supabaseAdmin.from('unsubscribe_tokens').insert({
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

    await supabaseAdmin.from('confirmation_tokens').insert({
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
      await supabaseAdmin.from('email_logs').insert(log)
    } catch (error) {
      console.error('Error logging email:', error)
    }
  }

  /**
   * Get subscriber statistics
   */
  async getSubscriberStats() {
    const { data, error } = await supabaseAdmin
      .from('subscriber_stats')
      .select('*')
      .single()

    if (error) {
      console.error('Error fetching stats:', error)
      return null
    }

    return data
  }
}

// Export a singleton instance
export const emailService = new EmailService()
