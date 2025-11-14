import React, { useState, useEffect } from "react";
import { roundsAPI, adminAPI } from "../services/api";
import { useAuth } from "../context/AuthContext";

const Results = () => {
  const { user, team } = useAuth();
  const [results, setResults] = useState({});
  const [leaderboards, setLeaderboards] = useState({});
  const [loading, setLoading] = useState(true);
  const [calculating, setCalculating] = useState(false);
  const [activeRound, setActiveRound] = useState(1);

  useEffect(() => {
    fetchResults();
  }, []);

  const fetchResults = async () => {
    try {
      setLoading(true);
      const rounds = [1, 2, 3];
      const resultsData = {};
      const leaderboardData = {};

      for (const round of rounds) {
        try {
          const resultRes = await roundsAPI.getResults(round);
          resultsData[round] = resultRes.data.result;
        } catch (err) {
          // Results not available yet
          resultsData[round] = null;
        }

        try {
          const leaderboardRes = await roundsAPI.getLeaderboard(round);
          leaderboardData[round] = leaderboardRes.data.leaderboard;
        } catch (err) {
          leaderboardData[round] = [];
        }
      }

      setResults(resultsData);
      setLeaderboards(leaderboardData);
    } catch (err) {
      console.error("Error fetching results:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleCalculateResults = async (roundNumber) => {
    if (!window.confirm(`Calculate results for Round ${roundNumber}?`)) return;

    try {
      setCalculating(true);
      await adminAPI.calculateResults(roundNumber);
      alert(`Results calculated successfully for Round ${roundNumber}!`);
      fetchResults();
    } catch (err) {
      alert(err.response?.data?.error || "Failed to calculate results");
    } finally {
      setCalculating(false);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8">Results</h1>
        <div className="text-center py-8">Loading results...</div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Results</h1>

      {/* Round Tabs */}
      <div className="flex gap-2 mb-6">
        {[1, 2, 3].map((round) => (
          <button
            key={round}
            onClick={() => setActiveRound(round)}
            className={`px-6 py-2 rounded ${
              activeRound === round
                ? "bg-primary-600 text-white"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            Round {round}
          </button>
        ))}
      </div>

      {/* Admin Calculate Button */}
      {user?.role === "admin" && (
        <div className="mb-6">
          <button
            onClick={() => handleCalculateResults(activeRound)}
            disabled={calculating}
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded disabled:opacity-50"
          >
            {calculating
              ? "Calculating..."
              : `Calculate Round ${activeRound} Results`}
          </button>
        </div>
      )}

      {/* Your Result */}
      {team && results[activeRound] && (
        <div className="bg-white p-6 rounded-lg shadow-md mb-6">
          <h2 className="text-2xl font-bold mb-4">Your Team Result</h2>
          <div className="grid md:grid-cols-4 gap-4">
            <div>
              <p className="text-gray-600">Rank</p>
              <p className="text-3xl font-bold text-primary-600">
                #{results[activeRound].rank}
              </p>
            </div>
            <div>
              <p className="text-gray-600">Score</p>
              <p className="text-3xl font-bold">
                {results[activeRound].total_score}/
                {results[activeRound].max_score}
              </p>
            </div>
            <div>
              <p className="text-gray-600">Percentage</p>
              <p className="text-3xl font-bold">
                {results[activeRound].percentage}%
              </p>
            </div>
            <div>
              <p className="text-gray-600">Status</p>
              <p
                className={`text-2xl font-bold ${
                  results[activeRound].qualified
                    ? "text-green-600"
                    : "text-red-600"
                }`}
              >
                {results[activeRound].qualified
                  ? "Qualified ✓"
                  : "Not Qualified"}
              </p>
            </div>
          </div>
        </div>
      )}

      {team && !results[activeRound] && (
        <div className="bg-yellow-50 border border-yellow-200 p-6 rounded-lg mb-6">
          <p className="text-yellow-800">
            Results for Round {activeRound} are not yet published.
          </p>
        </div>
      )}

      {/* Leaderboard */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="bg-primary-600 text-white px-6 py-4">
          <h2 className="text-2xl font-bold">
            Round {activeRound} Leaderboard
          </h2>
        </div>

        {leaderboards[activeRound]?.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left">Rank</th>
                  <th className="px-6 py-3 text-left">Team</th>
                  <th className="px-6 py-3 text-left">Score</th>
                  <th className="px-6 py-3 text-left">Percentage</th>
                  <th className="px-6 py-3 text-left">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {leaderboards[activeRound].map((result) => (
                  <tr
                    key={result.team_id}
                    className={result.team_id === team?.id ? "bg-blue-50" : ""}
                  >
                    <td className="px-6 py-4 font-bold">#{result.rank}</td>
                    <td className="px-6 py-4">
                      {result.team?.team_name || "Team " + result.team_id}
                    </td>
                    <td className="px-6 py-4">
                      {result.total_score}/{result.max_score}
                    </td>
                    <td className="px-6 py-4">{result.percentage}%</td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-3 py-1 rounded text-sm ${
                          result.qualified
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {result.qualified ? "Qualified" : "Not Qualified"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-6 text-center text-gray-600">
            No results available yet for Round {activeRound}.
          </div>
        )}
      </div>
    </div>
  );
};

export default Results;
