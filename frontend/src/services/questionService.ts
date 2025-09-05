import { supabase } from '../lib/supabase'
import type { Question } from '../lib/supabase'

export interface QuestionFilters {
  category?: 'Class Design' | 'Debugging' | 'Prompt Engineering' | 'All'
  searchTerm?: string
}

export class QuestionService {
  /**
   * Fetch all questions with optional filtering
   */
  static async getQuestions(filters: QuestionFilters = {}): Promise<Question[]> {
    try {
      console.log('Fetching questions with filters:', filters)
      
      let query = supabase
        .from('questions')
        .select('*')
        .order('question_number', { ascending: true })

      // Apply category filter
      if (filters.category && filters.category !== 'All') {
        query = query.eq('category', filters.category)
      }

      // Apply search filter
      if (filters.searchTerm) {
        query = query.ilike('problem_name', `%${filters.searchTerm}%`)
      }

      const { data, error } = await query

      console.log('Supabase response:', { data, error })

      if (error) {
        console.error('Error fetching questions:', error)
        throw error
      }

      return data || []
    } catch (error) {
      console.error('Error in getQuestions:', error)
      throw error
    }
  }

  /**
   * Fetch a single question by ID
   */
  static async getQuestionById(id: number): Promise<Question | null> {
    try {
      const { data, error } = await supabase
        .from('questions')
        .select('*')
        .eq('id', id)
        .single()

      if (error) {
        console.error('Error fetching question:', error)
        throw error
      }

      return data
    } catch (error) {
      console.error('Error in getQuestionById:', error)
      throw error
    }
  }

  /**
   * Fetch a single question by question number
   */
  static async getQuestionByNumber(questionNumber: number): Promise<Question | null> {
    try {
      const { data, error } = await supabase
        .from('questions')
        .select('*')
        .eq('question_number', questionNumber)
        .single()

      if (error) {
        console.error('Error fetching question by number:', error)
        throw error
      }

      return data
    } catch (error) {
      console.error('Error in getQuestionByNumber:', error)
      throw error
    }
  }

  /**
   * Create a new question (admin only)
   */
  static async createQuestion(question: Omit<Question, 'id' | 'created_at' | 'updated_at'>): Promise<Question> {
    try {
      const { data, error } = await supabase
        .from('questions')
        .insert([question])
        .select()
        .single()

      if (error) {
        console.error('Error creating question:', error)
        throw error
      }

      return data
    } catch (error) {
      console.error('Error in createQuestion:', error)
      throw error
    }
  }

  /**
   * Update an existing question (admin only)
   */
  static async updateQuestion(id: number, updates: Partial<Omit<Question, 'id' | 'created_at' | 'updated_at'>>): Promise<Question> {
    try {
      const { data, error } = await supabase
        .from('questions')
        .update(updates)
        .eq('id', id)
        .select()
        .single()

      if (error) {
        console.error('Error updating question:', error)
        throw error
      }

      return data
    } catch (error) {
      console.error('Error in updateQuestion:', error)
      throw error
    }
  }

  /**
   * Delete a question (admin only)
   */
  static async deleteQuestion(id: number): Promise<void> {
    try {
      const { error } = await supabase
        .from('questions')
        .delete()
        .eq('id', id)

      if (error) {
        console.error('Error deleting question:', error)
        throw error
      }
    } catch (error) {
      console.error('Error in deleteQuestion:', error)
      throw error
    }
  }

  /**
   * Get all available categories
   */
  static async getCategories(): Promise<string[]> {
    try {
      const { data, error } = await supabase
        .from('questions')
        .select('category')
        .order('category')

      if (error) {
        console.error('Error fetching categories:', error)
        throw error
      }

      // Extract unique categories
      const categories = [...new Set(data?.map(item => item.category) || [])]
      return ['All', ...categories]
    } catch (error) {
      console.error('Error in getCategories:', error)
      throw error
    }
  }
}
