// app/api/subscribe/route.ts
import { createClient } from '@supabase/supabase-js'
import { NextResponse } from 'next/server'
import { sendWelcomeEmail } from '../emails/welcome'

// Initialize Supabase client
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseServiceKey = process.env.SUPABASE_SERVICE_KEY!

const supabase = createClient(supabaseUrl, supabaseServiceKey)

// Email validation regex
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Type definitions
type SubscriberType = 'general' | 'inner-circle' | 'beta-tester'

interface SubscriptionRequest {
  email: string
  name?: string
  source: string
  type?: string
}

interface SubscriberData {
  email: string
  source: string
  subscriber_type: SubscriberType
  tags: string[]
  metadata: Record<string, unknown>
}

export async function POST(request: Request) {
  console.log('=== SUBSCRIBE ENDPOINT CALLED ===')
  try {
    console.log('Subscribe endpoint called')
    console.log('ENV check:', {
      url: process.env.NEXT_PUBLIC_SUPABASE_URL?.substring(0, 30) + '...',
      serviceKeyExists: !!process.env.SUPABASE_SERVICE_KEY,
      serviceKeyLength: process.env.SUPABASE_SERVICE_KEY?.length,
    })

    // Parse request body
    const body: SubscriptionRequest = await request.json()
    const { email, name, source, type } = body
    console.log('Request body:', { email, name, source, type })

    // Validate email
    if (!email || !emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Please provide a valid email address' },
        { status: 400 }
      )
    }

    // Validate source
    if (!source) {
      return NextResponse.json({ error: 'Source is required' }, { status: 400 })
    }

    // Determine subscriber type and tags based on source
    let subscriberType: SubscriberType = 'general'
    let tags: string[] = ['newsletter']
    const metadata: Record<string, unknown> = {
      signup_source: source,
      signup_date: new Date().toISOString(),
      name: name || null,
    }

    // Set subscriber type and tags based on source
    switch (source) {
      case 'tools-inner-circle':
        subscriberType = 'inner-circle'
        tags = ['inner-circle', 'advanced', 'ideadeck', 'newsletter']
        metadata.qualification = 'excel-escape-completed'
        break

      case 'tools-beta-access':
        subscriberType = 'beta-tester'
        tags = ['beta-tester', 'early-access', 'tools', 'newsletter']
        metadata.interest = 'beta-testing'
        break

      case 'homepage':
        tags = ['newsletter', 'general', 'landing-page']
        break

      case 'podcast':
        tags = ['newsletter', 'podcast', 'sipping-tea']
        break

      case 'tools':
        tags = ['newsletter', 'tools', 'automation']
        break

      case 'about':
        tags = ['newsletter', 'about', 'story']
        break

      case 'contact':
        tags = ['newsletter', 'contact', 'inquiry']
        break

      default:
        tags = ['newsletter', source]
    }

    // Add user agent and IP for analytics (if needed)
    const headers = request.headers
    metadata.user_agent = headers.get('user-agent') || 'unknown'

    console.log('Calling upsert_subscriber with:', {
      p_email: email.toLowerCase(),
      p_source: source,
      p_type: subscriberType,
      p_tags: tags,
      p_metadata: metadata,
    })

    // Call the upsert function
    const { data, error } = await supabase.rpc('upsert_subscriber', {
      p_email: email.toLowerCase(),
      p_source: source,
      p_type: subscriberType,
      p_tags: tags,
      p_metadata: metadata,
    })

    console.log('Supabase response:', { data, error })

    if (error) {
      console.error('Supabase error:', error)
      console.error('Error code:', error.code)
      console.error('Error details:', error.details)
      console.error('Error hint:', error.hint)
      console.error('Error message:', error.message)

      // Check for specific error types
      if (error.message?.includes('permission') || error.code === '42501') {
        return NextResponse.json(
          { error: 'Database permission error. Please contact support.' },
          { status: 500 }
        )
      }

      return NextResponse.json(
        { error: 'Failed to subscribe. Please try again.' },
        { status: 500 }
      )
    }

    if (!data || !data[0]) {
      return NextResponse.json(
        { error: 'Failed to subscribe. Please try again.' },
        { status: 500 }
      )
    }

    // Check if this was an update to existing subscriber
    const isExistingSubscriber = data[0].already_existed
    const isNewType = data[0].type_updated

    // Customize response based on subscription status
    let responseMessage = 'Successfully subscribed!'
    if (isExistingSubscriber && subscriberType === 'inner-circle') {
      responseMessage =
        "Added to Inner Circle waitlist! You're already on our main list."
    } else if (isExistingSubscriber && subscriberType === 'beta-tester') {
      responseMessage =
        "Beta access application received! You're already on our main list."
    } else if (isExistingSubscriber) {
      responseMessage =
        "You're already subscribed! We've updated your preferences."
    }

    // Send welcome email based on subscriber type
    // Only send email if it's a new subscription or type upgrade
    try {
      console.log('About to send welcome email...')
      console.log(
        'Subscriber type being passed to email function:',
        subscriberType
      )
      console.log('Source that determined type:', source)
      console.log('Is existing subscriber:', isExistingSubscriber)

      // Only send welcome email for new subscriptions or when upgrading to special types
      if (
        !isExistingSubscriber ||
        (isNewType &&
          (subscriberType === 'inner-circle' ||
            subscriberType === 'beta-tester'))
      ) {
        const emailResult = await sendWelcomeEmail(
          email,
          name || '',
          subscriberType
        )
        console.log('Welcome email result:', emailResult)
        console.log('Welcome email sent successfully')
      } else {
        console.log(
          'Skipping welcome email - existing subscriber without type change'
        )
      }
    } catch (emailError) {
      // Log error but don't fail the subscription
      console.error('Failed to send welcome email:', emailError)
      console.error('Email error details:', JSON.stringify(emailError, null, 2))
      console.error('Full error:', emailError)
      // You might want to track this error in your database or monitoring service
    }

    // Log successful subscription for analytics
    console.log(`New ${subscriberType} subscriber:`, {
      email: email.toLowerCase(),
      source,
      subscriberId: data[0].subscriber_id,
    })

    return NextResponse.json({
      success: true,
      message: responseMessage,
      type: subscriberType,
      isExisting: isExistingSubscriber,
    })
  } catch (error) {
    console.error('Subscription error:', error)
    return NextResponse.json(
      { error: 'An unexpected error occurred. Please try again.' },
      { status: 500 }
    )
  }
}

// Optional: GET endpoint to check subscription status
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const email = searchParams.get('email')

    if (!email || !emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Please provide a valid email address' },
        { status: 400 }
      )
    }

    const { data, error } = await supabase
      .from('email_subscribers')
      .select('subscriber_type, status, confirmed, created_at')
      .eq('email', email.toLowerCase())
      .eq('unsubscribed', false)

    if (error) {
      console.error('Query error:', error)
      return NextResponse.json(
        { error: 'Failed to check subscription status' },
        { status: 500 }
      )
    }

    if (!data || data.length === 0) {
      return NextResponse.json({
        subscribed: false,
        types: [],
      })
    }

    return NextResponse.json({
      subscribed: true,
      types: data.map((sub) => ({
        type: sub.subscriber_type,
        status: sub.status,
        confirmed: sub.confirmed,
        since: sub.created_at,
      })),
    })
  } catch (error) {
    console.error('Status check error:', error)
    return NextResponse.json(
      { error: 'An unexpected error occurred' },
      { status: 500 }
    )
  }
}
