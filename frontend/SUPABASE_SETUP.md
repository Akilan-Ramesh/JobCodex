# Supabase Setup Guide

This guide will help you set up Supabase as the database for JobCodex.

## 1. Create a Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Sign up or log in to your account
3. Click "New Project"
4. Choose your organization
5. Enter project details:
   - Name: `jobcodex`
   - Database Password: (choose a strong password)
   - Region: (choose closest to your users)
6. Click "Create new project"

## 2. Get Your Project Credentials

1. In your Supabase dashboard, go to Settings > API
2. Copy the following values:
   - Project URL (starts with `https://`)
   - Anon public key (starts with `eyJ`)

## 3. Set Up Environment Variables

1. Copy `.env.example` to `.env`:

   ```bash
   cp .env.example .env
   ```

2. Update `.env` with your Supabase credentials:
   ```env
   VITE_SUPABASE_URL=https://your-project-id.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key-here
   ```

## 4. Create the Database Schema

1. In your Supabase dashboard, go to SQL Editor
2. Copy and paste the contents of `supabase-schema.sql`
3. Click "Run" to execute the SQL

This will create:

- `questions` table with all required fields
- Indexes for better performance
- Row Level Security (RLS) policies
- Automatic timestamp updates

## 5. Add Sample Data (Optional)

1. In the SQL Editor, copy and paste the contents of `sample-data.sql`
2. Click "Run" to insert sample questions

## 6. Verify the Setup

1. Start your development server:

   ```bash
   npm run dev
   ```

2. Navigate to the problems page
3. You should see the questions loaded from Supabase

## Database Schema

The `questions` table has the following structure:

```sql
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
```

## Security

- Row Level Security (RLS) is enabled
- Public read access is allowed for questions
- Only authenticated users can modify questions (for admin use)

## Troubleshooting

### Common Issues:

1. **"Missing Supabase environment variables"**

   - Make sure your `.env` file is in the correct location
   - Verify the variable names start with `VITE_`
   - Restart your development server after adding environment variables

2. **"Failed to load problems"**

   - Check your Supabase URL and API key
   - Verify the database schema was created correctly
   - Check the browser console for detailed error messages

3. **Empty problems list**
   - Make sure you've added sample data
   - Check if RLS policies are blocking access
   - Verify the table name and column names match the schema

### Getting Help:

- Check the [Supabase Documentation](https://supabase.com/docs)
- Review the browser console for error messages
- Check the Supabase dashboard logs for database errors
