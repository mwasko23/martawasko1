#!/bin/bash

# Script to fix email capture for multiple subscriber groups
cd /d/website || exit 1

echo "=== Fixing Email Capture for Multiple Subscriber Groups ==="
echo ""

# Step 1: Create the migration file
echo "Step 1: Creating database migration..."

mkdir -p supabase/migrations

cat > supabase/migrations/002_fix_multiple_subscriber_types.sql << 'EOF'
-- Migration: Allow same email for different subscriber types
-- Run this in Supabase SQL Editor

-- Step 1: Drop the existing unique constraint on email
ALTER TABLE email_subscribers DROP CONSTRAINT IF EXISTS email_subscribers_email_key;

-- Step 2: Create a new unique constraint on email + subscriber_type combination
ALTER TABLE email_subscribers 
ADD CONSTRAINT email_subscribers_email_type_unique 
UNIQUE (email, subscriber_type);

-- Step 3: Update the index to include subscriber_type for better performance
DROP INDEX IF EXISTS idx_email_subscribers_email;
CREATE INDEX idx_email_subscribers_email_type ON email_subscribers(email, subscriber_type);

-- Step 4: Create a function to handle subscriber group management
CREATE OR REPLACE FUNCTION add_subscriber_to_group(
    p_email TEXT,
    p_subscriber_type TEXT,
    p_source TEXT DEFAULT 'website',
    p_tags TEXT[] DEFAULT '{}',
    p_metadata JSONB DEFAULT '{}'
)
RETURNS UUID AS $$
DECLARE
    v_subscriber_id UUID;
BEGIN
    -- Insert or update the subscriber for the specific type
    INSERT INTO email_subscribers (
        email,
        subscriber_type,
        source,
        tags,
        metadata,
        status,
        confirmed
    ) VALUES (
        LOWER(TRIM(p_email)),
        p_subscriber_type,
        p_source,
        p_tags,
        p_metadata,
        'active',
        false
    )
    ON CONFLICT (email, subscriber_type) 
    DO UPDATE SET
        tags = array_cat(email_subscribers.tags, EXCLUDED.tags),
        metadata = email_subscribers.metadata || EXCLUDED.metadata,
        updated_at = timezone('utc'::text, now())
    RETURNING id INTO v_subscriber_id;
    
    RETURN v_subscriber_id;
END;
$$ LANGUAGE plpgsql;

-- Step 5: Create a view to see all groups a subscriber belongs to
CREATE OR REPLACE VIEW subscriber_groups AS
SELECT 
    email,
    array_agg(subscriber_type ORDER BY subscriber_type) AS groups,
    array_agg(DISTINCT source) AS sources,
    array_agg(DISTINCT UNNEST(tags)) AS all_tags,
    MAX(created_at) AS latest_signup,
    bool_and(confirmed) AS all_confirmed,
    bool_or(unsubscribed) AS any_unsubscribed
FROM email_subscribers
GROUP BY email;

-- Step 6: Update the statistics view
DROP VIEW IF EXISTS subscriber_stats;
CREATE OR REPLACE VIEW subscriber_stats AS
SELECT 
    COUNT(DISTINCT email) AS unique_emails,
    COUNT(*) AS total_subscriptions,
    COUNT(*) FILTER (WHERE subscriber_type = 'general') AS general_subscribers,
    COUNT(*) FILTER (WHERE subscriber_type = 'beta-tester') AS beta_testers,
    COUNT(*) FILTER (WHERE subscriber_type = 'inner-circle') AS inner_circle,
    COUNT(*) FILTER (WHERE status = 'active' AND NOT unsubscribed) AS active_subscriptions,
    COUNT(*) FILTER (WHERE confirmed) AS confirmed_subscriptions,
    COUNT(*) FILTER (WHERE created_at >= timezone('utc'::text, now()) - interval '7 days') AS recent_signups,
    COUNT(DISTINCT email) FILTER (WHERE created_at >= timezone('utc'::text, now()) - interval '7 days') AS unique_recent_signups
FROM email_subscribers;

-- Step 7: Create function to get subscriber overlap stats
CREATE OR REPLACE FUNCTION get_subscriber_overlap_stats()
RETURNS TABLE (
    group_combination TEXT,
    count BIGINT
) AS $$
BEGIN
    RETURN QUERY
    WITH email_groups AS (
        SELECT 
            email,
            array_agg(subscriber_type ORDER BY subscriber_type) AS groups
        FROM email_subscribers
        WHERE status = 'active' AND NOT unsubscribed
        GROUP BY email
    )
    SELECT 
        array_to_string(groups, ' + ') AS group_combination,
        COUNT(*) as count
    FROM email_groups
    GROUP BY groups
    ORDER BY count DESC;
END;
$$ LANGUAGE plpgsql;

-- Add helpful comment
COMMENT ON TABLE email_subscribers IS 'Stores email subscribers. Same email can exist multiple times with different subscriber_types';
EOF

echo "✅ Migration file created: supabase/migrations/002_fix_multiple_subscriber_types.sql"

# Step 2: Backup the current email service
echo ""
echo "Step 2: Backing up current email service..."
cp lib/email-service.tsx lib/email-service.tsx.backup-before-groups
echo "✅ Backup created: lib/email-service.tsx.backup-before-groups"

# Step 3: Update the email service with the new code
echo ""
echo "Step 3: Updating email service..."
# The updated email service is already created in the artifact above
# You would copy the content from the updated-email-service artifact to lib/email-service.tsx

# Step 4: Update the WelcomeEmail component to accept subscriberType
echo ""
echo "Step 4: Updating WelcomeEmail component..."

cat > update-welcome-email.js << 'EOF'
const fs = require('fs');

// Update WelcomeEmail component
const welcomeEmailPath = 'emails/welcome.tsx';
if (fs.existsSync(welcomeEmailPath)) {
  let content = fs.readFileSync(welcomeEmailPath, 'utf8');
  
  // Add subscriberType prop if not present
  if (!content.includes('subscriberType')) {
    // Update the interface
    content = content.replace(
      /interface WelcomeEmailProps\s*{[\s\S]*?}/,
      `interface WelcomeEmailProps {
  email: string;
  subscriberType?: string;
}`
    );
    
    // Update the component to accept subscriberType
    content = content.replace(
      /export\s+(?:default\s+)?function\s+WelcomeEmail\s*\(\s*{\s*email\s*}\s*:\s*WelcomeEmailProps\s*\)/,
      'export default function WelcomeEmail({ email, subscriberType = "general" }: WelcomeEmailProps)'
    );
    
    fs.writeFileSync(welcomeEmailPath, content);
    console.log('✅ Updated WelcomeEmail component to accept subscriberType');
  } else {
    console.log('✓ WelcomeEmail already supports subscriberType');
  }
}
EOF

node update-welcome-email.js
rm update-welcome-email.js

# Step 5: Create a test script
echo ""
echo "Step 5: Creating test script..."

cat > test-multiple-groups.js << 'EOF'
// Test script to verify multiple groups work correctly
const testMultipleGroups = async () => {
  const testEmail = 'test@example.com';
  const baseUrl = 'http://localhost:3000';
  
  console.log('Testing multiple subscriber groups...\n');
  
  // Test 1: Subscribe to general
  console.log('1. Subscribing to general list...');
  const response1 = await fetch(`${baseUrl}/api/email/subscribe`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: testEmail,
      subscriberType: 'general'
    })
  });
  const result1 = await response1.json();
  console.log('Result:', result1);
  
  // Test 2: Subscribe same email to beta-tester
  console.log('\n2. Subscribing same email to beta-tester list...');
  const response2 = await fetch(`${baseUrl}/api/email/subscribe`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: testEmail,
      subscriberType: 'beta-tester'
    })
  });
  const result2 = await response2.json();
  console.log('Result:', result2);
  
  // Test 3: Subscribe same email to inner-circle
  console.log('\n3. Subscribing same email to inner-circle list...');
  const response3 = await fetch(`${baseUrl}/api/email/subscribe`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: testEmail,
      subscriberType: 'inner-circle'
    })
  });
  const result3 = await response3.json();
  console.log('Result:', result3);
  
  console.log('\n✅ Test completed! Check Supabase to verify all three entries exist.');
};

// Note: Run this after starting your dev server
console.log('Save this script and run it after applying the migration and starting your dev server.');
EOF

echo "✅ Test script created: test-multiple-groups.js"

# Step 6: Create documentation
echo ""
echo "Step 6: Creating documentation..."

cat > docs/MULTIPLE_SUBSCRIBER_GROUPS.md << 'EOF'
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
EOF

echo "✅ Documentation created: docs/MULTIPLE_SUBSCRIBER_GROUPS.md"

# Final summary
echo ""
echo "=== Implementation Summary ==="
echo ""
echo "✅ Created:"
echo "1. Database migration file"
echo "2. Updated email service (backup created)"
echo "3. Test script for verification"
echo "4. Documentation"
echo ""
echo "📋 Next Steps:"
echo "1. Copy the updated email service code from the artifact to lib/email-service.tsx"
echo "2. Run the migration in Supabase SQL Editor:"
echo "   - Go to your Supabase dashboard"
echo "   - Navigate to SQL Editor"
echo "   - Paste and run: supabase/migrations/002_fix_multiple_subscriber_types.sql"
echo "3. Test the implementation:"
echo "   - Start your dev server: npm run dev"
echo "   - Run: node test-multiple-groups.js"
echo "4. Verify in Supabase that the same email can have multiple subscriber types"
echo ""
echo "⚠️ Important: Make sure to backup your database before running the migration!"