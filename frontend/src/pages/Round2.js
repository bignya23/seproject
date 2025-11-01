import React, { useState, useEffect } from "react";
import { roundsAPI } from "../services/api";
import { useAuth } from "../context/AuthContext";

const Round2 = () => {
  const { user, team } = useAuth();
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [answers, setAnswers] = useState({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchQuestions();
  }, []);

  const fetchQuestions = async () => {
    try {
      setLoading(true);
      const response = await roundsAPI.getQuestions(2);
      setQuestions(response.data.questions);
      setError("");
    } catch (err) {
      setError(err.response?.data?.error || "Failed to load questions");
      console.error("Error fetching questions:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleAnswerChange = (questionId, value) => {
    setAnswers({
      ...answers,
      [questionId]: value,
    });
  };

  const handleSubmit = async (questionId) => {
    try {
      setSubmitting(true);
      const code = answers[questionId];

      if (!code || !code.trim()) {
        alert("Please write your code");
        setSubmitting(false);
        return;
      }

      await roundsAPI.submitAnswer(2, {
        question_id: questionId,
        code: code,
        language: "python",
      });

      alert("Code submitted successfully!");
    } catch (err) {
      alert(err.response?.data?.error || "Failed to submit code");
      console.error("Submit error:", err);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8">Round 2: Coding Challenge</h1>
        <div className="bg-white p-8 rounded-lg shadow-md text-center">
          <p className="text-lg">Loading questions...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8">Round 2: Coding Challenge</h1>
        <div className="bg-red-50 border border-red-200 p-6 rounded-lg">
          <p className="text-red-600">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Round 2: Coding Challenge</h1>

      {team && (
        <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg mb-6">
          <p className="text-blue-800">
            <strong>Team:</strong> {team.team_name} |{" "}
            <strong>Round 1 Qualified</strong> ✓
          </p>
        </div>
      )}

      {questions.length === 0 ? (
        <div className="bg-yellow-50 border border-yellow-200 p-6 rounded-lg">
          <p className="text-yellow-800">
            No questions available yet. Please check back later.
          </p>
        </div>
      ) : (
        <div className="space-y-8">
          {questions.map((question, index) => (
            <div
              key={question.id}
              className="bg-white p-6 rounded-lg shadow-md"
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-2xl font-bold">
                  Problem {index + 1}: {question.title}
                </h3>
                <span className="bg-orange-100 text-orange-800 px-4 py-2 rounded text-lg font-bold">
                  {question.points} points
                </span>
              </div>

              <div className="mb-4">
                <span className="inline-block bg-purple-100 text-purple-800 px-3 py-1 rounded text-sm mr-2">
                  {question.difficulty.toUpperCase()}
                </span>
                <span className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded text-sm">
                  CODING CHALLENGE
                </span>
              </div>

              <div className="prose max-w-none mb-6">
                <h4 className="text-lg font-semibold mb-2">
                  Problem Description:
                </h4>
                <p className="text-gray-700 whitespace-pre-wrap">
                  {question.description}
                </p>
              </div>

              {question.sample_input && (
                <div className="mb-4">
                  <p className="font-semibold mb-2 text-gray-700">
                    Sample Input:
                  </p>
                  <pre className="bg-gray-800 text-green-400 p-4 rounded font-mono text-sm overflow-x-auto">
                    {question.sample_input}
                  </pre>
                </div>
              )}

              {question.sample_output && (
                <div className="mb-4">
                  <p className="font-semibold mb-2 text-gray-700">
                    Expected Output:
                  </p>
                  <pre className="bg-gray-800 text-green-400 p-4 rounded font-mono text-sm overflow-x-auto">
                    {question.sample_output}
                  </pre>
                </div>
              )}

              <div className="mt-6">
                <label className="block font-semibold mb-3 text-lg">
                  Your Solution (Python):
                </label>
                <textarea
                  rows="15"
                  className="w-full p-4 border-2 border-gray-300 rounded font-mono text-sm bg-gray-50 focus:border-primary-500 focus:outline-none"
                  placeholder="# Write your Python code here...

def solution():
    # Your code here
    pass

# Read input and call your solution
"
                  value={answers[question.id] || ""}
                  onChange={(e) =>
                    handleAnswerChange(question.id, e.target.value)
                  }
                  style={{ fontFamily: "Monaco, Consolas, monospace" }}
                />
                <p className="text-sm text-gray-600 mt-2">
                  💡 Tip: Test your code locally before submitting. Make sure it
                  handles the sample input correctly.
                </p>
              </div>

              <div className="flex gap-4 mt-6">
                <button
                  onClick={() => handleSubmit(question.id)}
                  disabled={submitting || !answers[question.id]}
                  className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed transition"
                >
                  {submitting ? "Submitting..." : "Submit Solution"}
                </button>
                <button
                  onClick={() => handleAnswerChange(question.id, "")}
                  className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-lg font-semibold transition"
                >
                  Clear Code
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="mt-8 bg-yellow-50 border border-yellow-200 p-6 rounded-lg">
        <h3 className="text-lg font-bold mb-2">📌 Important Notes:</h3>
        <ul className="list-disc list-inside space-y-2 text-gray-700">
          <li>All problems must be solved in Python</li>
          <li>Read input from stdin and write output to stdout</li>
          <li>Test your code with the sample inputs before submitting</li>
          <li>
            You can submit multiple times - latest submission will be considered
          </li>
          <li>
            Total Points: {questions.reduce((sum, q) => sum + q.points, 0)}
          </li>
          <li>
            Passing Score:{" "}
            {questions.reduce((sum, q) => sum + q.points, 0) * 0.5} points (50%)
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Round2;
