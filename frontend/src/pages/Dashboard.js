import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Dashboard = () => {
  const { user, team } = useAuth();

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
          {team ? (
            <Link
              to="/round1"
              className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded inline-block"
            >
              Start Round 1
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
          {team && team.round1_qualified ? (
            <Link
              to="/round2"
              className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded inline-block"
            >
              Start Round 2
            </Link>
          ) : (
            <button
              disabled
              className="bg-gray-300 text-gray-600 px-4 py-2 rounded cursor-not-allowed"
            >
              Qualify Round 1 First
            </button>
          )}
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-bold mb-4">Round 3</h3>
          <p className="text-gray-600 mb-4">Final Hackathon</p>
          {team && team.round2_qualified ? (
            <Link
              to="/round3"
              className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded inline-block"
            >
              View Details
            </Link>
          ) : (
            <button
              disabled
              className="bg-gray-300 text-gray-600 px-4 py-2 rounded cursor-not-allowed"
            >
              Qualify Round 2 First
            </button>
          )}
        </div>
      </div>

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
