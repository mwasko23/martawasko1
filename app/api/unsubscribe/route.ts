import { createClient } from '@supabase/supabase-js'
import { NextResponse } from 'next/server'

// Initialize Supabase client
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseServiceKey = process.env.SUPABASE_SERVICE_KEY!

const supabase = createClient(supabaseUrl, supabaseServiceKey)

// Email validation regex
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { email } = body

    // Validate email
    if (!email || !emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Please provide a valid email address' },
        { status: 400 }
      )
    }

    // Process unsubscribe request

    // Update the subscriber to mark as unsubscribed
    const { data, error } = await supabase
      .from('email_subscribers')
      .update({
        unsubscribed: true,
        unsubscribed_at: new Date().toISOString(),
        status: 'unsubscribed',
      })
      .eq('email', email.toLowerCase())
      .select()

    if (error) {
      console.error('Supabase error:', error)
      return NextResponse.json(
        { error: 'Failed to unsubscribe. Please try again.' },
        { status: 500 }
      )
    }

    if (!data || data.length === 0) {
      // Email not found in database - still return success to avoid revealing subscriber list
      // Email not found in database - still return success to avoid revealing subscriber list
      return NextResponse.json({
        success: true,
        message:
          'If this email was subscribed, it has been removed from our list.',
      })
    }

    // Successfully unsubscribed

    // You might want to send a confirmation email here
    // await sendUnsubscribeConfirmation(email)

    return NextResponse.json({
      success: true,
      message: 'You have been successfully unsubscribed.',
    })
  } catch (error) {
    console.error('Unsubscribe error:', error)
    return NextResponse.json(
      { error: 'An unexpected error occurred. Please try again.' },
      { status: 500 }
    )
  }
}

// Optional: GET endpoint to check if an email is subscribed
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
      .select('email, unsubscribed')
      .eq('email', email.toLowerCase())
      .single()

    if (error || !data) {
      return NextResponse.json({
        subscribed: false,
        message: 'Email not found',
      })
    }

    return NextResponse.json({
      subscribed: !data.unsubscribed,
      email: data.email,
    })
  } catch (error) {
    console.error('Status check error:', error)
    return NextResponse.json(
      { error: 'An unexpected error occurred' },
      { status: 500 }
    )
  }
}
