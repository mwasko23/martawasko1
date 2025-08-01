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
    console.log('Sending welcome email to:', email, 'Type:', subscriberType)
    console.log(
      'Type check - is inner-circle?',
      subscriberType === 'inner-circle'
    )
    console.log(
      'Type check - is beta-tester?',
      subscriberType === 'beta-tester'
    )

    let emailComponent
    let subject

    switch (subscriberType) {
      case 'inner-circle':
        console.log('Using Inner Circle email template')
        emailComponent = <InnerCircleWelcomeEmail email={email} name={name} />
        subject =
          'Welcome to the Excel Hell Inner Circle - Exclusive Access Inside'
        break
      case 'beta-tester':
        console.log('Using Beta Access email template')
        emailComponent = <BetaAccessWelcomeEmail email={email} name={name} />
        subject = 'Beta Access Approved - Your Excel Escape Tools Are Coming'
        break
      default:
        console.log('Using default welcome email template')
        emailComponent = <WelcomeEmail email={email} name={name} />
        subject = 'Welcome to Hitit.ai - Your Excel Automation Journey Begins!'
    }

    const data = await resend.emails.send({
      from: 'Hitit.ai <hello@hitit.ai>',
      to: [email],
      subject: subject,
      react: emailComponent,
    })

    console.log('Email sent successfully:', data)
    return { success: true, data }
  } catch (error) {
    console.error('Error sending welcome email:', error)
    throw error
  }
}
