import type { Question } from '../lib/supabase'

export interface EvaluationRequest {
  category: 'Class Design' | 'Debugging' | 'Prompt Engineering'
  problemStatement: string
  userSolution: string
  prompt: string
}

export interface EvaluationResponse {
  score: number
  feedback: string
  suggestions?: string[]
  isCorrect?: boolean // For debugging questions
}

export class OpenAIService {
  private static readonly API_URL = 'https://api.openai.com/v1/chat/completions'
  private static readonly MODEL = 'gpt-4'

  /**
   * Get the evaluation prompt for a specific category
   */
  static getEvaluationPrompt(category: 'Class Design' | 'Debugging' | 'Prompt Engineering'): string {
    const prompts = {
      'Class Design': `You are an expert software architect and code reviewer. Evaluate the following class design solution.

PROBLEM STATEMENT:
{problemStatement}

USER'S SOLUTION:
{userSolution}

Please evaluate this solution based on:
1. Correctness of the class design
2. Proper use of object-oriented principles (encapsulation, inheritance, polymorphism)
3. Appropriate relationships between classes
4. Completeness of the solution
5. Code quality and structure

Provide a score from 0-100 and detailed feedback explaining what was done well and what could be improved.`,

      'Debugging': `You are an expert Python developer and debugging specialist. Evaluate the following debugging solution.

PROBLEM STATEMENT:
{problemStatement}

USER'S FIXED CODE:
{userSolution}

Please evaluate this solution based on:
1. Correctness of the bug fixes
2. Whether all bugs were identified and fixed
3. Code quality and maintainability
4. Proper understanding of the original code's intent

Determine if the solution is correct (true/false) and provide a score from 0-100 with detailed feedback explaining what was fixed correctly and what might still need improvement.`,

      'Prompt Engineering': `You are an expert in AI prompt engineering and natural language processing. Evaluate the following prompt improvement.

PROBLEM STATEMENT:
{problemStatement}

USER'S IMPROVED PROMPT:
{userSolution}

Please evaluate this solution based on:
1. Clarity and specificity of the prompt
2. Whether it addresses the original problem
3. Use of best practices in prompt engineering
4. Potential effectiveness for getting better AI responses

Provide a score from 0-100 and detailed feedback on how well the prompt was improved and suggestions for further enhancement.`
    }

    return prompts[category]
  }

  /**
   * Evaluate a user's solution using OpenAI
   */
  static async evaluateSolution(request: EvaluationRequest): Promise<EvaluationResponse> {
    try {
      const prompt = this.getEvaluationPrompt(request.category)
        .replace('{problemStatement}', request.problemStatement)
        .replace('{userSolution}', request.userSolution)

      const response = await fetch(this.API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${import.meta.env.VITE_OPENAI_API_KEY}`
        },
        body: JSON.stringify({
          model: this.MODEL,
          messages: [
            {
              role: 'system',
              content: 'You are an expert code reviewer and technical evaluator. Provide detailed, constructive feedback on programming solutions.'
            },
            {
              role: 'user',
              content: prompt
            }
          ],
          temperature: 0.3,
          max_tokens: 1000
        })
      })

      if (!response.ok) {
        throw new Error(`OpenAI API error: ${response.status} ${response.statusText}`)
      }

      const data = await response.json()
      const content = data.choices[0]?.message?.content

      if (!content) {
        throw new Error('No response content from OpenAI')
      }

      // Parse the response to extract score and feedback
      return this.parseEvaluationResponse(content, request.category)
    } catch (error) {
      console.error('Error evaluating solution:', error)
      throw new Error('Failed to evaluate solution. Please try again.')
    }
  }

  /**
   * Parse the OpenAI response to extract structured data
   */
  private static parseEvaluationResponse(content: string, category: string): EvaluationResponse {
    // Extract score (look for patterns like "Score: 85" or "85/100")
    const scoreMatch = content.match(/(?:Score|score):\s*(\d+)(?:\/100)?/i) || 
                      content.match(/(\d+)\/100/) ||
                      content.match(/(\d+)%/)
    
    const score = scoreMatch ? parseInt(scoreMatch[1]) : 75

    // For debugging questions, try to determine if it's correct
    let isCorrect: boolean | undefined
    if (category === 'Debugging') {
      const correctMatch = content.match(/(?:correct|right|accurate|proper)/i)
      const incorrectMatch = content.match(/(?:incorrect|wrong|inaccurate|improper)/i)
      
      if (correctMatch && !incorrectMatch) {
        isCorrect = true
      } else if (incorrectMatch && !correctMatch) {
        isCorrect = false
      }
    }

    // Extract suggestions (look for bullet points or numbered lists)
    const suggestions = content.match(/(?:^|\n)[\s]*[-*•]\s*(.+)/gm)?.map(match => 
      match.replace(/^[\s]*[-*•]\s*/, '').trim()
    ) || []

    return {
      score,
      feedback: content,
      suggestions: suggestions.length > 0 ? suggestions : undefined,
      isCorrect
    }
  }
}
