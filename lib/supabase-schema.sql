-- Supabase database schema for AI Spend Audit SaaS

-- Audits table: stores audit results
CREATE TABLE audits (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  user_email TEXT,
  team_info JSONB, -- { name: string, size: number }
  subscriptions JSONB, -- array of subscriptions
  audit_result JSONB, -- { totalCurrentSpend, totalRecommendedSpend, totalSavings, recommendations }
  ai_summary TEXT,
  shareable_id TEXT UNIQUE -- for public results
);

-- Leads table: stores lead capture data
CREATE TABLE leads (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  audit_id UUID REFERENCES audits(id),
  email TEXT NOT NULL,
  company TEXT,
  savings_amount DECIMAL,
  interested_in_demo BOOLEAN DEFAULT FALSE,
  notes TEXT
);

-- Indexes for performance
CREATE INDEX idx_audits_shareable_id ON audits(shareable_id);
CREATE INDEX idx_leads_audit_id ON leads(audit_id);
CREATE INDEX idx_leads_email ON leads(email);

-- RLS policies (Row Level Security)
ALTER TABLE audits ENABLE ROW LEVEL SECURITY;
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

-- Allow public read for shareable audits
CREATE POLICY "Public read for shareable audits" ON audits
  FOR SELECT USING (shareable_id IS NOT NULL);

-- Allow insert for audits (from app)
CREATE POLICY "Allow insert audits" ON audits
  FOR INSERT WITH CHECK (true);

-- Allow insert for leads
CREATE POLICY "Allow insert leads" ON leads
  FOR INSERT WITH CHECK (true);