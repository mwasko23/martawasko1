-- Drop existing function if it exists
DROP FUNCTION IF EXISTS upsert_subscriber;

-- Create the updated upsert_subscriber function
CREATE OR REPLACE FUNCTION upsert_subscriber(
  p_email TEXT,
  p_source TEXT,
  p_type TEXT DEFAULT 'general',
  p_tags TEXT[] DEFAULT ARRAY['newsletter'],
  p_metadata JSONB DEFAULT '{}'::jsonb
)
RETURNS TABLE (
  subscriber_id UUID,
  success BOOLEAN,
  message TEXT,
  already_existed BOOLEAN,
  type_updated BOOLEAN,
  previous_type TEXT,
  all_tags TEXT[]
) 
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  v_subscriber_id UUID;
  v_already_existed BOOLEAN := FALSE;
  v_type_updated BOOLEAN := FALSE;
  v_previous_type TEXT;
  v_current_tags TEXT[];
  v_merged_tags TEXT[];
  v_merged_metadata JSONB;
BEGIN
  -- Normalize email to lowercase
  p_email := LOWER(TRIM(p_email));
  
  -- Validate email format
  IF p_email !~ '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$' THEN
    RETURN QUERY SELECT 
      NULL::UUID,
      FALSE,
      'Invalid email format',
      FALSE,
      FALSE,
      NULL::TEXT,
      NULL::TEXT[];
    RETURN;
  END IF;

  -- Check if subscriber exists
  SELECT 
    id, 
    subscriber_type, 
    tags,
    metadata
  INTO 
    v_subscriber_id, 
    v_previous_type, 
    v_current_tags,
    v_merged_metadata
  FROM email_subscribers
  WHERE email = p_email;

  IF v_subscriber_id IS NOT NULL THEN
    v_already_existed := TRUE;
    
    -- Check if we're updating to a higher tier
    -- Tier hierarchy: general < beta-tester < inner-circle
    IF (p_type = 'inner-circle' AND v_previous_type != 'inner-circle') OR
       (p_type = 'beta-tester' AND v_previous_type = 'general') THEN
      v_type_updated := TRUE;
    END IF;
    
    -- Merge tags (remove duplicates)
    v_merged_tags := ARRAY(
      SELECT DISTINCT unnest(
        COALESCE(v_current_tags, ARRAY[]::TEXT[]) || 
        COALESCE(p_tags, ARRAY[]::TEXT[])
      )
    );
    
    -- Merge metadata (new values override old ones)
    v_merged_metadata := COALESCE(v_merged_metadata, '{}'::jsonb) || p_metadata;
    
    -- Update existing subscriber
    UPDATE email_subscribers
    SET 
      -- Only update type if it's a higher tier
      subscriber_type = CASE 
        WHEN p_type = 'inner-circle' THEN 'inner-circle'
        WHEN p_type = 'beta-tester' AND v_previous_type = 'general' THEN 'beta-tester'
        ELSE subscriber_type
      END,
      tags = v_merged_tags,
      metadata = v_merged_metadata,
      updated_at = NOW(),
      -- Update source history
      metadata = jsonb_set(
        v_merged_metadata,
        '{source_history}',
        COALESCE(v_merged_metadata->'source_history', '[]'::jsonb) || 
        jsonb_build_array(jsonb_build_object(
          'source', p_source,
          'timestamp', NOW(),
          'type', p_type
        ))
      ),
      -- Reactivate if they were unsubscribed
      unsubscribed = FALSE,
      unsubscribed_at = CASE 
        WHEN unsubscribed = TRUE THEN NULL 
        ELSE unsubscribed_at 
      END,
      status = 'active'
    WHERE id = v_subscriber_id;
    
  ELSE
    -- Create new subscriber
    v_subscriber_id := gen_random_uuid();
    v_merged_tags := p_tags;
    
    -- Add source history to metadata
    v_merged_metadata := p_metadata || jsonb_build_object(
      'source_history', jsonb_build_array(
        jsonb_build_object(
          'source', p_source,
          'timestamp', NOW(),
          'type', p_type
        )
      )
    );
    
    INSERT INTO email_subscribers (
      id,
      email,
      source,
      subscriber_type,
      tags,
      metadata,
      status,
      confirmed,
      unsubscribed,
      created_at,
      updated_at
    ) VALUES (
      v_subscriber_id,
      p_email,
      p_source,
      p_type,
      v_merged_tags,
      v_merged_metadata,
      'active',
      FALSE, -- Will be confirmed via double opt-in
      FALSE,
      NOW(),
      NOW()
    );
  END IF;

  -- Return success with detailed information
  RETURN QUERY SELECT 
    v_subscriber_id,
    TRUE,
    CASE 
      WHEN NOT v_already_existed THEN 'Successfully subscribed!'
      WHEN v_type_updated AND p_type = 'inner-circle' THEN 'Successfully added to Inner Circle waitlist!'
      WHEN v_type_updated AND p_type = 'beta-tester' THEN 'Successfully applied for beta access!'
      WHEN v_already_existed THEN 'Subscription updated successfully!'
    END,
    v_already_existed,
    v_type_updated,
    v_previous_type,
    v_merged_tags;

EXCEPTION
  WHEN OTHERS THEN
    -- Log error and return failure
    RAISE LOG 'Error in upsert_subscriber: %', SQLERRM;
    RETURN QUERY SELECT 
      NULL::UUID,
      FALSE,
      'An error occurred. Please try again.',
      FALSE,
      FALSE,
      NULL::TEXT,
      NULL::TEXT[];
END;
$$;

-- Create helper function to check subscriber status
CREATE OR REPLACE FUNCTION get_subscriber_status(p_email TEXT)
RETURNS TABLE (
  is_subscribed BOOLEAN,
  subscriber_types TEXT[],
  tags TEXT[],
  is_inner_circle BOOLEAN,
  is_beta_tester BOOLEAN,
  created_at TIMESTAMPTZ
) 
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  RETURN QUERY
  SELECT 
    NOT es.unsubscribed AS is_subscribed,
    ARRAY_AGG(DISTINCT es.subscriber_type) AS subscriber_types,
    es.tags,
    'inner-circle' = ANY(ARRAY_AGG(es.subscriber_type)) AS is_inner_circle,
    'beta-tester' = ANY(ARRAY_AGG(es.subscriber_type)) AS is_beta_tester,
    es.created_at
  FROM email_subscribers es
  WHERE es.email = LOWER(TRIM(p_email))
  GROUP BY es.id, es.unsubscribed, es.tags, es.created_at;
END;
$$;

-- Create function to add tags to existing subscriber
CREATE OR REPLACE FUNCTION add_subscriber_tags(
  p_email TEXT,
  p_new_tags TEXT[]
)
RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  v_current_tags TEXT[];
  v_merged_tags TEXT[];
BEGIN
  -- Get current tags
  SELECT tags INTO v_current_tags
  FROM email_subscribers
  WHERE email = LOWER(TRIM(p_email));
  
  IF v_current_tags IS NULL THEN
    RETURN FALSE;
  END IF;
  
  -- Merge and deduplicate tags
  v_merged_tags := ARRAY(
    SELECT DISTINCT unnest(v_current_tags || p_new_tags)
  );
  
  -- Update tags
  UPDATE email_subscribers
  SET 
    tags = v_merged_tags,
    updated_at = NOW()
  WHERE email = LOWER(TRIM(p_email));
  
  RETURN TRUE;
END;
$$;

-- Create function to get all subscribers by type
CREATE OR REPLACE FUNCTION get_subscribers_by_type(p_type TEXT)
RETURNS TABLE (
  email TEXT,
  tags TEXT[],
  metadata JSONB,
  created_at TIMESTAMPTZ
)
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  RETURN QUERY
  SELECT 
    es.email,
    es.tags,
    es.metadata,
    es.created_at
  FROM email_subscribers es
  WHERE 
    es.subscriber_type = p_type
    AND es.unsubscribed = FALSE
    AND es.status = 'active'
  ORDER BY es.created_at DESC;
END;
$$;

-- Grant execute permissions
GRANT EXECUTE ON FUNCTION upsert_subscriber TO authenticated, anon;
GRANT EXECUTE ON FUNCTION get_subscriber_status TO authenticated, anon;
GRANT EXECUTE ON FUNCTION add_subscriber_tags TO authenticated;
GRANT EXECUTE ON FUNCTION get_subscribers_by_type TO authenticated;

-- Add indexes for better performance
CREATE INDEX IF NOT EXISTS idx_email_subscribers_email ON email_subscribers(email);
CREATE INDEX IF NOT EXISTS idx_email_subscribers_type ON email_subscribers(subscriber_type);
CREATE INDEX IF NOT EXISTS idx_email_subscribers_tags ON email_subscribers USING GIN(tags);
CREATE INDEX IF NOT EXISTS idx_email_subscribers_unsubscribed ON email_subscribers(unsubscribed);
