import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { adminAPI } from "../../services/api";

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalTeams: 0,
    verifiedTeams: 0,
    pendingPayments: 0,
    rejectedPayments: 0,
    round1Qualified: 0,
    round2Qualified: 0,
    round1Completed: 0,
    round2Completed: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const response = await adminAPI.getAllTeams();
      const teams = response.data.teams || [];

      // Calculate statistics
      const totalTeams = teams.length;
      const verifiedTeams = teams.filter(
        (t) => t.payment_status === "verified"
      ).length;
      const pendingPayments = teams.filter(
        (t) => t.payment_status === "pending"
      ).length;
      const rejectedPayments = teams.filter(
        (t) => t.payment_status === "rejected"
      ).length;
      const round1Qualified = teams.filter((t) => t.round1_qualified).length;
      const round2Qualified = teams.filter((t) => t.round2_qualified).length;

      // Get round completion stats
      const r1Response = await adminAPI.getRoundResults(1);
      const r2Response = await adminAPI.getRoundResults(2);
      
      const round1Completed = r1Response.data.results?.filter(r => r.completed_at).length || 0;
      const round2Completed = r2Response.data.results?.filter(r => r.completed_at).length || 0;

      setStats({
        totalTeams,
        verifiedTeams,
        pendingPayments,
        rejectedPayments,
        round1Qualified,
        round2Qualified,
        round1Completed,
        round2Completed,
      });
      setError("");
    } catch (err) {
      setError(err.response?.data?.error || "Failed to fetch dashboard data");
      console.error("Error fetching dashboard data:", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-xl">Loading dashboard...</div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <button
          onClick={fetchDashboardData}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
        >
          🔄 Refresh
        </button>
      </div>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      {/* Statistics Grid */}
      <div className="grid md:grid-cols-4 gap-6 mb-8">
        <Link
          to="/admin/teams"
          className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
        >
          <h3 className="text-lg font-semibold mb-2 text-gray-700">
            Total Teams
          </h3>
          <p className="text-4xl font-bold text-primary-600">
            {stats.totalTeams}
          </p>
          <p className="text-sm text-gray-500 mt-2">All registered teams</p>
        </Link>

        <Link
          to="/admin/teams"
          className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
        >
          <h3 className="text-lg font-semibold mb-2 text-gray-700">
            Verified Payments
          </h3>
          <p className="text-4xl font-bold text-green-600">
            {stats.verifiedTeams}
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Payment verified & approved
          </p>
        </Link>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold mb-2 text-gray-700">
            Pending Payments
          </h3>
          <p className="text-4xl font-bold text-yellow-600">
            {stats.pendingPayments}
          </p>
          <p className="text-sm text-gray-500 mt-2">Awaiting verification</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold mb-2 text-gray-700">
            Rejected Payments
          </h3>
          <p className="text-4xl font-bold text-red-600">
            {stats.rejectedPayments}
          </p>
          <p className="text-sm text-gray-500 mt-2">Payment rejected</p>
        </div>
      </div>

      {/* Round Statistics */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-bold mb-4 text-blue-900">
            Round 1 Statistics
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-blue-700">Completed:</span>
              <span className="text-2xl font-bold text-blue-900">
                {stats.round1Completed}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-blue-700">Qualified (Approved):</span>
              <span className="text-2xl font-bold text-green-700">
                {stats.round1Qualified}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-blue-700">Pending Review:</span>
              <span className="text-2xl font-bold text-yellow-700">
                {stats.round1Completed - stats.round1Qualified}
              </span>
            </div>
          </div>
          <Link
            to="/admin/teams"
            className="mt-4 inline-block bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
          >
            Review Round 1 →
          </Link>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-bold mb-4 text-purple-900">
            Round 2 Statistics
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-purple-700">Completed:</span>
              <span className="text-2xl font-bold text-purple-900">
                {stats.round2Completed}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-purple-700">Qualified (Approved):</span>
              <span className="text-2xl font-bold text-green-700">
                {stats.round2Qualified}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-purple-700">Pending Review:</span>
              <span className="text-2xl font-bold text-yellow-700">
                {stats.round2Completed - stats.round2Qualified}
              </span>
            </div>
          </div>
          <Link
            to="/admin/teams"
            className="mt-4 inline-block bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded"
          >
            Review Round 2 →
          </Link>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-xl font-bold mb-4">Quick Actions</h3>
        <div className="grid md:grid-cols-3 gap-4">
          <Link
            to="/admin/teams"
            className="flex items-center gap-3 p-4 bg-blue-50 hover:bg-blue-100 rounded-lg border-2 border-blue-200 transition-colors"
          >
            <span className="text-3xl">👥</span>
            <div>
              <div className="font-semibold text-blue-900">Manage Teams</div>
              <div className="text-sm text-blue-700">
                Verify payments & approve rounds
              </div>
            </div>
          </Link>

          <Link
            to="/admin/questions"
            className="flex items-center gap-3 p-4 bg-green-50 hover:bg-green-100 rounded-lg border-2 border-green-200 transition-colors"
          >
            <span className="text-3xl">📝</span>
            <div>
              <div className="font-semibold text-green-900">
                Manage Questions
              </div>
              <div className="text-sm text-green-700">
                Add/edit round questions
              </div>
            </div>
          </Link>

          <Link
            to="/admin/certificates"
            className="flex items-center gap-3 p-4 bg-purple-50 hover:bg-purple-100 rounded-lg border-2 border-purple-200 transition-colors"
          >
            <span className="text-3xl">🏆</span>
            <div>
              <div className="font-semibold text-purple-900">
                Manage Certificates
              </div>
              <div className="text-sm text-purple-700">
                View generated certificates
              </div>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

