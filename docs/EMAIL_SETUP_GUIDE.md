# Email Collection System Setup Guide

## Overview

This guide will help you set up a complete email collection and management system using Supabase and Resend for your website.

## Prerequisites

1. A Supabase account and project
2. A Resend account for sending emails
3. Node.js and npm installed

## Step 1: Environment Variables

Add these variables to your `.env.local` file:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_KEY=your_supabase_service_role_key

# Resend
RESEND_API_KEY=your_resend_api_key
EMAIL_FROM=Your Name <hello@yourdomain.com>
```

## Step 2: Install Dependencies

Run the following command to install required packages:

```bash
npm install @supabase/supabase-js resend @react-email/components zod
```

## Step 3: Set Up Supabase Database

1. Go to your Supabase dashboard
2. Navigate to the SQL Editor
3. Copy and paste the entire contents of `supabase/migrations/001_email_system_setup.sql`
4. Click "Run" to create all the tables and policies

## Step 4: Configure Resend

1. Sign up for a [Resend account](https://resend.com)
2. Verify your domain (or use their test domain)
3. Get your API key from the dashboard
4. Add the API key to your `.env.local` file

## Step 5: Add the Subscribe Form to Your Website

Add the email subscription form to any page:

```tsx
import { EmailSubscribeForm } from '@/components/EmailSubscribeForm'

export default function HomePage() {
  return (
    <div>
      {/* Your other content */}

      <section className="py-12">
        <h2>Join Our Newsletter</h2>
        <EmailSubscribeForm
          source="homepage"
          subscriberType="general"
          tags={['newsletter']}
        />
      </section>
    </div>
  )
}
```

## Step 6: Testing the System

1. Start your development server:

   ```bash
   npm run dev
   ```

2. Navigate to your website and test the subscription form

3. Check your Supabase dashboard to see if the subscriber was added to the `email_subscribers` table

4. Check your email for the welcome message

## Step 7: Customizing Email Templates

To modify the welcome email:

1. Edit `emails/welcome.tsx`
2. Update the design and content as needed
3. Test by subscribing with a test email

## Step 8: Managing Subscribers

You can manage subscribers directly in Supabase:

- View all subscribers in the `email_subscribers` table
- Check email logs in the `email_logs` table
- View statistics using the `subscriber_stats` view

## Step 9: Adding Unsubscribe Links

The system automatically generates unsubscribe tokens. To add unsubscribe links to your emails:

```tsx
// In your email template
const unsubscribeUrl = `https://yourdomain.com/api/email/unsubscribe?token=${unsubscribeToken}`

// Add to email
;<Link href={unsubscribeUrl}>Unsubscribe</Link>
```

## Step 10: Implementing Double Opt-in (Optional)

For double opt-in:

1. The system generates confirmation tokens automatically
2. Send a confirmation email with the token
3. Users click the link to confirm their subscription

## API Endpoints

Your system includes these API endpoints:

- `POST /api/email/subscribe` - Subscribe a new email
- `GET /api/email/unsubscribe?token=xxx` - Unsubscribe using token
- `GET /api/email/confirm?token=xxx` - Confirm email (double opt-in)

## Common Issues & Solutions

### Issue: Emails not sending

- Check your Resend API key is correct
- Verify your sender domain in Resend
- Check the email logs table for error messages

### Issue: Subscribers not being saved

- Check Supabase connection credentials
- Verify RLS policies are enabled
- Check browser console for errors

### Issue: Welcome email not received

- Check spam folder
- Verify email address is correct
- Check Resend dashboard for delivery status

## Next Steps

1. **Set up email campaigns**: Create a campaign management interface
2. **Add analytics**: Track open rates and click rates
3. **Segment subscribers**: Use tags and subscriber types for targeted emails
4. **Create more email templates**: Newsletter, promotional emails, etc.
5. **Build an admin dashboard**: Manage subscribers and view analytics

## Security Considerations

1. Always use service role key only on server-side
2. Keep API keys secure and never commit them to git
3. Implement rate limiting on subscription endpoint
4. Consider adding CAPTCHA for form protection
5. Regularly clean up expired tokens

## Support

For issues:

- Supabase: Check their [documentation](https://supabase.com/docs)
- Resend: Visit their [docs](https://resend.com/docs)
- Next.js: See the [API routes documentation](https://nextjs.org/docs/app/building-your-application/routing/route-handlers)
