-- Add any missing columns to email_subscribers table
-- This migration ensures the table has all required fields

-- Add unsubscribed_at column if it doesn't exist
ALTER TABLE email_subscribers 
ADD COLUMN IF NOT EXISTS unsubscribed_at TIMESTAMPTZ;

-- Add metadata column if it doesn't exist
ALTER TABLE email_subscribers 
ADD COLUMN IF NOT EXISTS metadata JSONB DEFAULT '{}'::jsonb;

-- Add status column if it doesn't exist
ALTER TABLE email_subscribers 
ADD COLUMN IF NOT EXISTS status TEXT DEFAULT 'active';

-- Add confirmed column if it doesn't exist
ALTER TABLE email_subscribers 
ADD COLUMN IF NOT EXISTS confirmed BOOLEAN DEFAULT FALSE;

-- Add updated_at column if it doesn't exist
ALTER TABLE email_subscribers 
ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ DEFAULT NOW();

-- Create trigger to auto-update updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

DROP TRIGGER IF EXISTS update_email_subscribers_updated_at ON email_subscribers;

CREATE TRIGGER update_email_subscribers_updated_at 
BEFORE UPDATE ON email_subscribers 
FOR EACH ROW 
EXECUTE FUNCTION update_updated_at_column();

-- Add check constraint for subscriber_type
ALTER TABLE email_subscribers 
DROP CONSTRAINT IF EXISTS valid_subscriber_type;

ALTER TABLE email_subscribers 
ADD CONSTRAINT valid_subscriber_type 
CHECK (subscriber_type IN ('general', 'beta-tester', 'inner-circle'));

-- Add check constraint for status
ALTER TABLE email_subscribers 
DROP CONSTRAINT IF EXISTS valid_status;

ALTER TABLE email_subscribers 
ADD CONSTRAINT valid_status 
CHECK (status IN ('active', 'pending', 'unsubscribed'));
