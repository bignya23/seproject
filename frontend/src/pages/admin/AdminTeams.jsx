import React, { useState, useEffect } from "react";
import api from "../../services/api";

const AdminTeams = () => {
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("all");
  const [round1Results, setRound1Results] = useState({});
  const [round2Results, setRound2Results] = useState({});
  const [rejectedTeams, setRejectedTeams] = useState({ round1: new Set(), round2: new Set() });

  useEffect(() => {
    fetchTeams();
    fetchResults();
  }, []);

  const fetchTeams = async () => {
    try {
      setLoading(true);
      const response = await api.get("/admin/teams");
      setTeams(response.data.teams || []);
      setError("");
    } catch (err) {
      setError(err.response?.data?.error || "Failed to fetch teams");
      console.error("Error fetching teams:", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchResults = async () => {
    try {
      // Fetch Round 1 results
      const r1Response = await api.get("/admin/results/1");
      const r1ResultsMap = {};
      r1Response.data.results.forEach((result) => {
        r1ResultsMap[result.team_id] = result;
      });
      setRound1Results(r1ResultsMap);

      // Fetch Round 2 results
      const r2Response = await api.get("/admin/results/2");
      const r2ResultsMap = {};
      r2Response.data.results.forEach((result) => {
        r2ResultsMap[result.team_id] = result;
      });
      setRound2Results(r2ResultsMap);
    } catch (err) {
      console.error("Error fetching results:", err);
    }
  };

  const handleVerifyPayment = async (teamId, status) => {
    if (!window.confirm(`Are you sure you want to ${status} this payment?`)) {
      return;
    }

    try {
      await api.put(`/admin/teams/${teamId}/verify-payment`, { status });
      alert(`Payment ${status} successfully!`);
      fetchTeams();
    } catch (err) {
      alert(err.response?.data?.error || "Failed to verify payment");
    }
  };

  const handleApproveRound = async (teamId, roundNumber) => {
    if (
      !window.confirm(
        `Are you sure you want to approve this team for Round ${
          roundNumber + 1
        }?`
      )
    ) {
      return;
    }

    try {
      await api.put(`/admin/teams/${teamId}/approve-round/${roundNumber}`);
      alert(`Team approved for Round ${roundNumber + 1} successfully!`);
      
      // Remove from rejected if was previously rejected
      setRejectedTeams(prev => {
        const newSet = new Set(prev[`round${roundNumber}`]);
        newSet.delete(teamId);
        return {
          ...prev,
          [`round${roundNumber}`]: newSet
        };
      });
      
      fetchTeams();
    } catch (err) {
      alert(err.response?.data?.error || "Failed to approve team");
    }
  };

  const handleRejectRound = async (teamId, roundNumber) => {
    if (
      !window.confirm(
        `Are you sure you want to reject this team for Round ${
          roundNumber + 1
        }?`
      )
    ) {
      return;
    }

    try {
      await api.put(`/admin/teams/${teamId}/reject-round/${roundNumber}`);
      alert(`Team rejected for Round ${roundNumber + 1}`);
      
      // Track rejection
      setRejectedTeams(prev => ({
        ...prev,
        [`round${roundNumber}`]: new Set([...prev[`round${roundNumber}`], teamId])
      }));
      
      fetchTeams();
    } catch (err) {
      alert(err.response?.data?.error || "Failed to reject team");
    }
  };

  const filteredTeams = teams.filter((team) => {
    if (filter === "pending") return team.payment_status === "pending";
    if (filter === "verified") return team.payment_status === "verified";
    if (filter === "rejected") return team.payment_status === "rejected";
    return true;
  });

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-xl">Loading teams...</div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Team Management</h1>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      {/* Filter Buttons */}
      <div className="mb-6 flex gap-4">
        <button
          onClick={() => setFilter("all")}
          className={`px-4 py-2 rounded ${
            filter === "all"
              ? "bg-blue-600 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
        >
          All Teams ({teams.length})
        </button>
        <button
          onClick={() => setFilter("pending")}
          className={`px-4 py-2 rounded ${
            filter === "pending"
              ? "bg-yellow-600 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
        >
          Pending ({teams.filter((t) => t.payment_status === "pending").length})
        </button>
        <button
          onClick={() => setFilter("verified")}
          className={`px-4 py-2 rounded ${
            filter === "verified"
              ? "bg-green-600 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
        >
          Verified (
          {teams.filter((t) => t.payment_status === "verified").length})
        </button>
        <button
          onClick={() => setFilter("rejected")}
          className={`px-4 py-2 rounded ${
            filter === "rejected"
              ? "bg-red-600 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
        >
          Rejected (
          {teams.filter((t) => t.payment_status === "rejected").length})
        </button>
      </div>

      {/* Teams Table */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        {filteredTeams.length === 0 ? (
          <div className="p-8 text-center text-gray-500">No teams found</div>
        ) : (
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Team Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Leader
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Members
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Payment
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Round 1 Score
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Round 2 Score
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredTeams.map((team) => {
                const r1Result = round1Results[team.id];
                const r2Result = round2Results[team.id];

                return (
                  <tr key={team.id}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="font-medium text-gray-900">
                        {team.team_name}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        {team.leader?.full_name || "N/A"}
                      </div>
                      <div className="text-sm text-gray-500">
                        {team.leader?.email || "N/A"}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        {team.members?.length || 0} member(s)
                      </div>
                      {team.members && team.members.length > 0 && (
                        <div className="text-xs text-gray-500">
                          {team.members
                            .map((m) => m.user?.full_name)
                            .join(", ")}
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                          team.payment_status === "verified"
                            ? "bg-green-100 text-green-800"
                            : team.payment_status === "rejected"
                            ? "bg-red-100 text-red-800"
                            : "bg-yellow-100 text-yellow-800"
                        }`}
                      >
                        {team.payment_status || "pending"}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      {r1Result ? (
                        <div>
                          <div className="font-semibold">
                            {r1Result.total_score}/{r1Result.total_possible}
                          </div>
                          <div className="text-xs text-gray-500">
                            {r1Result.percentage}% | Rank #{r1Result.rank}
                          </div>
                          <div className="mt-1">
                            {team.round1_qualified ? (
                              <span className="text-green-600 text-xs">
                                ✅ Approved
                              </span>
                            ) : rejectedTeams.round1.has(team.id) ? (
                              <span className="text-red-600 text-xs">
                                ❌ Rejected
                              </span>
                            ) : r1Result.completed_at ? (
                              <div className="flex gap-1">
                                <button
                                  onClick={() => handleApproveRound(team.id, 1)}
                                  className="bg-green-600 text-white px-2 py-0.5 rounded text-xs hover:bg-green-700"
                                >
                                  Approve
                                </button>
                                <button
                                  onClick={() => handleRejectRound(team.id, 1)}
                                  className="bg-red-600 text-white px-2 py-0.5 rounded text-xs hover:bg-red-700"
                                >
                                  Reject
                                </button>
                              </div>
                            ) : (
                              <span className="text-gray-500 text-xs">
                                In Progress
                              </span>
                            )}
                          </div>
                        </div>
                      ) : (
                        <span className="text-gray-400">Not started</span>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      {r2Result ? (
                        <div>
                          <div className="font-semibold">
                            {r2Result.total_score}/{r2Result.total_possible}
                          </div>
                          <div className="text-xs text-gray-500">
                            {r2Result.percentage}% | Rank #{r2Result.rank}
                          </div>
                          <div className="mt-1">
                            {team.round2_qualified ? (
                              <span className="text-green-600 text-xs">
                                ✅ Approved
                              </span>
                            ) : rejectedTeams.round2.has(team.id) ? (
                              <span className="text-red-600 text-xs">
                                ❌ Rejected
                              </span>
                            ) : r2Result.completed_at ? (
                              <div className="flex gap-1">
                                <button
                                  onClick={() => handleApproveRound(team.id, 2)}
                                  className="bg-green-600 text-white px-2 py-0.5 rounded text-xs hover:bg-green-700"
                                >
                                  Approve
                                </button>
                                <button
                                  onClick={() => handleRejectRound(team.id, 2)}
                                  className="bg-red-600 text-white px-2 py-0.5 rounded text-xs hover:bg-red-700"
                                >
                                  Reject
                                </button>
                              </div>
                            ) : (
                              <span className="text-gray-500 text-xs">
                                In Progress
                              </span>
                            )}
                          </div>
                        </div>
                      ) : (
                        <span className="text-gray-400">Not started</span>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      {team.payment_status === "pending" && (
                        <div className="flex gap-2">
                          <button
                            onClick={() =>
                              handleVerifyPayment(team.id, "verified")
                            }
                            className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
                          >
                            Verify
                          </button>
                          <button
                            onClick={() =>
                              handleVerifyPayment(team.id, "rejected")
                            }
                            className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
                          >
                            Reject
                          </button>
                        </div>
                      )}
                      {team.payment_status === "verified" && (
                        <span className="text-green-600 font-semibold">
                          Approved
                        </span>
                      )}
                      {team.payment_status === "rejected" && (
                        <button
                          onClick={() =>
                            handleVerifyPayment(team.id, "verified")
                          }
                          className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
                        >
                          Reverify
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default AdminTeams;
