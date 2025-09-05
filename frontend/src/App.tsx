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
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-blue-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">JC</span>
              </div>
              <span className="text-xl font-bold text-gray-900">JobCodex</span>
            </div>
            <Link
              to="/problems"
              className="bg-gradient-to-r from-green-600 to-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:from-green-700 hover:to-blue-700 transition-all duration-200 shadow-md hover:shadow-lg"
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-green-100 text-green-800 text-sm font-medium mb-8">
            <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
            New Platform for Real-World Coding Skills
          </div>

          <h1 className="text-6xl font-bold text-gray-900 mb-6 tracking-tight">
            Master{" "}
            <span className="bg-gradient-to-r from-green-600 via-blue-600 to-purple-600 bg-clip-text text-transparent">
              Job-Ready
            </span>{" "}
            Skills
          </h1>

          <p className="text-xl text-gray-600 mb-12 max-w-4xl mx-auto leading-relaxed">
            Practice the skills that actually matter in software development.
            Solve real-world challenges in{" "}
            <span className="font-semibold text-green-600 bg-green-50 px-2 py-1 rounded">
              Class Design
            </span>
            ,{" "}
            <span className="font-semibold text-blue-600 bg-blue-50 px-2 py-1 rounded">
              Debugging
            </span>
            , and{" "}
            <span className="font-semibold text-purple-600 bg-purple-50 px-2 py-1 rounded">
              Prompt Engineering
            </span>{" "}
            with AI-powered feedback.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              to="/problems"
              className="group bg-gradient-to-r from-green-600 to-blue-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:from-green-700 hover:to-blue-700 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1"
            >
              <span className="flex items-center">
                Start Practicing
                <svg
                  className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform"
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
              </span>
            </Link>
            <div className="text-sm text-gray-500">
              <span className="font-medium">Free</span> • No signup required
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-8 border border-gray-200 hover:shadow-lg transition-all duration-300 group">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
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
                  d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">
              Class Design
            </h3>
            <p className="text-gray-600">
              Design robust object-oriented systems with proper inheritance,
              encapsulation, and design patterns.
            </p>
          </div>

          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-8 border border-gray-200 hover:shadow-lg transition-all duration-300 group">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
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
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">
              Debugging
            </h3>
            <p className="text-gray-600">
              Find and fix bugs in real codebases. Learn to debug efficiently
              with industry-standard practices.
            </p>
          </div>

          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-8 border border-gray-200 hover:shadow-lg transition-all duration-300 group">
            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
              <svg
                className="w-6 h-6 text-purple-600"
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
            <p className="text-gray-600">
              Master the art of crafting effective prompts for AI systems and
              natural language processing.
            </p>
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
      <div className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-xl p-6 hover:shadow-lg hover:border-gray-300 transition-all duration-300 cursor-pointer group">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-8 h-8 bg-gradient-to-r from-gray-100 to-gray-200 rounded-lg flex items-center justify-center group-hover:from-green-100 group-hover:to-blue-100 transition-all duration-300">
              <span className="text-sm font-bold text-gray-600 group-hover:text-green-600">
                #{problem.question_number}
              </span>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 group-hover:text-green-600 transition-colors duration-300">
                {problem.problem_name}
              </h3>
              <p className="text-sm text-gray-500 mt-1">
                {problem.date_created}
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <span
              className={`px-4 py-2 rounded-full text-xs font-semibold ${getCategoryColor(
                problem.category
              )} group-hover:scale-105 transition-transform duration-300`}
            >
              {problem.category}
            </span>
            <svg
              className="w-5 h-5 text-gray-400 group-hover:text-green-500 group-hover:translate-x-1 transition-all duration-300"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </div>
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
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2">
              <Link
                to="/"
                className="flex items-center space-x-2 hover:opacity-80 transition-opacity"
              >
                <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-blue-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">JC</span>
                </div>
                <span className="text-xl font-bold text-gray-900">
                  JobCodex
                </span>
              </Link>
            </div>
            <Link
              to="/"
              className="text-gray-600 hover:text-gray-900 font-medium flex items-center"
            >
              <svg
                className="w-4 h-4 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 19l-7-7m0 0l7-7m-7 7h18"
                />
              </svg>
              Back to Home
            </Link>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Practice Problems
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Master real-world coding skills with hands-on challenges and
            AI-powered feedback
          </p>
        </div>

        {/* Search and Filter */}
        <div className="mb-12">
          {/* Search Bar */}
          <div className="relative max-w-2xl mx-auto mb-8">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <svg
                className="h-5 w-5 text-gray-400"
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
            <input
              type="text"
              placeholder="Search problems by name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-white/80 backdrop-blur-sm border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 text-lg shadow-sm"
            />
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-300 ${
                  selectedCategory === category
                    ? "bg-gradient-to-r from-green-600 to-blue-600 text-white shadow-lg transform scale-105"
                    : "bg-white/80 backdrop-blur-sm text-gray-700 hover:bg-white hover:shadow-md border border-gray-200"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Problems List */}
        <div className="space-y-4">
          {loading ? (
            <div className="text-center py-16">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-gray-200 border-t-green-600"></div>
              <p className="text-gray-500 mt-6 text-lg">Loading problems...</p>
            </div>
          ) : error ? (
            <div className="text-center py-16">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-8 h-8 text-red-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"
                  />
                </svg>
              </div>
              <p className="text-red-600 text-lg mb-4">{error}</p>
              <button
                onClick={() => window.location.reload()}
                className="px-6 py-3 bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-xl hover:from-green-700 hover:to-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Try Again
              </button>
            </div>
          ) : problems.length > 0 ? (
            <div className="grid gap-4">
              {problems.map((problem) => (
                <ProblemCard key={problem.id} problem={problem} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-8 h-8 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.34 0-4.29-1.009-5.824-2.709"
                  />
                </svg>
              </div>
              <p className="text-gray-500 text-lg">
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
