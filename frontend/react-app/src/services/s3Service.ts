import type { Question } from '../components/QuestionBank';

const S3_BUCKET_NAME = import.meta.env.VITE_S3_BUCKET_NAME;
const S3_REGION = import.meta.env.VITE_S3_REGION;

export class S3Service {
  private static baseUrl = `https://${S3_BUCKET_NAME}.s3.${S3_REGION}.amazonaws.com`;

  static async fetchQuestions(): Promise<Question[]> {
    try {
      // For now, return mock data. In production, this would fetch from S3
      const response = await fetch(`${this.baseUrl}/questions.json`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch questions from S3');
      }
      
      const questions = await response.json();
      return questions;
    } catch (error) {
      console.error('Error fetching questions from S3:', error);
      
      // Fallback to mock data if S3 is not available
      return this.getMockQuestions();
    }
  }

  static async fetchQuestionById(id: string): Promise<Question | null> {
    try {
      const response = await fetch(`${this.baseUrl}/questions/${id}.json`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch question from S3');
      }
      
      const question = await response.json();
      return question;
    } catch (error) {
      console.error('Error fetching question from S3:', error);
      
      // Fallback to mock data
      const mockQuestions = this.getMockQuestions();
      return mockQuestions.find(q => q.id === id) || null;
    }
  }

  private static getMockQuestions(): Question[] {
    return [
      {
        id: '1',
        title: 'Design a Basketball Conference System',
        category: 'class-design',
        difficulty: 'medium',
        description: 'Create a system to manage basketball teams, players, and games in a conference. Design classes for Team, Player, Game, and Conference with proper relationships and methods.',
        tags: ['OOP', 'System Design', 'Data Structures']
      },
      {
        id: '2',
        title: 'Fix Memory Leak in React Component',
        category: 'debugging',
        difficulty: 'hard',
        description: 'Identify and fix memory leaks in a React component that causes performance issues. The component has improper cleanup of event listeners and timers.',
        tags: ['React', 'Memory Management', 'Performance']
      },
      {
        id: '3',
        title: 'Improve AI Code Review Prompt',
        category: 'prompt-engineering',
        difficulty: 'easy',
        description: 'Rewrite a poorly written prompt to get better code review feedback from AI. The current prompt is too vague and doesn\'t provide specific criteria.',
        tags: ['AI', 'Code Review', 'Communication']
      },
      {
        id: '4',
        title: 'Design a Chat Application',
        category: 'class-design',
        difficulty: 'hard',
        description: 'Create a real-time chat application with user management, message history, and room functionality. Design the backend architecture and data models.',
        tags: ['Real-time', 'WebSockets', 'Database Design']
      },
      {
        id: '5',
        title: 'Debug Async/Await Race Condition',
        category: 'debugging',
        difficulty: 'medium',
        description: 'Find and fix race conditions in asynchronous JavaScript code that handles multiple API calls and state updates.',
        tags: ['JavaScript', 'Async Programming', 'Concurrency']
      },
      {
        id: '6',
        title: 'Optimize Database Query Prompt',
        category: 'prompt-engineering',
        difficulty: 'medium',
        description: 'Improve a prompt for generating optimized database queries. The current prompt doesn\'t specify performance requirements or constraints.',
        tags: ['AI', 'Database', 'Performance']
      }
    ];
  }
}
