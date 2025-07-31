// app/api/emails/welcome.ts
import { Resend } from 'resend';
import React from 'react';
import { WelcomeEmail } from '@/emails/welcome';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendWelcomeEmail(
  email: string,
  name: string,
  subscriberType: 'general' | 'beta-tester' | 'inner-circle'
) {
  console.log('sendWelcomeEmail called for:', email, name, subscriberType);
  console.log('RESEND_API_KEY exists:', !!process.env.RESEND_API_KEY);
  console.log('RESEND_API_KEY length:', process.env.RESEND_API_KEY?.length);
  console.log('EMAIL_FROM_WELCOME:', process.env.EMAIL_FROM_WELCOME);

  try {
    if (!process.env.RESEND_API_KEY) {
      throw new Error('RESEND_API_KEY is not set');
    }
    
    // Customize subject based on subscriber type
    let subject = 'Welcome to Hitit.ai - Your Excel Automation Journey Begins!';
    
    if (subscriberType === 'beta-tester') {
      subject = '🚀 Welcome Beta Tester - Early Access to Hitit.ai Tools!';
    } else if (subscriberType === 'inner-circle') {
      subject = '🎯 Welcome to the Inner Circle - Exclusive Hitit.ai Access';
    }
    
    // Resend can accept React components directly
    const response = await resend.emails.send({
      from: process.env.EMAIL_FROM_WELCOME || 'HitIt.ai <hello@hitit.ai>',
      to: email,
      subject: subject,
      react: <WelcomeEmail email={email} name={name} />,
      headers: {
        'X-Entity-Ref-ID': crypto.randomUUID(),
      },
      tags: [
        {
          name: 'category',
          value: 'welcome',
        },
        {
          name: 'subscriber_type',
          value: subscriberType,
        },
      ],
    });

    console.log(`Welcome email sent successfully to ${email} (${subscriberType})`);
    console.log('Resend response:', response);
    
    return response;
  } catch (error) {
    console.error('Failed to send welcome email:', error);
    console.error('Error details:', JSON.stringify(error, null, 2));
    throw error;
  }
}