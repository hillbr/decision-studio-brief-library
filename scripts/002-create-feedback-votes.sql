-- Create feedback_votes table to track individual reviewer votes on feedback items
CREATE TABLE IF NOT EXISTS feedback_votes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  feedback_id TEXT NOT NULL,
  reviewer_name TEXT NOT NULL,
  vote TEXT NOT NULL CHECK (vote IN ('up', 'down', 'question')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(feedback_id, reviewer_name)
);

-- Enable RLS
ALTER TABLE feedback_votes ENABLE ROW LEVEL SECURITY;

-- Allow public read access
CREATE POLICY "Allow public read access" ON feedback_votes
  FOR SELECT USING (true);

-- Allow public insert
CREATE POLICY "Allow public insert" ON feedback_votes
  FOR INSERT WITH CHECK (true);

-- Allow public update (for changing votes)
CREATE POLICY "Allow public update" ON feedback_votes
  FOR UPDATE USING (true);

-- Allow public delete
CREATE POLICY "Allow public delete" ON feedback_votes
  FOR DELETE USING (true);
