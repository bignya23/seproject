import React, { useState, useEffect } from "react";
import { adminAPI } from "../../services/api";

const AdminQuestions = () => {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedRound, setSelectedRound] = useState("all");
  const [showForm, setShowForm] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState(null);
  
  const [formData, setFormData] = useState({
    round_number: 1,
    question_type: "mcq",
    title: "",
    description: "",
    difficulty: "medium",
    points: 10,
    option_a: "",
    option_b: "",
    option_c: "",
    option_d: "",
    correct_option: "a",
  });

  useEffect(() => {
    fetchQuestions();
  }, [selectedRound]);

  const fetchQuestions = async () => {
    try {
      setLoading(true);
      const params = selectedRound !== "all" ? { round: selectedRound } : {};
      const response = await adminAPI.getAllQuestions(params);
      setQuestions(response.data.questions || []);
      setError("");
    } catch (err) {
      setError(err.response?.data?.error || "Failed to fetch questions");
      console.error("Error fetching questions:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingQuestion) {
        await adminAPI.updateQuestion(editingQuestion.id, formData);
      } else {
        await adminAPI.createQuestion(formData);
      }
      setShowForm(false);
      setEditingQuestion(null);
      resetForm();
      fetchQuestions();
    } catch (err) {
      setError(err.response?.data?.error || "Failed to save question");
    }
  };

  const handleEdit = (question) => {
    setEditingQuestion(question);
    setFormData({
      round_number: question.round_number,
      question_type: question.question_type,
      title: question.title,
      description: question.description,
      difficulty: question.difficulty,
      points: question.points,
      option_a: question.option_a || "",
      option_b: question.option_b || "",
      option_c: question.option_c || "",
      option_d: question.option_d || "",
      correct_option: question.correct_option || "a",
    });
    setShowForm(true);
  };

  const handleDelete = async (questionId) => {
    if (!window.confirm("Are you sure you want to delete this question?")) {
      return;
    }
    try {
      await adminAPI.deleteQuestion(questionId);
      fetchQuestions();
    } catch (err) {
      setError(err.response?.data?.error || "Failed to delete question");
    }
  };

  const resetForm = () => {
    setFormData({
      round_number: 1,
      question_type: "mcq",
      title: "",
      description: "",
      difficulty: "medium",
      points: 10,
      option_a: "",
      option_b: "",
      option_c: "",
      option_d: "",
      correct_option: "a",
    });
  };

  const filteredQuestions = questions.filter((q) =>
    selectedRound === "all" ? true : q.round_number === parseInt(selectedRound)
  );

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-xl">Loading questions...</div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Question Management</h1>
        <button
          onClick={() => {
            setShowForm(!showForm);
            setEditingQuestion(null);
            resetForm();
          }}
          className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-2 rounded-lg"
        >
          {showForm ? "Cancel" : "+ Add Question"}
        </button>
      </div>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      {/* Question Form */}
      {showForm && (
        <div className="bg-white p-6 rounded-lg shadow-md mb-6">
          <h2 className="text-2xl font-bold mb-4">
            {editingQuestion ? "Edit Question" : "Add New Question"}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">
                  Round Number
                </label>
                <select
                  name="round_number"
                  value={formData.round_number}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary-500"
                  required
                >
                  <option value={1}>Round 1</option>
                  <option value={2}>Round 2</option>
                  <option value={3}>Round 3</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Question Type
                </label>
                <select
                  name="question_type"
                  value={formData.question_type}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary-500"
                  required
                >
                  <option value="mcq">MCQ</option>
                  <option value="coding">Coding</option>
                  <option value="aptitude">Aptitude</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Difficulty
                </label>
                <select
                  name="difficulty"
                  value={formData.difficulty}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary-500"
                >
                  <option value="easy">Easy</option>
                  <option value="medium">Medium</option>
                  <option value="hard">Hard</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Points</label>
              <input
                type="number"
                name="points"
                value={formData.points}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary-500"
                required
                min="1"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Title</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                Description
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary-500"
                rows="4"
                required
              />
            </div>

            {/* MCQ Options */}
            {(formData.question_type === "mcq" ||
              formData.question_type === "aptitude") && (
              <div className="space-y-3 border-t pt-4">
                <h3 className="font-semibold">Options</h3>
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Option A
                  </label>
                  <input
                    type="text"
                    name="option_a"
                    value={formData.option_a}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Option B
                  </label>
                  <input
                    type="text"
                    name="option_b"
                    value={formData.option_b}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Option C
                  </label>
                  <input
                    type="text"
                    name="option_c"
                    value={formData.option_c}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Option D
                  </label>
                  <input
                    type="text"
                    name="option_d"
                    value={formData.option_d}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Correct Option
                  </label>
                  <select
                    name="correct_option"
                    value={formData.correct_option}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary-500"
                    required
                  >
                    <option value="a">A</option>
                    <option value="b">B</option>
                    <option value="c">C</option>
                    <option value="d">D</option>
                  </select>
                </div>
              </div>
            )}

            <div className="flex gap-3 pt-4">
              <button
                type="submit"
                className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg"
              >
                {editingQuestion ? "Update Question" : "Create Question"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setEditingQuestion(null);
                  resetForm();
                }}
                className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-2 rounded-lg"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Filter */}
      <div className="mb-4">
        <label className="mr-2 font-medium">Filter by Round:</label>
        <select
          value={selectedRound}
          onChange={(e) => setSelectedRound(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary-500"
        >
          <option value="all">All Rounds</option>
          <option value="1">Round 1</option>
          <option value="2">Round 2</option>
          <option value="3">Round 3</option>
        </select>
      </div>

      {/* Questions List */}
      <div className="space-y-4">
        {filteredQuestions.length === 0 ? (
          <div className="bg-white p-8 rounded-lg shadow-md text-center">
            <p className="text-gray-500">No questions found for this round.</p>
          </div>
        ) : (
          filteredQuestions.map((question) => (
            <div
              key={question.id}
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
            >
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                      Round {question.round_number}
                    </span>
                    <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium">
                      {question.question_type.toUpperCase()}
                    </span>
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        question.difficulty === "easy"
                          ? "bg-green-100 text-green-800"
                          : question.difficulty === "medium"
                          ? "bg-yellow-100 text-yellow-800"
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {question.difficulty}
                    </span>
                    <span className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm font-medium">
                      {question.points} pts
                    </span>
                  </div>
                  <h3 className="text-xl font-bold mb-2">{question.title}</h3>
                  <p className="text-gray-700 mb-3 whitespace-pre-line">
                    {question.description}
                  </p>
                  
                  {(question.question_type === "mcq" ||
                    question.question_type === "aptitude") && (
                    <div className="mt-3 space-y-1 text-sm">
                      <div
                        className={`${
                          question.correct_option === "a"
                            ? "text-green-700 font-semibold"
                            : ""
                        }`}
                      >
                        A. {question.option_a}
                      </div>
                      <div
                        className={`${
                          question.correct_option === "b"
                            ? "text-green-700 font-semibold"
                            : ""
                        }`}
                      >
                        B. {question.option_b}
                      </div>
                      <div
                        className={`${
                          question.correct_option === "c"
                            ? "text-green-700 font-semibold"
                            : ""
                        }`}
                      >
                        C. {question.option_c}
                      </div>
                      <div
                        className={`${
                          question.correct_option === "d"
                            ? "text-green-700 font-semibold"
                            : ""
                        }`}
                      >
                        D. {question.option_d}
                      </div>
                      <div className="text-green-600 font-medium mt-2">
                        ✓ Correct: {question.correct_option.toUpperCase()}
                      </div>
                    </div>
                  )}
                </div>
                
                <div className="flex gap-2 ml-4">
                  <button
                    onClick={() => handleEdit(question)}
                    className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(question.id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AdminQuestions;

