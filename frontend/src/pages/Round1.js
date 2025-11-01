import React, { useState, useEffect } from "react";
import { roundsAPI } from "../services/api";
import { useAuth } from "../context/AuthContext";

const Round1 = () => {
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
      const response = await roundsAPI.getQuestions(1);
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
      const answer = answers[questionId];

      if (!answer) {
        alert("Please provide an answer");
        setSubmitting(false);
        return;
      }

      // Find the question to determine its type
      const question = questions.find((q) => q.id === questionId);

      let submitData = {
        question_id: questionId,
      };

      if (question.question_type === "mcq") {
        submitData.selected_option = answer;
      } else if (question.question_type === "coding") {
        submitData.code = answer;
        submitData.language = "python"; // Default to Python for now
      }

      await roundsAPI.submitAnswer(1, submitData);

      alert("Answer submitted successfully!");
    } catch (err) {
      alert(err.response?.data?.error || "Failed to submit answer");
      console.error("Submit error:", err);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8">Round 1: MCQ & Coding Test</h1>
        <div className="bg-white p-8 rounded-lg shadow-md text-center">
          <p className="text-lg">Loading questions...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8">Round 1: MCQ & Coding Test</h1>
        <div className="bg-red-50 border border-red-200 p-6 rounded-lg">
          <p className="text-red-600">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Round 1: MCQ & Coding Test</h1>

      {team && (
        <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg mb-6">
          <p className="text-blue-800">
            <strong>Team:</strong> {team.team_name} | <strong>Leader:</strong>{" "}
            {user?.full_name}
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
        <div className="space-y-6">
          {questions.map((question, index) => (
            <div
              key={question.id}
              className="bg-white p-6 rounded-lg shadow-md"
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold">
                  Question {index + 1}: {question.title}
                </h3>
                <span className="bg-primary-100 text-primary-800 px-3 py-1 rounded text-sm">
                  {question.points} points
                </span>
              </div>

              <p className="text-gray-700 mb-4 whitespace-pre-wrap">
                {question.description}
              </p>

              <div className="mb-4">
                <span className="inline-block bg-gray-100 px-3 py-1 rounded text-sm mr-2">
                  {question.question_type.toUpperCase()}
                </span>
                <span className="inline-block bg-gray-100 px-3 py-1 rounded text-sm">
                  {question.difficulty}
                </span>
              </div>

              {question.question_type === "mcq" ? (
                <div className="space-y-3">
                  {["a", "b", "c", "d"].map((option) => (
                    <label
                      key={option}
                      className="flex items-center p-3 border rounded hover:bg-gray-50 cursor-pointer"
                    >
                      <input
                        type="radio"
                        name={`question-${question.id}`}
                        value={option}
                        checked={answers[question.id] === option}
                        onChange={(e) =>
                          handleAnswerChange(question.id, e.target.value)
                        }
                        className="mr-3"
                      />
                      <span>
                        {option.toUpperCase()}. {question[`option_${option}`]}
                      </span>
                    </label>
                  ))}
                </div>
              ) : (
                <div>
                  {question.sample_input && (
                    <div className="mb-4">
                      <p className="font-semibold mb-2">Sample Input:</p>
                      <pre className="bg-gray-100 p-3 rounded">
                        {question.sample_input}
                      </pre>
                    </div>
                  )}
                  {question.sample_output && (
                    <div className="mb-4">
                      <p className="font-semibold mb-2">Sample Output:</p>
                      <pre className="bg-gray-100 p-3 rounded">
                        {question.sample_output}
                      </pre>
                    </div>
                  )}
                  <div>
                    <label className="block font-semibold mb-2">
                      Your Code:
                    </label>
                    <textarea
                      rows="10"
                      className="w-full p-3 border rounded font-mono text-sm"
                      placeholder="Write your code here..."
                      value={answers[question.id] || ""}
                      onChange={(e) =>
                        handleAnswerChange(question.id, e.target.value)
                      }
                    />
                  </div>
                </div>
              )}

              <button
                onClick={() => handleSubmit(question.id)}
                disabled={submitting || !answers[question.id]}
                className="mt-4 bg-primary-600 hover:bg-primary-700 text-white px-6 py-2 rounded disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {submitting ? "Submitting..." : "Submit Answer"}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Round1;
