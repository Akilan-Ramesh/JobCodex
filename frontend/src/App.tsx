import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  useParams,
} from "react-router-dom";
import { Editor } from "@monaco-editor/react";
import { QuestionService } from "./services/questionService";
import { GeminiService } from "./services/openaiService";
import type { Question } from "./lib/supabase";
import type { EvaluationResponse } from "./services/openaiService";
import "./App.css";

// Home Page Component
function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            {/* Main Heading */}
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Welcome to <span className="text-green-600">JobCodex</span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              The platform that prepares developers for{" "}
              <span className="text-green-600 font-semibold">
                real-world job challenges
              </span>
              . Master the skills you'll actually use on the job.
            </p>

            {/* CTA Button */}
            <Link to="/problems">
              <button className="inline-flex items-center px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-medium text-lg rounded-md transition-colors duration-200">
                Explore Problems
                <svg
                  className="ml-2 w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 7l5 5m0 0l-5 5m5-5H6"
                  />
                </svg>
              </button>
            </Link>
          </div>

          {/* Feature Cards */}
          <div className="mt-16 grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {/* Class Design Card */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow duration-200">
              <div className="text-center">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-6 h-6 text-green-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  Class Design
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Design systems and architectures that mirror real-world
                  applications. Build scalable solutions from scratch.
                </p>
              </div>
            </div>

            {/* Debugging Card */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow duration-200">
              <div className="text-center">
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-6 h-6 text-red-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  Debugging
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Find and fix bugs in production code. Develop the critical
                  debugging skills every developer needs.
                </p>
              </div>
            </div>

            {/* Prompt Engineering Card */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow duration-200">
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-6 h-6 text-blue-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  Prompt Engineering
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Master the art of communicating with AI. Write prompts that
                  get the results you need.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Problem Card Component
function ProblemCard({ problem }: { problem: Question }) {
  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Class Design":
        return "bg-green-100 text-green-800";
      case "Debugging":
        return "bg-red-100 text-red-800";
      case "Prompt Engineering":
        return "bg-blue-100 text-blue-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <Link to={`/question/${problem.question_number}`}>
      <div className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow duration-200 cursor-pointer">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <span className="text-sm font-medium text-gray-500">
              #{problem.question_number}
            </span>
            <h3 className="text-lg font-medium text-gray-900">
              {problem.problem_name}
            </h3>
          </div>
          <span
            className={`px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(
              problem.category
            )}`}
          >
            {problem.category}
          </span>
        </div>
      </div>
    </Link>
  );
}

// Problems Page Component
function ProblemsPage() {
  const [searchTerm, setSearchTerm] = React.useState("");
  const [selectedCategory, setSelectedCategory] = React.useState("All");
  const [problems, setProblems] = React.useState<Question[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);
  const [categories, setCategories] = React.useState<string[]>(["All"]);

  // Fetch problems from Supabase
  React.useEffect(() => {
    const fetchProblems = async () => {
      try {
        setLoading(true);
        setError(null);

        const filters = {
          category: selectedCategory as any,
          searchTerm: searchTerm || undefined,
        };

        const [questionsData, categoriesData] = await Promise.all([
          QuestionService.getQuestions(filters),
          QuestionService.getCategories(),
        ]);

        setProblems(questionsData);
        setCategories(categoriesData);
      } catch (err) {
        console.error("Error fetching problems:", err);

        // Fallback to mock data when Supabase fails
        console.log("Falling back to mock data due to Supabase error");
        setProblems([
          {
            id: 1,
            category: "Class Design",
            question_number: 1,
            problem_name: "Design a Basketball Conference System",
            date_created: "2024-01-15",
            problem_statement: "Consider a basketball conference...",
            starter_code: "",
          },
          {
            id: 2,
            category: "Debugging",
            question_number: 2,
            problem_name: "Fix Memory Leak in React Component",
            date_created: "2024-01-16",
            problem_statement: "A React component is causing memory leaks...",
            starter_code:
              "import React, { useState, useEffect } from 'react';...",
          },
          {
            id: 3,
            category: "Prompt Engineering",
            question_number: 3,
            problem_name: "Improve AI Prompt for Code Generation",
            date_created: "2024-01-17",
            problem_statement: "Your Python FastAPI microservice...",
            starter_code: "",
          },
        ]);
        setCategories([
          "All",
          "Class Design",
          "Debugging",
          "Prompt Engineering",
        ]);
        setError(
          "Using mock data - please check your Supabase API key configuration."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProblems();
  }, [searchTerm, selectedCategory]);

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <Link
            to="/"
            className="text-green-600 hover:text-green-700 font-medium mb-4 inline-block"
          >
            ← Back to Home
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">Problems</h1>
          <p className="text-gray-600 mt-2">
            Practice real-world coding challenges
          </p>
        </div>

        {/* Search and Filter */}
        <div className="mb-8 space-y-4">
          {/* Search Bar */}
          <div className="relative">
            <input
              type="text"
              placeholder="Search problems..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500"
            />
            <svg
              className="absolute right-3 top-2.5 h-5 w-5 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                  selectedCategory === category
                    ? "bg-green-600 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Problems List */}
        <div className="space-y-3">
          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div>
              <p className="text-gray-500 mt-4">Loading problems...</p>
            </div>
          ) : error ? (
            <div className="text-center py-12">
              <p className="text-red-500">{error}</p>
              <button
                onClick={() => window.location.reload()}
                className="mt-4 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
              >
                Retry
              </button>
            </div>
          ) : problems.length > 0 ? (
            problems.map((problem) => (
              <ProblemCard key={problem.id} problem={problem} />
            ))
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500">
                No problems found matching your criteria.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Question Page Component
function QuestionPage() {
  const { questionNumber } = useParams<{ questionNumber: string }>();
  const [question, setQuestion] = React.useState<Question | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);
  const [code, setCode] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);
  const [evaluation, setEvaluation] = React.useState<EvaluationResponse | null>(
    null
  );
  const [showEvaluation, setShowEvaluation] = React.useState(false);

  React.useEffect(() => {
    const fetchQuestion = async () => {
      if (!questionNumber) return;

      try {
        setLoading(true);
        setError(null);
        const questionData = await QuestionService.getQuestionByNumber(
          parseInt(questionNumber)
        );
        setQuestion(questionData);

        // Set default code based on category
        if (questionData) {
          if (questionData.category === "Debugging") {
            // For debugging, use the starter_code (buggy code)
            setCode(questionData.starter_code || "");
          } else if (questionData.category === "Class Design") {
            // For class design, use starter_code if available, otherwise default template
            setCode(
              questionData.starter_code ||
                "# Write your Python solution here\n# Use proper Python syntax and indentation\n\n"
            );
          }
          // For prompt engineering, starter_code will be empty, so code remains empty
        }
      } catch (err) {
        console.error("Error fetching question:", err);
        setError("Failed to load question. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchQuestion();
  }, [questionNumber]);

  const handleSubmit = async () => {
    if (!question || !code.trim()) {
      alert("Please write your solution before submitting.");
      return;
    }

    try {
      setSubmitting(true);
      setError(null);
      setShowEvaluation(false);

      const evaluationRequest = {
        category: question.category,
        problemStatement: question.problem_statement,
        userSolution: code,
        prompt: GeminiService.getEvaluationPrompt(question.category),
      };

      const result = await GeminiService.evaluateSolution(evaluationRequest);
      setEvaluation(result);
      setShowEvaluation(true);
    } catch (err) {
      console.error("Error submitting solution:", err);
      setError("Failed to submit solution. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const getLanguageForCategory = (category: string) => {
    switch (category) {
      case "Class Design":
      case "Debugging":
        return "Python";
      case "Prompt Engineering":
        return "Text";
      default:
        return "Text";
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Class Design":
        return "bg-green-100 text-green-800";
      case "Debugging":
        return "bg-red-100 text-red-800";
      case "Prompt Engineering":
        return "bg-blue-100 text-blue-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div>
          <p className="text-gray-500 mt-4">Loading question...</p>
        </div>
      </div>
    );
  }

  if (error || !question) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-500 mb-4">{error || "Question not found"}</p>
          <Link to="/problems" className="text-green-600 hover:text-green-700">
            ← Back to Problems
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link to="/problems" className="text-gray-600 hover:text-gray-800">
              ← Back to Problems
            </Link>
            <div className="flex items-center space-x-2">
              <span className="text-sm font-medium text-gray-500">
                #{question.question_number}
              </span>
              <h1 className="text-lg font-semibold text-gray-900">
                {question.problem_name}
              </h1>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <span
              className={`px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(
                question.category
              )}`}
            >
              {question.category}
            </span>
            <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium">
              {getLanguageForCategory(question.category)}
            </span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex h-[calc(100vh-73px)]">
        {/* Problem Statement - Left Side */}
        <div className="w-1/2 bg-white border-r border-gray-200 overflow-y-auto">
          <div className="p-6">
            <div className="prose max-w-none">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Problem Statement
              </h2>
              <div className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                {question.problem_statement}
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Split into Code Editor and Feedback */}
        <div className="w-1/2 bg-white flex flex-col">
          {/* Code Editor Section - Top Half */}
          <div className="flex-1 flex flex-col">
            <div className="border-b border-gray-200 px-4 py-2">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-medium text-gray-900">
                  {question.category === "Debugging"
                    ? "Buggy Code - Fix the Issues"
                    : `${getLanguageForCategory(question.category)} Solution`}
                </h3>
                <button
                  onClick={handleSubmit}
                  disabled={submitting || !code.trim()}
                  className="px-4 py-2 bg-green-600 text-white text-sm font-medium rounded hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                  {submitting ? "Evaluating..." : "Submit"}
                </button>
              </div>
            </div>

            <div className="flex-1">
              {question.category === "Prompt Engineering" ? (
                <div className="p-4 h-full">
                  <textarea
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    placeholder="Write your improved prompt here..."
                    className="w-full h-full p-4 border border-gray-300 rounded-md font-mono text-sm resize-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
                  />
                </div>
              ) : (
                <Editor
                  height="100%"
                  defaultLanguage="python"
                  language="python"
                  value={code}
                  onChange={(value) => setCode(value || "")}
                  theme="vs-light"
                  options={{
                    minimap: { enabled: false },
                    fontSize: 14,
                    lineNumbers: "on",
                    roundedSelection: false,
                    scrollBeyondLastLine: false,
                    automaticLayout: true,
                    tabSize: 4,
                    insertSpaces: true,
                    wordWrap: "on",
                    padding: { top: 16, bottom: 16 },
                  }}
                />
              )}
            </div>
          </div>

          {/* Feedback Section - Bottom Half */}
          <div className="border-t border-gray-200 bg-gray-50 flex-1 flex flex-col">
            <div className="px-4 py-3 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-medium text-gray-900">
                  Evaluation Results
                </h3>
                {evaluation && (
                  <button
                    onClick={() => setShowEvaluation(!showEvaluation)}
                    className="text-sm text-gray-500 hover:text-gray-700"
                  >
                    {showEvaluation ? "Hide" : "Show"} Results
                  </button>
                )}
              </div>
            </div>

            <div className="flex-1 overflow-y-auto">
              {!evaluation ? (
                <div className="p-6 text-center text-gray-500">
                  <div className="mb-4">
                    <svg
                      className="mx-auto h-12 w-12 text-gray-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <p className="text-sm">
                    Submit your solution to see AI evaluation
                  </p>
                </div>
              ) : showEvaluation ? (
                <div className="p-4 space-y-4">
                  {/* Score and Correctness */}
                  <div className="flex items-center space-x-6">
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-medium text-gray-700">
                        Score:
                      </span>
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-bold ${
                          evaluation.score >= 80
                            ? "bg-green-100 text-green-800"
                            : evaluation.score >= 60
                            ? "bg-yellow-100 text-yellow-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {evaluation.score}/100
                      </span>
                    </div>

                    {evaluation.isCorrect !== undefined && (
                      <div className="flex items-center space-x-2">
                        <span className="text-sm font-medium text-gray-700">
                          Correct:
                        </span>
                        <span
                          className={`px-3 py-1 rounded-full text-sm font-bold ${
                            evaluation.isCorrect
                              ? "bg-green-100 text-green-800"
                              : "bg-red-100 text-red-800"
                          }`}
                        >
                          {evaluation.isCorrect ? "Yes" : "No"}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Combined Feedback */}
                  <div className="flex-1">
                    <h4 className="text-sm font-semibold text-gray-800 mb-3 flex items-center">
                      <svg
                        className="w-4 h-4 mr-2 text-blue-500"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      Feedback
                    </h4>
                    <div className="text-sm text-gray-700 h-full overflow-y-auto whitespace-pre-wrap leading-relaxed bg-gray-50 rounded-lg p-4 border-l-4 border-blue-200">
                      {evaluation.feedback}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-6 text-center text-gray-500">
                  <p className="text-sm">
                    Results are hidden. Click "Show Results" to view evaluation.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Main App Component
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/problems" element={<ProblemsPage />} />
        <Route path="/question/:questionNumber" element={<QuestionPage />} />
      </Routes>
    </Router>
  );
}

export default App;
