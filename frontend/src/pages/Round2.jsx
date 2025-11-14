import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { roundsAPI } from "../services/api";
import { useAuth } from "../context/AuthContext";
import RoundResultModal from "../components/RoundResultModal";

const Round2 = () => {
  const { user, team, refreshUser } = useAuth();
  const navigate = useNavigate();
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [answers, setAnswers] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedQuestions, setSubmittedQuestions] = useState(new Set());
  const [showResult, setShowResult] = useState(false);
  const [result, setResult] = useState(null);

  useEffect(() => {
    // Check if user is qualified for Round 2
    if (team && !team.round1_qualified) {
      alert("You must qualify Round 1 first!");
      navigate("/dashboard");
      return;
    }
    fetchQuestions();
    fetchSubmissions();
  }, [team]);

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

  const fetchSubmissions = async () => {
    try {
      const response = await roundsAPI.getSubmissions(2);
      const submitted = new Set(
        response.data.submissions.map((s) => s.question_id)
      );
      setSubmittedQuestions(submitted);
    } catch (err) {
      console.error("Error fetching submissions:", err);
    }
  };

  const checkAndShowResults = async () => {
    try {
      const response = await roundsAPI.getResults(2);
      if (response.data.result) {
        setResult(response.data.result);
        setShowResult(true);
        // Refresh user data to get updated qualification status
        if (refreshUser) {
          await refreshUser();
        }
      }
    } catch (err) {
      console.error("Results not available yet:", err);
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

      if (!answer || !answer.trim()) {
        alert("Please provide an answer");
        setSubmitting(false);
        return;
      }

      // Find the question to check its type
      const question = questions.find(q => q.id === questionId);
      
      if (question.question_type === 'mcq') {
        // Submit MCQ answer
        await roundsAPI.submitAnswer(2, {
          question_id: questionId,
          selected_option: answer,
        });
      } else {
        // Submit coding answer
        await roundsAPI.submitAnswer(2, {
          question_id: questionId,
          code: answer,
          language: "python",
        });
      }

      alert("Answer submitted successfully!");

      // Add to submitted questions
      setSubmittedQuestions((prev) => new Set([...prev, questionId]));

      // Check if all questions are submitted
      if (submittedQuestions.size + 1 >= questions.length) {
        // Wait a moment for backend to calculate results
        setTimeout(async () => {
          await checkAndShowResults();
        }, 1000);
      }
    } catch (err) {
      alert(err.response?.data?.error || "Failed to submit code");
      console.error("Submit error:", err);
    } finally {
      setSubmitting(false);
    }
  };

  const handleNextRound = async () => {
    // Refresh user data to ensure latest qualification status
    if (refreshUser) {
      await refreshUser();
    }
    setShowResult(false);
    navigate("/round3");
  };

  const handleCloseResult = async () => {
    // Refresh user data when closing modal
    if (refreshUser) {
      await refreshUser();
    }
    setShowResult(false);
    navigate("/dashboard");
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
      <h1 className="text-4xl font-bold mb-8">Round 2: AI/ML Challenge</h1>

      {team && (
        <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg mb-6">
          <p className="text-blue-800">
            <strong>Team:</strong> {team.team_name} |{" "}
            <strong>Round 1 Qualified</strong> ✓
          </p>
          <p className="text-sm text-blue-600 mt-1">
            Questions Completed: {submittedQuestions.size} / {questions.length}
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
          {questions.map((question, index) => {
            const isSubmitted = submittedQuestions.has(question.id);

            return (
              <div
                key={question.id}
                className={`bg-white p-6 rounded-lg shadow-md ${
                  isSubmitted ? "border-2 border-green-500" : ""
                }`}
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-bold">
                    Problem {index + 1}: {question.title}
                    {isSubmitted && (
                      <span className="ml-2 text-green-600">✓ Submitted</span>
                    )}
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
                    {question.question_type === 'mcq' ? 'MULTIPLE CHOICE' : 'CODING CHALLENGE'}
                  </span>
                </div>

                <div className="prose max-w-none mb-6">
                  <h4 className="text-lg font-semibold mb-2">
                    {question.question_type === 'mcq' ? 'Question:' : 'Problem Description:'}
                  </h4>
                  <p className="text-gray-700 whitespace-pre-wrap">
                    {question.description}
                  </p>
                </div>

                {/* MCQ Options */}
                {question.question_type === 'mcq' && (
                  <div className="space-y-3 mb-6">
                    {['a', 'b', 'c', 'd'].map((option) => (
                      <label
                        key={option}
                        className={`flex items-start p-4 border-2 rounded-lg cursor-pointer transition-all ${
                          answers[question.id] === option
                            ? 'border-primary-500 bg-primary-50'
                            : 'border-gray-200 hover:border-primary-300'
                        } ${isSubmitted ? 'cursor-not-allowed opacity-70' : ''}`}
                      >
                        <input
                          type="radio"
                          name={`question-${question.id}`}
                          value={option}
                          checked={answers[question.id] === option}
                          onChange={(e) =>
                            handleAnswerChange(question.id, e.target.value)
                          }
                          disabled={isSubmitted}
                          className="mt-1 mr-3"
                        />
                        <div className="flex-1">
                          <span className="font-semibold text-gray-700">
                            {option.toUpperCase()}.
                          </span>{' '}
                          <span className="text-gray-800">
                            {question[`option_${option}`]}
                          </span>
                        </div>
                      </label>
                    ))}
                  </div>
                )}

                {/* Coding Question - Sample Input/Output */}
                {question.question_type === 'coding' && question.sample_input && (
                  <div className="mb-4">
                    <p className="font-semibold mb-2 text-gray-700">
                      Sample Input:
                    </p>
                    <pre className="bg-gray-800 text-green-400 p-4 rounded font-mono text-sm overflow-x-auto">
                      {question.sample_input}
                    </pre>
                  </div>
                )}

                {question.question_type === 'coding' && question.sample_output && (
                  <div className="mb-4">
                    <p className="font-semibold mb-2 text-gray-700">
                      Expected Output:
                    </p>
                    <pre className="bg-gray-800 text-green-400 p-4 rounded font-mono text-sm overflow-x-auto">
                      {question.sample_output}
                    </pre>
                  </div>
                )}

                {/* Code Editor for Coding Questions */}
                {question.question_type === 'coding' && (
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
                      disabled={isSubmitted}
                    />
                  </div>
                )}

                <div className="mt-4 flex gap-4 items-center">
                  <button
                    onClick={() => handleSubmit(question.id)}
                    disabled={
                      submitting || !answers[question.id] || isSubmitted
                    }
                    className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-3 rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitted
                      ? "Submitted ✓"
                      : submitting
                      ? "Submitting..."
                      : "Submit Solution"}
                  </button>
                  {!isSubmitted && (
                    <button
                      onClick={() => handleAnswerChange(question.id, "")}
                      className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-6 py-3 rounded-lg font-semibold"
                    >
                      Clear Code
                    </button>
                  )}
                </div>
              </div>
            );
          })}

          {/* Summary Section */}
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-6 rounded-lg">
            <h3 className="text-2xl font-bold mb-2">Round 2 Summary</h3>
            <p className="text-lg">
              Total Points Available:{" "}
              {questions.reduce((sum, q) => sum + q.points, 0)}
            </p>
            <p className="text-sm mt-2 opacity-90">
              Solve all problems to complete Round 2 and qualify for the offline
              hackathon!
            </p>
          </div>
        </div>
      )}

      {/* Result Modal */}
      {showResult && result && (
        <RoundResultModal
          result={result}
          roundNumber={2}
          onClose={handleCloseResult}
          onNextRound={handleNextRound}
          isRejected={team && !team.round2_qualified && result.completed_at}
        />
      )}
    </div>
  );
};

export default Round2;
