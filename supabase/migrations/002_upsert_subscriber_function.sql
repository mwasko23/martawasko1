-- Create the upsert_subscriber function
CREATE OR REPLACE FUNCTION upsert_subscriber(
    p_email TEXT,
    p_source TEXT,
    p_type TEXT,
    p_tags TEXT[],
    p_metadata JSONB
) RETURNS TABLE (
    success BOOLEAN,
    message TEXT,
    subscriber_id UUID
) AS $$
DECLARE
    v_subscriber_id UUID;
    v_existing RECORD;
BEGIN
    -- Normalize email
    p_email := LOWER(TRIM(p_email));
    
    -- Check if subscriber exists
    SELECT id, unsubscribed INTO v_existing
    FROM email_subscribers
    WHERE email = p_email;
    
    IF v_existing.id IS NOT NULL THEN
        -- Subscriber exists
        IF v_existing.unsubscribed THEN
            -- Reactivate unsubscribed user
            UPDATE email_subscribers
            SET 
                unsubscribed = FALSE,
                unsubscribed_at = NULL,
                status = 'active',
                source = p_source,
                subscriber_type = p_type,
                tags = p_tags,
                metadata = p_metadata,
                updated_at = NOW()
            WHERE id = v_existing.id
            RETURNING id INTO v_subscriber_id;
            
            RETURN QUERY SELECT TRUE, 'Successfully resubscribed!', v_subscriber_id;
        ELSE
            -- Already subscribed
            RETURN QUERY SELECT FALSE, 'Email already subscribed', v_existing.id;
        END IF;
    ELSE
        -- New subscriber
        INSERT INTO email_subscribers (
            email,
            source,
            subscriber_type,
            tags,
            metadata,
            status,
            confirmed
        ) VALUES (
            p_email,
            p_source,
            p_type,
            p_tags,
            p_metadata,
            'active',
            FALSE
        )
        RETURNING id INTO v_subscriber_id;
        
        RETURN QUERY SELECT TRUE, 'Successfully subscribed!', v_subscriber_id;
    END IF;
    
EXCEPTION
    WHEN unique_violation THEN
        RETURN QUERY SELECT FALSE, 'Email already exists', NULL::UUID;
    WHEN OTHERS THEN
        RETURN QUERY SELECT FALSE, 'An error occurred: ' || SQLERRM, NULL::UUID;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Grant execute permission to anon role (for public access)
GRANT EXECUTE ON FUNCTION upsert_subscriber TO anon;
GRANT EXECUTE ON FUNCTION upsert_subscriber TO authenticated;