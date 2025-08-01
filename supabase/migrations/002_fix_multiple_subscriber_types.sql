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
