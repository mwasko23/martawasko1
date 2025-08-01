import { NextResponse } from 'next/server'
import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function GET() {
  try {
    // Test email endpoint

    const { data, error } = await resend.emails.send({
      from: 'HitIt.ai <hello@hitit.ai>',
      to: 'marta@hitit.ai',
      subject: 'Test Email from HitIt.ai',
      html: '<p>This is a test email to verify Resend is working correctly.</p>',
    })

    if (error) {
      console.error('Resend error:', error)
      return NextResponse.json({ error }, { status: 400 })
    }

    // Email sent successfully
    return NextResponse.json({ success: true, data })
  } catch (error) {
    console.error('Error:', error)
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    )
  }
}
