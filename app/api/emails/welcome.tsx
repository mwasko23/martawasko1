import * as React from 'react'
import { Resend } from 'resend'
import WelcomeEmail from '@/emails/welcome'
import InnerCircleWelcomeEmail from '@/emails/inner-circle-welcome'
import BetaAccessWelcomeEmail from '@/emails/beta-access-welcome'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function sendWelcomeEmail(
  email: string,
  name: string,
  subscriberType: 'general' | 'inner-circle' | 'beta-tester'
) {
  try {
    // Prepare email based on subscriber type

    let emailComponent
    let subject

    switch (subscriberType) {
      case 'inner-circle':
        // Inner Circle email template
        emailComponent = <InnerCircleWelcomeEmail email={email} name={name} />
        subject =
          'Welcome to the Excel Hell Inner Circle - Exclusive Access Inside'
        break
      case 'beta-tester':
        // Beta Access email template
        emailComponent = <BetaAccessWelcomeEmail email={email} name={name} />
        subject = 'Beta Access Approved - Your Excel Escape Tools Are Coming'
        break
      default:
        // Default welcome email template
        emailComponent = <WelcomeEmail email={email} name={name} />
        subject = 'Welcome to Hitit.ai - Your Excel Automation Journey Begins!'
    }

    const data = await resend.emails.send({
      from: 'Hitit.ai <hello@hitit.ai>',
      to: [email],
      subject: subject,
      react: emailComponent,
    })

    // Email sent successfully
    return { success: true, data }
  } catch (error) {
    console.error('Error sending welcome email:', error)
    throw error
  }
}
