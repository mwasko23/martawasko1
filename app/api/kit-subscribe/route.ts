import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json()

    if (!email) {
      return NextResponse.json({ error: 'Email is required' }, { status: 400 })
    }

    const KIT_FORM_ID = process.env.KIT_FORM_ID
    const KIT_API_KEY = process.env.KIT_API_KEY

    if (!KIT_FORM_ID || !KIT_API_KEY) {
      console.error('Missing Kit credentials')
      return NextResponse.json({ error: 'Server configuration error' }, { status: 500 })
    }

    console.log('Attempting to subscribe:', email, 'to form:', KIT_FORM_ID)

    // Try V3 API first (works with kit_ API keys)
    const response = await fetch(
      `https://api.convertkit.com/v3/forms/${KIT_FORM_ID}/subscribe`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          api_key: KIT_API_KEY,
          email: email,
        }),
      }
    )

    const responseText = await response.text()
    console.log('Kit V3 API response status:', response.status)
    console.log('Kit V3 API response:', responseText)

    if (!response.ok) {
      return NextResponse.json({ error: 'Subscription failed', details: responseText }, { status: response.status })
    }

    return NextResponse.json({ success: true, data: JSON.parse(responseText) })
  } catch (error) {
    console.error('Subscribe error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
