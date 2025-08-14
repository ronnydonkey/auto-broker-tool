-- Create usage logs table
CREATE TABLE IF NOT EXISTS usage_logs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  tool_name TEXT NOT NULL,
  input TEXT NOT NULL,
  outputs JSONB NOT NULL,
  timestamp TIMESTAMPTZ DEFAULT NOW(),
  user_id TEXT,
  ip_address TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create index for faster queries
CREATE INDEX idx_usage_logs_tool_name ON usage_logs(tool_name);
CREATE INDEX idx_usage_logs_timestamp ON usage_logs(timestamp);

-- Create view for usage statistics
CREATE OR REPLACE VIEW usage_stats AS
SELECT 
  tool_name,
  COUNT(*) as total_uses,
  COUNT(DISTINCT user_id) as unique_users,
  COUNT(DISTINCT DATE(timestamp)) as days_active,
  MAX(timestamp) as last_used,
  MIN(timestamp) as first_used
FROM usage_logs
GROUP BY tool_name;

-- Create table for paid users (optional, for webhook integration)
CREATE TABLE IF NOT EXISTS paid_users (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  tool_name TEXT NOT NULL,
  payment_provider TEXT NOT NULL,
  payment_id TEXT NOT NULL,
  purchased_at TIMESTAMPTZ DEFAULT NOW(),
  metadata JSONB
);

-- Row Level Security
ALTER TABLE usage_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE paid_users ENABLE ROW LEVEL SECURITY;

-- Allow anonymous inserts to usage_logs
CREATE POLICY "Allow anonymous inserts" ON usage_logs
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- Allow authenticated reads
CREATE POLICY "Allow authenticated reads" ON usage_logs
  FOR SELECT
  TO authenticated
  USING (true);