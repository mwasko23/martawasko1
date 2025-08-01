import { NextRequest, NextResponse } from 'next/server'
import { emailService } from '@/lib/email-service'

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json()

    console.log('Test email endpoint hit')
    console.log('Sending to:', email)
    console.log('Environment check:', {
      hasResendKey: !!process.env.RESEND_API_KEY,
      emailFrom: process.env.EMAIL_FROM,
    })

    // Test sending a simple email directly
    const result = await emailService.sendEmail({
      to: email,
      subject: 'Test Email from Hitit.ai',
      html: '<p>This is a test email. If you receive this, email sending is working!</p>',
    })

    console.log('Email send result:', result)

    return NextResponse.json({
      success: result.success,
      result,
      env: {
        hasResendKey: !!process.env.RESEND_API_KEY,
        emailFrom: process.env.EMAIL_FROM,
      },
    })
  } catch (error) {
    console.error('Test email error:', error)
    return NextResponse.json(
      {
        error: 'Failed to send test email',
        message: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    )
  }
}
