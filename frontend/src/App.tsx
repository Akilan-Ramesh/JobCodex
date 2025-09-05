import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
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
function ProblemCard({ problem }: { problem: any }) {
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
    <div className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow duration-200">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <span className="text-sm font-medium text-gray-500">
            #{problem.number}
          </span>
          <h3 className="text-lg font-medium text-gray-900">{problem.name}</h3>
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
  );
}

// Problems Page Component
function ProblemsPage() {
  const [searchTerm, setSearchTerm] = React.useState("");
  const [selectedCategory, setSelectedCategory] = React.useState("All");

  // Mock data for problems
  const problems = [
    {
      number: 1,
      name: "Design a Basketball Conference System",
      category: "Class Design",
    },
    {
      number: 2,
      name: "Fix Memory Leak in React Component",
      category: "Debugging",
    },
    {
      number: 3,
      name: "Improve AI Prompt for Code Generation",
      category: "Prompt Engineering",
    },
    {
      number: 4,
      name: "Design a Parking Lot Management System",
      category: "Class Design",
    },
    {
      number: 5,
      name: "Debug Race Condition in Async Function",
      category: "Debugging",
    },
    {
      number: 6,
      name: "Write Better Prompt for Data Analysis",
      category: "Prompt Engineering",
    },
    {
      number: 7,
      name: "Design a Social Media Feed Algorithm",
      category: "Class Design",
    },
    {
      number: 8,
      name: "Fix Infinite Loop in Sorting Algorithm",
      category: "Debugging",
    },
    {
      number: 9,
      name: "Optimize Prompt for Image Generation",
      category: "Prompt Engineering",
    },
  ];

  const categories = ["All", "Class Design", "Debugging", "Prompt Engineering"];

  const filteredProblems = problems.filter((problem) => {
    const matchesSearch = problem.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" || problem.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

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
          {filteredProblems.length > 0 ? (
            filteredProblems.map((problem) => (
              <ProblemCard key={problem.number} problem={problem} />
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

// Main App Component
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/problems" element={<ProblemsPage />} />
      </Routes>
    </Router>
  );
}

export default App;
