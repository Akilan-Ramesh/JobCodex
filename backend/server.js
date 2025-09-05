const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const dotenv = require('dotenv');
const axios = require('axios');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

// AI Service configuration
const AI_SERVICE = process.env.AI_SERVICE || 'mock'; // 'gemini', 'chatgpt', or 'mock'
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

// Mock AI evaluation for development
const mockEvaluation = (questionCategory, userAnswer) => {
  const baseScore = Math.min(60 + (userAnswer.length / 10), 95);
  const randomVariation = (Math.random() - 0.5) * 20;
  const score = Math.max(40, Math.min(100, Math.round(baseScore + randomVariation)));

  let feedback = '';
  let isCorrect = undefined;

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

  return { score, feedback, isCorrect };
};

// Gemini AI evaluation
const evaluateWithGemini = async (request) => {
  try {
    const prompt = `
Evaluate this ${request.questionCategory} solution:

Question: ${request.questionTitle}
Description: ${request.questionDescription}

User's Answer:
${request.userAnswer}

Please provide:
1. A score from 0-100
2. Detailed feedback
3. For debugging questions, indicate if the solution is correct (true/false)

Respond in JSON format:
{
  "score": number,
  "feedback": "string",
  "isCorrect": boolean (only for debugging questions)
}
`;

    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${GEMINI_API_KEY}`,
      {
        contents: [{ parts: [{ text: prompt }] }]
      }
    );

    const result = response.data.candidates[0].content.parts[0].text;
    return JSON.parse(result);
  } catch (error) {
    console.error('Gemini API error:', error);
    throw new Error('Failed to evaluate with Gemini');
  }
};

// ChatGPT evaluation
const evaluateWithChatGPT = async (request) => {
  try {
    const prompt = `
Evaluate this ${request.questionCategory} solution:

Question: ${request.questionTitle}
Description: ${request.questionDescription}

User's Answer:
${request.userAnswer}

Please provide:
1. A score from 0-100
2. Detailed feedback
3. For debugging questions, indicate if the solution is correct (true/false)

Respond in JSON format:
{
  "score": number,
  "feedback": "string",
  "isCorrect": boolean (only for debugging questions)
}
`;

    const response = await axios.post(
      'https://api.openai.com/v1/chat/completions',
      {
        model: 'gpt-3.5-turbo',
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.7
      },
      {
        headers: {
          'Authorization': `Bearer ${OPENAI_API_KEY}`,
          'Content-Type': 'application/json'
        }
      }
    );

    const result = response.data.choices[0].message.content;
    return JSON.parse(result);
  } catch (error) {
    console.error('ChatGPT API error:', error);
    throw new Error('Failed to evaluate with ChatGPT');
  }
};

// Routes
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

app.post('/api/evaluate', async (req, res) => {
  try {
    const { questionId, questionTitle, questionCategory, questionDescription, userAnswer } = req.body;

    if (!questionId || !questionTitle || !questionCategory || !userAnswer) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    let evaluation;

    switch (AI_SERVICE) {
      case 'gemini':
        if (!GEMINI_API_KEY) {
          throw new Error('Gemini API key not configured');
        }
        evaluation = await evaluateWithGemini(req.body);
        break;
      
      case 'chatgpt':
        if (!OPENAI_API_KEY) {
          throw new Error('OpenAI API key not configured');
        }
        evaluation = await evaluateWithChatGPT(req.body);
        break;
      
      default:
        evaluation = mockEvaluation(questionCategory, userAnswer);
    }

    res.json(evaluation);
  } catch (error) {
    console.error('Evaluation error:', error);
    res.status(500).json({ 
      error: 'Failed to evaluate answer',
      details: error.message 
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`JobCodex Backend running on port ${PORT}`);
  console.log(`AI Service: ${AI_SERVICE}`);
  console.log(`Health check: http://localhost:${PORT}/health`);
});
