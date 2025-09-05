import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Database types
export interface Question {
  id: number
  category: 'Class Design' | 'Debugging' | 'Prompt Engineering'
  question_number: number
  problem_name: string
  date_created: string
  problem_statement: string
  starter_code: string
  created_at?: string
  updated_at?: string
}
