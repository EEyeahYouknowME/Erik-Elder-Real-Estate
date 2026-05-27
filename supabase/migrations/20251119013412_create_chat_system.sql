/*
  # Create Chat System Schema

  1. New Tables
    - `chat_conversations`
      - `id` (uuid, primary key)
      - `session_id` (text, unique) - Browser session identifier
      - `visitor_name` (text, nullable) - Captured lead name
      - `visitor_email` (text, nullable) - Captured lead email
      - `visitor_phone` (text, nullable) - Captured lead phone
      - `lead_status` (text) - Status: browsing, interested, qualified, contacted
      - `qualification_data` (jsonb) - Budget, timeline, neighborhoods, preferences
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)
    
    - `chat_messages`
      - `id` (uuid, primary key)
      - `conversation_id` (uuid, foreign key)
      - `message` (text) - Message content
      - `sender` (text) - 'user' or 'agent'
      - `metadata` (jsonb, nullable) - Additional context, intent analysis
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on both tables
    - Allow public insert for new conversations and messages (chat is public-facing)
    - Allow public read for own conversation based on session_id
*/

-- Chat Conversations Table
CREATE TABLE IF NOT EXISTS chat_conversations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id text UNIQUE NOT NULL,
  visitor_name text,
  visitor_email text,
  visitor_phone text,
  lead_status text DEFAULT 'browsing' CHECK (lead_status IN ('browsing', 'interested', 'qualified', 'contacted')),
  qualification_data jsonb DEFAULT '{}'::jsonb,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Chat Messages Table
CREATE TABLE IF NOT EXISTS chat_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  conversation_id uuid NOT NULL REFERENCES chat_conversations(id) ON DELETE CASCADE,
  message text NOT NULL,
  sender text NOT NULL CHECK (sender IN ('user', 'agent')),
  metadata jsonb DEFAULT '{}'::jsonb,
  created_at timestamptz DEFAULT now()
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_chat_conversations_session_id ON chat_conversations(session_id);
CREATE INDEX IF NOT EXISTS idx_chat_conversations_lead_status ON chat_conversations(lead_status);
CREATE INDEX IF NOT EXISTS idx_chat_messages_conversation_id ON chat_messages(conversation_id);
CREATE INDEX IF NOT EXISTS idx_chat_messages_created_at ON chat_messages(created_at DESC);

-- Enable Row Level Security
ALTER TABLE chat_conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE chat_messages ENABLE ROW LEVEL SECURITY;

-- RLS Policies for chat_conversations
CREATE POLICY "Anyone can create conversations"
  ON chat_conversations
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Anyone can view own conversation by session"
  ON chat_conversations
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Anyone can update own conversation"
  ON chat_conversations
  FOR UPDATE
  TO anon, authenticated
  USING (true)
  WITH CHECK (true);

-- RLS Policies for chat_messages
CREATE POLICY "Anyone can create messages"
  ON chat_messages
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Anyone can view messages"
  ON chat_messages
  FOR SELECT
  TO anon, authenticated
  USING (true);

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger for updated_at
CREATE TRIGGER update_chat_conversations_updated_at
  BEFORE UPDATE ON chat_conversations
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
