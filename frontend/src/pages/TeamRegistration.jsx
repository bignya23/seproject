import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { registrationAPI } from "../services/api";

const TeamRegistration = () => {
  const { user, updateTeam } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    team_name: "",
    member_emails: ["", ""],
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const memberEmails = formData.member_emails.filter(
        (email) => email.trim() !== ""
      );
      const response = await registrationAPI.registerTeam({
        team_name: formData.team_name,
        member_emails: memberEmails,
      });

      updateTeam(response.data.team);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.error || "Team registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Register Your Team</h1>

      <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-md">
        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded">
              {error}
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Team Name
            </label>
            <input
              type="text"
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-500 focus:border-primary-500"
              value={formData.team_name}
              onChange={(e) =>
                setFormData({ ...formData, team_name: e.target.value })
              }
            />
          </div>

          <div>
            <p className="text-sm font-medium text-gray-700 mb-2">
              Team Leader (You)
            </p>
            <input
              type="text"
              disabled
              className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100"
              value={`${user?.full_name} (${user?.email})`}
            />
          </div>

          <div>
            <p className="text-sm font-medium text-gray-700 mb-2">
              Team Members (Optional - Max 2 additional members)
            </p>
            {formData.member_emails.map((email, index) => (
              <input
                key={index}
                type="email"
                placeholder={`Member ${index + 1} email`}
                className="w-full px-3 py-2 border border-gray-300 rounded-md mb-2 focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                value={email}
                onChange={(e) => {
                  const newEmails = [...formData.member_emails];
                  newEmails[index] = e.target.value;
                  setFormData({ ...formData, member_emails: newEmails });
                }}
              />
            ))}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-md font-semibold disabled:opacity-50"
          >
            {loading ? "Registering..." : "Register Team"}
          </button>
        </form>

        <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded">
          <p className="text-sm text-blue-800">
            <strong>Next Step:</strong> After registering your team, you'll need
            to complete the payment of ₹2,000 to participate in the competition.
          </p>
        </div>
      </div>
    </div>
  );
};

export default TeamRegistration;
