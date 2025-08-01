# Multiple Subscriber Groups Documentation

## Overview
The email system now supports subscribing the same email address to multiple subscriber types:
- `general` - General newsletter subscribers
- `beta-tester` - Beta testing participants
- `inner-circle` - Exclusive inner circle members

## Database Changes
1. Removed unique constraint on email column
2. Added composite unique constraint on (email, subscriber_type)
3. Updated indexes for better performance
4. Created views for statistics and group management

## API Usage

### Subscribe to a specific group
```javascript
const response = await fetch('/api/email/subscribe', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'user@example.com',
    subscriberType: 'beta-tester', // or 'general', 'inner-circle'
    source: 'landing-page',
    tags: ['early-adopter']
  })
});
```

### Component Usage
```tsx
<EmailSubscribeForm 
  source="homepage"
  subscriberType="inner-circle"
  tags={['vip']}
/>
```

## Migration Steps
1. Run the migration SQL in Supabase SQL Editor
2. Update the email-service.tsx file
3. Test with the same email for different groups

## Benefits
- Users can join multiple lists with the same email
- Separate welcome emails for each group
- Better segmentation for targeted campaigns
- Maintains subscription status per group

## Statistics
The new `subscriber_stats` view shows:
- `unique_emails` - Count of unique email addresses
- `total_subscriptions` - Total subscription records
- Individual counts per subscriber type
