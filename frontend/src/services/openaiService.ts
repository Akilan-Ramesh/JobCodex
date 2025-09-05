import type { Question } from '../lib/supabase'

// Category-specific evaluation prompts
const categoryPrompts = {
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

export interface EvaluationRequest {
  category: 'Class Design' | 'Debugging' | 'Prompt Engineering'
  problemStatement: string
  userSolution: string
  prompt: string
}

export interface EvaluationResponse {
  score: number
  feedback: string
  isCorrect?: boolean // For debugging questions
}

export class GeminiService {
  private static readonly API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent'

  /**
   * Get the evaluation prompt for a specific category
   */
  static getEvaluationPrompt(category: 'Class Design' | 'Debugging' | 'Prompt Engineering'): string {
    return categoryPrompts[category]
  }

  /**
   * Evaluate a user's solution using Gemini API
   */
  static async evaluateSolution(request: EvaluationRequest): Promise<EvaluationResponse> {
    try {
      // Check if API key is available
      const apiKey = import.meta.env.VITE_GEMINI_API_KEY
      if (!apiKey) {
        throw new Error('Gemini API key is not configured')
      }

      const prompt = this.getEvaluationPrompt(request.category)
        .replace('{problemStatement}', request.problemStatement)
        .replace('{userSolution}', request.userSolution)

      console.log('Sending request to Gemini:', {
        category: request.category,
        promptLength: prompt.length,
        hasApiKey: !!apiKey,
        apiKeyPrefix: apiKey ? apiKey.substring(0, 10) + '...' : 'none'
      })

      const response = await fetch(`${this.API_URL}?key=${apiKey}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: `You are an expert code reviewer and technical evaluator. Provide detailed, constructive feedback on programming solutions.

        ${prompt}
        
        IMPORTANT: Keep your response concise and under 500 characters total. Focus on the most important feedback points.
        
        Please respond with a JSON object in the following format:
        {
          "score": <number from 0-100>,
          "feedback": "<concise feedback string under 400 characters>",
          "suggestions": ["<brief suggestion1>", "<brief suggestion2>"],
          "isCorrect": <true/false for debugging questions, omit for other categories>
        }`
                }
              ]
            }
          ],
          generationConfig: {
            temperature: 0.3,
            maxOutputTokens: 300, // Reduced to ensure shorter responses
            topP: 0.8,
            topK: 40
          }
        })
      })

      console.log('Gemini response status:', response.status)

      if (!response.ok) {
        const errorText = await response.text()
        console.error('Gemini API error:', {
          status: response.status,
          statusText: response.statusText,
          errorText: errorText,
          url: response.url
        })
        throw new Error(`Gemini API error: ${response.status} ${response.statusText} - ${errorText}`)
      }

      const data = await response.json()
      console.log('Gemini response data:', data)
      
      const content = data.candidates?.[0]?.content?.parts?.[0]?.text

      if (!content) {
        throw new Error('No response content from Gemini')
      }

      // Parse the response to extract score and feedback
      return this.parseEvaluationResponse(content, request.category)
    } catch (error) {
      console.error('Error evaluating solution:', error)
      throw new Error(`Failed to evaluate solution: ${error instanceof Error ? error.message : 'Unknown error'}`)
    }
  }

  /**
   * Parse the Gemini response to extract structured data
   */
  private static parseEvaluationResponse(content: string, category: string): EvaluationResponse {
    try {
      // First, try to parse as JSON
      const jsonMatch = content.match(/\{[\s\S]*\}/)
      if (jsonMatch) {
        const jsonStr = jsonMatch[0]
        const parsed = JSON.parse(jsonStr)
        
        // Combine feedback and suggestions into one feedback string
        let combinedFeedback = parsed.feedback || content
        if (parsed.suggestions && parsed.suggestions.length > 0) {
          combinedFeedback += '\n\nSuggestions:\n' + parsed.suggestions.map((s: string) => '• ' + s).join('\n')
        }

        // Ensure feedback is concise (max 500 characters)
        if (combinedFeedback.length > 500) {
          combinedFeedback = combinedFeedback.substring(0, 497) + '...'
        }

        return {
          score: parsed.score || 75,
          feedback: combinedFeedback,
          isCorrect: parsed.isCorrect
        }
      }
    } catch (error) {
      console.log('Failed to parse as JSON, falling back to text parsing')
    }

    // Fallback: Extract from text format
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

    // Extract feedback - look for content after "feedback" or before suggestions
    let feedback = content
    const feedbackMatch = content.match(/(?:feedback|Feedback):\s*"([^"]+)"/i) ||
                        content.match(/(?:feedback|Feedback):\s*([^\n]+)/i)
    if (feedbackMatch) {
      feedback = feedbackMatch[1].trim()
    }

    // Extract suggestions (look for bullet points or numbered lists)
    const suggestions = content.match(/(?:^|\n)[\s]*[-*•]\s*(.+)/gm)?.map(match => 
      match.replace(/^[\s]*[-*•]\s*/, '').trim()
    ) || []

    // Combine feedback and suggestions into one feedback string
    let combinedFeedback = feedback
    if (suggestions.length > 0) {
      combinedFeedback += '\n\nSuggestions:\n' + suggestions.map(s => '• ' + s).join('\n')
    }

    // Ensure feedback is concise (max 500 characters)
    if (combinedFeedback.length > 500) {
      combinedFeedback = combinedFeedback.substring(0, 497) + '...'
    }

    return {
      score,
      feedback: combinedFeedback,
      isCorrect
    }
  }
}
