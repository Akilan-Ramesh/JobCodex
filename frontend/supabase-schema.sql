-- Create the questions table
CREATE TABLE questions (
  id SERIAL PRIMARY KEY,
  category VARCHAR(50) NOT NULL CHECK (category IN ('Class Design', 'Debugging', 'Prompt Engineering')),
  question_number INTEGER NOT NULL UNIQUE,
  problem_name VARCHAR(255) NOT NULL,
  date_created DATE NOT NULL DEFAULT CURRENT_DATE,
  problem_statement TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create an index on category for faster filtering
CREATE INDEX idx_questions_category ON questions(category);

-- Create an index on question_number for faster sorting
CREATE INDEX idx_questions_number ON questions(question_number);

-- Create an index on problem_name for faster searching
CREATE INDEX idx_questions_name ON questions USING gin(to_tsvector('english', problem_name));

-- Enable Row Level Security (RLS)
ALTER TABLE questions ENABLE ROW LEVEL SECURITY;

-- Create a policy that allows everyone to read questions
CREATE POLICY "Allow public read access to questions" ON questions
  FOR SELECT USING (true);

-- Create a policy that allows authenticated users to insert questions (for admin use)
CREATE POLICY "Allow authenticated users to insert questions" ON questions
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

-- Create a policy that allows authenticated users to update questions (for admin use)
CREATE POLICY "Allow authenticated users to update questions" ON questions
  FOR UPDATE USING (auth.role() = 'authenticated');

-- Create a policy that allows authenticated users to delete questions (for admin use)
CREATE POLICY "Allow authenticated users to delete questions" ON questions
  FOR DELETE USING (auth.role() = 'authenticated');

-- Function to automatically update the updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger to automatically update updated_at
CREATE TRIGGER update_questions_updated_at 
  BEFORE UPDATE ON questions 
  FOR EACH ROW 
  EXECUTE FUNCTION update_updated_at_column();
