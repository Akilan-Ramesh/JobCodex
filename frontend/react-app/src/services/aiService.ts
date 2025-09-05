export interface EvaluationRequest {
  questionId: string;
  questionTitle: string;
  questionCategory: 'class-design' | 'debugging' | 'prompt-engineering';
  questionDescription: string;
  userAnswer: string;
}

export interface EvaluationResponse {
  score: number;
  feedback: string;
  isCorrect?: boolean; // Only for debugging questions
}

export class AIService {
  private static baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001/api';

  static async evaluateAnswer(request: EvaluationRequest): Promise<EvaluationResponse> {
    try {
      const response = await fetch(`${this.baseUrl}/evaluate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(request),
      });

      if (!response.ok) {
        throw new Error('Failed to evaluate answer');
      }

      const result = await response.json();
      return result;
    } catch (error) {
      console.error('Error evaluating answer:', error);
      
      // Fallback to mock evaluation if API is not available
      return this.getMockEvaluation(request);
    }
  }

  private static getMockEvaluation(request: EvaluationRequest): EvaluationResponse {
    const { questionCategory, userAnswer } = request;
    
    // Simple mock evaluation based on answer length and category
    const baseScore = Math.min(60 + (userAnswer.length / 10), 95);
    const randomVariation = (Math.random() - 0.5) * 20;
    const score = Math.max(40, Math.min(100, Math.round(baseScore + randomVariation)));

    let feedback = '';
    let isCorrect: boolean | undefined = undefined;

    switch (questionCategory) {
      case 'class-design':
        feedback = userAnswer.length > 100 
          ? 'Good start! Your class design shows understanding of OOP principles. Consider adding more detailed method implementations and error handling.'
          : 'Your answer is quite brief. Try to include more details about class relationships, methods, and design patterns.';
        break;
      
      case 'debugging':
        isCorrect = Math.random() > 0.3; // 70% chance of being correct
        feedback = isCorrect 
          ? 'Excellent! You correctly identified and fixed the bug. The solution addresses the root cause effectively.'
          : 'Not quite right. The bug is still present. Look more carefully at the useEffect dependencies and cleanup functions.';
        break;
      
      case 'prompt-engineering':
        feedback = userAnswer.length > 50
          ? 'Great improvement! Your prompt is much more specific and actionable. It provides clear criteria and context for the AI.'
          : 'Your prompt could be more detailed. Try to include specific requirements, examples, and expected output format.';
        break;
    }

    return {
      score,
      feedback,
      isCorrect
    };
  }
}
