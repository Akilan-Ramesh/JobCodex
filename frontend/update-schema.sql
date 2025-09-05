-- Add starter_code column to questions table
ALTER TABLE questions ADD COLUMN starter_code TEXT;

-- Update the existing questions with proper problem statements and starter code
-- For debugging questions, move the current problem_statement to starter_code
-- and update problem_statement with proper instructions

UPDATE questions 
SET 
  problem_statement = 'Fix the bugs in the Python code provided below. The code has syntax errors, logic errors, or runtime issues that need to be corrected. Ensure the code runs correctly and produces the expected output while maintaining the original structure and intent.',
  starter_code = problem_statement
WHERE category = 'Debugging';

-- For class design questions, add empty starter code
UPDATE questions 
SET starter_code = ''
WHERE category = 'Class Design';

-- For prompt engineering questions, add empty starter code  
UPDATE questions 
SET starter_code = ''
WHERE category = 'Prompt Engineering';
