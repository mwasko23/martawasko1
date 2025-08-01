# Email Subscriber System Documentation

## How the Multi-Subscription System Works

### 1. Database Schema

Each subscriber has:

- **subscriber_type**: Their highest tier (general → beta-tester → inner-circle)
- **tags**: Array of all their interests/segments
- **metadata**: JSON data including signup history

### 2. Subscription Scenarios

#### Scenario A: New User Signs Up

```sql
-- User signs up for newsletter
SELECT * FROM upsert_subscriber(
  'user@example.com',
  'homepage',
  'general',
  ARRAY['newsletter', 'general'],
  '{"name": "John"}'::jsonb
);
-- Result: New subscriber created, welcome email sent
```

#### Scenario B: Existing User Joins Inner Circle

```sql
-- Same user applies for Inner Circle
SELECT * FROM upsert_subscriber(
  'user@example.com',
  'tools-inner-circle',
  'inner-circle',
  ARRAY['inner-circle', 'advanced', 'ideadeck'],
  '{"interest": "automation"}'::jsonb
);
-- Result: Type upgraded, new tags added, Inner Circle welcome email sent
```

#### Scenario C: Check User Status

```sql
-- Check what lists a user is on
SELECT * FROM get_subscriber_status('user@example.com');
-- Returns: All their tags, types, and subscription status
```

### 3. Tag Management

Tags accumulate - they're never removed, only added:

- First signup: `['newsletter', 'general']`
- Join Inner Circle: `['newsletter', 'general', 'inner-circle', 'advanced', 'ideadeck']`
- Apply for Beta: `['newsletter', 'general', 'inner-circle', 'advanced', 'ideadeck', 'beta-tester', 'early-access']`

### 4. Email Logic

The system tracks:

- **already_existed**: Was this email already in the database?
- **type_updated**: Did they move to a higher tier?

Email sending rules:

- New subscriber → Always send welcome email
- Existing subscriber + same tier → No email (just update tags)
- Existing subscriber + higher tier → Send new tier welcome email

### 5. API Response Messages

Based on the scenario, users see appropriate messages:

- New subscriber: "Successfully subscribed!"
- Existing + Inner Circle: "Added to Inner Circle waitlist! You're already on our main list."
- Existing + Beta: "Beta access application received! You're already on our main list."

### 6. Running Migrations

1. Go to your Supabase dashboard
2. Navigate to SQL Editor
3. Run migrations in order:
   - First: `prepare_email_subscribers_table.sql`
   - Second: `update_upsert_subscriber_function.sql`

### 7. Testing the System

```sql
-- Test 1: Create a new subscriber
SELECT * FROM upsert_subscriber('test@example.com', 'homepage', 'general', ARRAY['newsletter'], '{}'::jsonb);

-- Test 2: Same email joins Inner Circle
SELECT * FROM upsert_subscriber('test@example.com', 'tools-inner-circle', 'inner-circle', ARRAY['inner-circle'], '{}'::jsonb);

-- Test 3: Check their full status
SELECT * FROM get_subscriber_status('test@example.com');

-- Test 4: Get all Inner Circle members
SELECT * FROM get_subscribers_by_type('inner-circle');
```

### 8. Benefits of This System

1. **No Duplicate Emails**: Users can join multiple lists without errors
2. **Tag Accumulation**: Track all user interests over time
3. **Upgrade Path**: Users can move from general → beta → inner circle
4. **History Tracking**: See when/where users signed up via metadata
5. **Reactivation**: Unsubscribed users can resubscribe easily
6. **Flexible Segmentation**: Target emails based on tags or type

This follows industry best practices used by major email platforms!
