import React from "react";
import "./App.css";

function App() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Welcome to JobCodex
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          The platform that prepares developers for real-world job challenges.
        </p>
        <div className="bg-white rounded-lg shadow-lg p-8 max-w-md mx-auto">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            Test Page
          </h2>
          <p className="text-gray-600 mb-6">
            If you can see this, the React app is working correctly!
          </p>
          <button className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700">
            Test Button
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
