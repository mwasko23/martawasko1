import { NextResponse } from 'next/server'
import { Resend } from 'resend'

export async function GET() {
  // Check environment variables first
  const envCheck = {
    RESEND_API_KEY: process.env.RESEND_API_KEY ? 'SET' : 'NOT SET',
    EMAIL_FROM: process.env.EMAIL_FROM || 'NOT SET',
    NODE_ENV: process.env.NODE_ENV,
  };
  
  console.log('Test email endpoint - Environment check:', envCheck);
  
  if (!process.env.RESEND_API_KEY) {
    return NextResponse.json({
      error: 'RESEND_API_KEY not found in environment',
      envCheck
    }, { status: 500 });
  }

  const resend = new Resend(process.env.RESEND_API_KEY)
  
  try {
    // Test email endpoint
    const from = process.env.EMAIL_FROM || 'Marta <marta@hitit.ai>';
    console.log('Sending test email from:', from);

    const { data, error } = await resend.emails.send({
      from: from,
      to: 'marta@hitit.ai',
      subject: 'Test Email from HitIt.ai - Welcome System Check',
      html: '<p>This is a test email to verify Resend is working correctly for welcome emails.</p>',
    })

    if (error) {
      console.error('Resend error:', error)
      return NextResponse.json({ error, envCheck }, { status: 400 })
    }

    // Email sent successfully
    console.log('Email sent successfully:', data);
    return NextResponse.json({ success: true, data, envCheck })
  } catch (error) {
    console.error('Error:', error)
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : 'Unknown error',
        envCheck
      },
      { status: 500 }
    )
  }
}
