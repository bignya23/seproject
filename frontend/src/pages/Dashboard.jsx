import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { roundsAPI } from "../services/api";

const Dashboard = () => {
  const { user, team, refreshUser } = useAuth();
  const [round1Result, setRound1Result] = useState(null);
  const [round2Result, setRound2Result] = useState(null);

  useEffect(() => {
    // Refresh user data when dashboard loads to get latest team status
    if (refreshUser) {
      refreshUser();
    }
    // Fetch results
    fetchResults();
  }, []);

  const fetchResults = async () => {
    try {
      const r1Response = await roundsAPI.getResults(1);
      if (r1Response.data.result) {
        setRound1Result(r1Response.data.result);
      }
    } catch (err) {
      // Results not available yet
    }

    try {
      const r2Response = await roundsAPI.getResults(2);
      if (r2Response.data.result) {
        setRound2Result(r2Response.data.result);
      }
    } catch (err) {
      // Results not available yet
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Dashboard</h1>

      {/* Welcome Section */}
      <div className="bg-white p-6 rounded-lg shadow-md mb-8">
        <h2 className="text-2xl font-bold mb-2">Welcome, {user?.full_name}!</h2>
        <p className="text-gray-600">
          {user?.institution} - {user?.degree}
        </p>
      </div>

      {/* Team Status */}
      {team ? (
        <div className="bg-white p-6 rounded-lg shadow-md mb-8">
          <h3 className="text-xl font-bold mb-4">Team Status</h3>
          <div className="space-y-2">
            <p>
              <strong>Team Name:</strong> {team.team_name}
            </p>
            <p>
              <strong>Registration Status:</strong>
              <span
                className={`ml-2 px-3 py-1 rounded ${
                  team.registration_status === "approved"
                    ? "bg-green-100 text-green-800"
                    : team.registration_status === "rejected"
                    ? "bg-red-100 text-red-800"
                    : "bg-yellow-100 text-yellow-800"
                }`}
              >
                {team.registration_status}
              </span>
            </p>
            <p>
              <strong>Payment Status:</strong>
              <span
                className={`ml-2 px-3 py-1 rounded ${
                  team.payment_status === "verified"
                    ? "bg-green-100 text-green-800"
                    : team.payment_status === "rejected"
                    ? "bg-red-100 text-red-800"
                    : "bg-yellow-100 text-yellow-800"
                }`}
              >
                {team.payment_status}
              </span>
            </p>
            <p>
              <strong>Members:</strong> {team.members?.length + 1}
            </p>
            <p>
              <strong>Round 1 Status:</strong>
              <span
                className={`ml-2 px-3 py-1 rounded ${
                  team.round1_qualified
                    ? "bg-green-100 text-green-800"
                    : round1Result && round1Result.completed_at
                    ? "bg-red-100 text-red-800"
                    : "bg-gray-100 text-gray-800"
                }`}
              >
                {team.round1_qualified
                  ? "✓ Approved"
                  : round1Result && round1Result.completed_at
                  ? "✗ Rejected"
                  : "Pending"}
              </span>
            </p>
            <p>
              <strong>Round 2 Status:</strong>
              <span
                className={`ml-2 px-3 py-1 rounded ${
                  team.round2_qualified
                    ? "bg-green-100 text-green-800"
                    : round2Result && round2Result.completed_at
                    ? "bg-red-100 text-red-800"
                    : "bg-gray-100 text-gray-800"
                }`}
              >
                {team.round2_qualified
                  ? "✓ Approved"
                  : round2Result && round2Result.completed_at
                  ? "✗ Rejected"
                  : "Pending"}
              </span>
            </p>
          </div>
        </div>
      ) : (
        <div className="bg-yellow-50 border border-yellow-200 p-6 rounded-lg mb-8">
          <h3 className="text-xl font-bold mb-2">No Team Yet</h3>
          <p className="mb-4">
            You need to register a team to participate in the competition.
          </p>
          <Link
            to="/team-registration"
            className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-2 rounded inline-block"
          >
            Register Team
          </Link>
        </div>
      )}

      {/* Competition Rounds */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-bold mb-4">Round 1</h3>
          <p className="text-gray-600 mb-4">MCQ & Coding Test</p>
          {team?.round1_qualified && (
            <div className="mb-3 text-green-600 font-semibold">✓ Qualified</div>
          )}
          {team ? (
            <Link
              to="/round1"
              className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded inline-block"
            >
              {team.round1_qualified ? "Review Round 1" : "Start Round 1"}
            </Link>
          ) : (
            <button
              disabled
              className="bg-gray-300 text-gray-600 px-4 py-2 rounded cursor-not-allowed"
            >
              Team Required
            </button>
          )}
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-bold mb-4">Round 2</h3>
          <p className="text-gray-600 mb-4">Coding Challenge</p>
          {team?.round2_qualified && (
            <div className="mb-3 text-green-600 font-semibold">✓ Qualified</div>
          )}
          {team && team.round1_qualified ? (
            <Link
              to="/round2"
              className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded inline-block"
            >
              {team.round2_qualified ? "Review Round 2" : "Start Round 2"}
            </Link>
          ) : (
            <>
              <button
                disabled
                className="bg-gray-300 text-gray-600 px-4 py-2 rounded cursor-not-allowed mb-2"
              >
                Locked 🔒
              </button>
              {team && !team.round1_qualified && (
                <p className="text-sm text-orange-600 mt-2">
                  Complete Round 1 and get admin approval
                </p>
              )}
            </>
          )}
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-bold mb-4">Round 3</h3>
          <p className="text-gray-600 mb-4">Final Hackathon</p>
          {team?.round2_qualified && (
            <div className="mb-3 text-green-600 font-semibold">✓ Qualified</div>
          )}
          {team && team.round2_qualified ? (
            <Link
              to="/round3"
              className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded inline-block"
            >
              View Details
            </Link>
          ) : (
            <>
              <button
                disabled
                className="bg-gray-300 text-gray-600 px-4 py-2 rounded cursor-not-allowed mb-2"
              >
                Locked 🔒
              </button>
              {team && !team.round2_qualified && (
                <p className="text-sm text-orange-600 mt-2">
                  Complete Round 2 and get admin approval
                </p>
              )}
            </>
          )}
        </div>
      </div>

      {/* Progress Alert for Non-Qualified Users */}
      {team && !team.round1_qualified && (
        <div className="mt-8 bg-orange-50 border-2 border-orange-400 p-6 rounded-lg">
          <h3 className="text-xl font-bold mb-2 text-orange-900">
            📝 Next Steps
          </h3>
          <p className="text-orange-800 mb-3">
            You need to complete Round 1 and get admin approval to progress in
            the competition.
          </p>
          <ul className="list-disc list-inside space-y-2 text-orange-700">
            <li>Complete all 3 questions in Round 1</li>
            <li>Your score and rank will be calculated automatically</li>
            <li>Admin will review your results and approve qualified teams</li>
            <li>
              If you don't qualify, you can retry as many times as you want!
            </li>
          </ul>
          <Link
            to="/round1"
            className="mt-4 inline-block bg-orange-600 hover:bg-orange-700 text-white px-6 py-2 rounded font-semibold"
          >
            Go to Round 1 →
          </Link>
        </div>
      )}

      {team && team.round1_qualified && !team.round2_qualified && (
        <div className="mt-8 bg-blue-50 border-2 border-blue-400 p-6 rounded-lg">
          <h3 className="text-xl font-bold mb-2 text-blue-900">
            🎯 Ready for Round 2!
          </h3>
          <p className="text-blue-800 mb-3">
            Great job qualifying Round 1! Now it's time to tackle the coding
            challenges.
          </p>
          <ul className="list-disc list-inside space-y-2 text-blue-700">
            <li>Solve 3 advanced coding problems</li>
            <li>Your score will be calculated automatically</li>
            <li>Admin will review and approve teams for the finale</li>
            <li>You can retry if needed</li>
          </ul>
          <Link
            to="/round2"
            className="mt-4 inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded font-semibold"
          >
            Start Round 2 →
          </Link>
        </div>
      )}

      {team && team.round2_qualified && (
        <div className="mt-8 bg-green-50 border-2 border-green-400 p-6 rounded-lg">
          <h3 className="text-xl font-bold mb-2 text-green-900">
            🎉 Congratulations on Qualifying!
          </h3>
          <p className="text-green-800 mb-3">
            You've successfully qualified for the offline hackathon at NIT
            Silchar!
          </p>
          <Link
            to="/round3"
            className="mt-4 inline-block bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded font-semibold"
          >
            View Hackathon Details →
          </Link>
        </div>
      )}

      {/* Quick Links */}
      <div className="mt-8 bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-xl font-bold mb-4">Quick Links</h3>
        <div className="grid md:grid-cols-2 gap-4">
          <Link to="/results" className="text-primary-600 hover:underline">
            View Results
          </Link>
          <Link to="/certificates" className="text-primary-600 hover:underline">
            My Certificates
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
