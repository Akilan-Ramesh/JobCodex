import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Play,
  CheckCircle,
  XCircle,
  Code,
  Bug,
  MessageSquare,
} from "lucide-react";
import type { Question } from "./QuestionBank";
import { S3Service } from "../services/s3Service";
import { AIService } from "../services/aiService";
import type { EvaluationRequest } from "../services/aiService";

const QuestionPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [question, setQuestion] = useState<Question | null>(null);
  const [userAnswer, setUserAnswer] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [evaluation, setEvaluation] = useState<{
    score?: number;
    feedback?: string;
    isCorrect?: boolean;
  } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadQuestion = async () => {
      if (!id) return;

      try {
        const fetchedQuestion = await S3Service.fetchQuestionById(id);
        setQuestion(fetchedQuestion);
      } catch (error) {
        console.error("Error loading question:", error);
      } finally {
        setLoading(false);
      }
    };

    loadQuestion();
  }, [id]);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "class-design":
        return <Code className="h-5 w-5" />;
      case "debugging":
        return <Bug className="h-5 w-5" />;
      case "prompt-engineering":
        return <MessageSquare className="h-5 w-5" />;
      default:
        return null;
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "easy":
        return "text-green-600 bg-green-100";
      case "medium":
        return "text-yellow-600 bg-yellow-100";
      case "hard":
        return "text-red-600 bg-red-100";
      default:
        return "text-gray-600 bg-gray-100";
    }
  };

  const handleSubmit = async () => {
    if (!userAnswer.trim() || !question) return;

    setIsSubmitting(true);

    try {
      const evaluationRequest: EvaluationRequest = {
        questionId: question.id,
        questionTitle: question.title,
        questionCategory: question.category,
        questionDescription: question.description,
        userAnswer: userAnswer.trim(),
      };

      const result = await AIService.evaluateAnswer(evaluationRequest);
      setEvaluation(result);
    } catch (error) {
      console.error("Error evaluating answer:", error);
      setEvaluation({
        score: 0,
        feedback: "Error evaluating your answer. Please try again.",
        isCorrect: false,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-indigo-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading question...</p>
        </div>
      </div>
    );
  }

  if (!question) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Question not found
          </h1>
          <button
            onClick={() => navigate("/questions")}
            className="text-indigo-600 hover:text-indigo-500"
          >
            ← Back to Questions
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={() => navigate("/questions")}
            className="flex items-center text-gray-600 hover:text-gray-900"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            Back to Questions
          </button>

          <div className="flex items-center space-x-4">
            <div className="flex items-center gap-2">
              {getCategoryIcon(question.category)}
              <span className="text-sm font-medium text-gray-600 capitalize">
                {question.category.replace("-", " ")}
              </span>
            </div>
            <span
              className={`px-3 py-1 rounded-full text-sm font-medium ${getDifficultyColor(
                question.difficulty
              )}`}
            >
              {question.difficulty}
            </span>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Problem Description */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">
              {question.title}
            </h1>

            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Problem Description
              </h3>
              <p className="text-gray-700 leading-relaxed">
                {question.description}
              </p>
            </div>

            {question.category === "class-design" && (
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Requirements
                </h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  <li>Design the main classes and their relationships</li>
                  <li>Implement proper encapsulation and abstraction</li>
                  <li>Consider scalability and maintainability</li>
                  <li>Include necessary methods and properties</li>
                </ul>
              </div>
            )}

            {question.category === "debugging" && (
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Buggy Code
                </h3>
                <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm overflow-x-auto">
                  <pre>{`// React Component with Memory Leak
import React, { useState, useEffect } from 'react';

const ProblematicComponent = () => {
  const [data, setData] = useState(null);
  
  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch('/api/data');
      const result = await response.json();
      setData(result);
    };
    
    fetchData();
  }, []); // Missing dependency array
    
  return (
    <div>
      {data && <div>{data.message}</div>}
    </div>
  );
};`}</pre>
                </div>
              </div>
            )}

            {question.category === "prompt-engineering" && (
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Poor Prompt
                </h3>
                <div className="bg-red-50 border border-red-200 p-4 rounded-lg">
                  <p className="text-red-800 italic">
                    "Review this code and tell me what's wrong with it."
                  </p>
                </div>
                <p className="text-sm text-gray-600 mt-2">
                  Rewrite this prompt to be more specific and get better results
                  from an AI code reviewer.
                </p>
              </div>
            )}

            <div className="flex flex-wrap gap-2">
              {question.tags.map((tag, index) => (
                <span
                  key={index}
                  className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-md"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Solution Area */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Your Solution
            </h3>

            <textarea
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              placeholder={
                question.category === "class-design"
                  ? "Write your class design here..."
                  : question.category === "debugging"
                  ? "Write your fixed code here..."
                  : "Write your improved prompt here..."
              }
              className="w-full h-64 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 font-mono text-sm resize-none"
            />

            <div className="mt-4 flex justify-between items-center">
              <div className="text-sm text-gray-500">
                {userAnswer.length} characters
              </div>

              <button
                onClick={handleSubmit}
                disabled={!userAnswer.trim() || isSubmitting}
                className="flex items-center px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Evaluating...
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4 mr-2" />
                    Submit Solution
                  </>
                )}
              </button>
            </div>

            {/* Evaluation Results */}
            {evaluation && (
              <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-2">
                  Evaluation Results
                </h4>

                {question.category === "debugging" &&
                  evaluation.isCorrect !== undefined && (
                    <div className="flex items-center mb-2">
                      {evaluation.isCorrect ? (
                        <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                      ) : (
                        <XCircle className="h-5 w-5 text-red-500 mr-2" />
                      )}
                      <span
                        className={
                          evaluation.isCorrect
                            ? "text-green-700"
                            : "text-red-700"
                        }
                      >
                        {evaluation.isCorrect ? "Correct!" : "Incorrect"}
                      </span>
                    </div>
                  )}

                {evaluation.score && (
                  <div className="mb-2">
                    <span className="text-sm text-gray-600">Score: </span>
                    <span className="font-semibold text-indigo-600">
                      {evaluation.score}/100
                    </span>
                  </div>
                )}

                {evaluation.feedback && (
                  <div>
                    <span className="text-sm text-gray-600">Feedback: </span>
                    <p className="text-sm text-gray-700 mt-1">
                      {evaluation.feedback}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuestionPage;
