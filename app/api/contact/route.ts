import { NextResponse } from 'next/server'
import { Resend } from 'resend'
import { z } from 'zod'
import { getSupabaseAdmin } from '@/lib/supabase'

// Validation schema
const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  subject: z.string().min(1, 'Please select a subject'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
})

export async function POST(req: Request) {
  try {
    // Get IP address for tracking
    const ip = req.headers.get('x-forwarded-for') || 'unknown'
    const userAgent = req.headers.get('user-agent') || 'unknown'

    const body = await req.json()

    // Validate input
    const { name, email, subject, message } = contactSchema.parse(body)

    // Initialize Resend inside the function
    const resend = new Resend(process.env.RESEND_API_KEY)
    
    // Save to Supabase
    const supabaseAdmin = getSupabaseAdmin()
    const { data: savedMessage, error: dbError } = await supabaseAdmin
      .from('contact_messages')
      .insert({
        name,
        email,
        subject,
        message,
        ip_address: ip,
        user_agent: userAgent,
      })
      .select()
      .single()

    if (dbError) {
      console.error('Database error:', dbError)
      // Continue to send email even if database fails
    }

    // Format subject line based on topic
    const subjectLines = {
      podcast: '🎙️ Podcast Inquiry',
      tools: '🛠️ Tools Question',
      beta: '🚀 Beta Testing Interest',
      partnership: '🤝 Partnership Opportunity',
      other: '📬 General Inquiry',
    }

    const emailSubject =
      subjectLines[subject as keyof typeof subjectLines] ||
      '📬 Contact Form Message'

    // Send email to you
    await resend.emails.send({
      from:
        process.env.EMAIL_FROM_CONTACT ||
        'HitIt.ai Contact Form <contact@hitit.ai>',
      to: process.env.EMAIL_TO_ADMIN || 'marta@hitit.ai',
      subject: `${emailSubject} - from ${name}`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <style>
              body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; background: #f6f9fc; }
              .container { max-width: 600px; margin: 0 auto; padding: 20px; }
              .wrapper { background: white; border-radius: 12px; overflow: hidden; box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2); }
              .header { background: linear-gradient(135deg, #fb923c 0%, #f97316 25%, #ec4899 75%, #a855f7 100%); color: white; padding: 30px; text-align: center; }
              .content { padding: 30px; }
              .field { margin-bottom: 15px; }
              .label { font-weight: bold; color: #666; }
              .message { background: #f6f9fc; padding: 15px; border-radius: 8px; margin-top: 10px; }
              .footer { margin-top: 20px; font-size: 12px; color: #999; }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="wrapper">
                <div class="header">
                  <h2 style="margin: 0; font-size: 28px;">New Contact Form Submission</h2>
                </div>
                <div class="content">
                <div class="field">
                  <span class="label">From:</span> ${name}
                </div>
                <div class="field">
                  <span class="label">Email:</span> <a href="mailto:${email}">${email}</a>
                </div>
                <div class="field">
                  <span class="label">Subject:</span> ${subject}
                </div>
                <div class="field">
                  <span class="label">Message:</span>
                  <div class="message">${message.replace(/\n/g, '<br>')}</div>
                </div>
                <div class="footer">
                  ${savedMessage ? `<p>Message ID: #${savedMessage.id}</p>` : ''}
                  <p>Sent from HitIt.ai contact form on ${new Date().toLocaleString()}</p>
                </div>
              </div>
              </div>
            </div>
          </body>
        </html>
      `,
      replyTo: email, // This allows you to reply directly to the sender
    })

    // Send confirmation email to the user
    await resend.emails.send({
      from:
        process.env.EMAIL_FROM_WELCOME ||
        'Marta from HitIt.ai <hello@hitit.ai>',
      to: email,
      subject: 'Thanks for reaching out! 🚀',
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <style>
              body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; line-height: 1.6; color: #333; background: #f6f9fc; }
              .container { max-width: 600px; margin: 0 auto; padding: 20px; }
              .wrapper { background: white; border-radius: 12px; overflow: hidden; box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2); }
              .header { background: linear-gradient(135deg, #fb923c 0%, #f97316 25%, #ec4899 75%, #a855f7 100%); color: white; padding: 32px; text-align: center; }
              .content { padding: 32px; }
              .button { display: inline-block; background: linear-gradient(135deg, #fb923c 0%, #f97316 50%, #ea580c 100%); color: white; padding: 14px 32px; text-decoration: none; border-radius: 8px; margin: 20px 0; font-weight: 600; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1); }
              .footer { background: #f6f9fc; padding: 20px; text-align: center; font-size: 12px; color: #8898aa; }
              a { color: #ec4899; }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="wrapper">
                <div class="header">
                  <h1 style="margin: 0; font-size: 32px; font-weight: 700;">Thanks for getting in touch!</h1>
                  <p style="margin: 8px 0 0 0; opacity: 0.95; font-size: 14px; letter-spacing: 2px; text-transform: uppercase;">ESCAPE EXCEL HELL</p>
                </div>
                <div class="content">
                <p>Hi ${name.split(' ')[0]},</p>
                <p>I've received your message about <strong>"${subject}"</strong> and I'll get back to you as soon as possible.</p>
                <p>I personally read every message and typically respond within 24-48 hours.</p>
                <p>In the meantime, you might enjoy:</p>
                <ul>
                  <li>📧 <a href="https://hitit.ai">Our Newsletter</a> - Practical automation tips and insights (coming soon!)</li>
                  <li>🛠️ <a href="https://hitit.ai/tools">Free Tools</a> - Resources to simplify your work (launching soon!)</li>
                  <li>📚 <a href="https://hitit.ai/resources">Resources</a> - Helpful guides and tutorials</li>
                </ul>
                <p>Looking forward to connecting with you!</p>
                <p>Best,<br>Marta</p>
                </div>
                <div class="footer">
                  <p>This is an automated confirmation that your message was received.</p>
                  <p>HitIt.ai - Escape Excel Hell, Reclaim Your Creativity</p>
                </div>
              </div>
            </div>
          </body>
        </html>
      `,
    })

    return NextResponse.json(
      {
        message: 'Message sent successfully!',
        id: savedMessage?.id,
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Contact form error:', error)

    if (error instanceof z.ZodError) {
      const firstError = error.errors[0];
      return NextResponse.json(
        { error: firstError?.message || 'Validation failed' },
        { status: 400 }
      )
    }

    // Check if it's a Resend error
    if (error instanceof Error && error.message.includes('Resend')) {
      return NextResponse.json(
        {
          error:
            'Email service temporarily unavailable. Please try again later.',
        },
        { status: 503 }
      )
    }

    return NextResponse.json(
      {
        error:
          'Failed to send message. Please try again or email directly to hello@hitit.ai',
      },
      { status: 500 }
    )
  }
}
