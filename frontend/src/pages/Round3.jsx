import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Round3 = () => {
  const { user, team } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is qualified for Round 3
    if (team && !team.round2_qualified) {
      alert("You must qualify Round 2 first!");
      navigate("/dashboard");
    }
  }, [team, navigate]);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Round 3: Offline Hackathon</h1>

      {/* Qualification Notice */}
      <div className="bg-gradient-to-r from-green-500 to-blue-500 text-white p-8 rounded-lg shadow-lg mb-8">
        <div className="flex items-center gap-4">
          <div className="text-6xl">🎉</div>
          <div>
            <h2 className="text-3xl font-bold mb-2">Congratulations!</h2>
            <p className="text-xl">
              Your team <strong>{team?.team_name}</strong> has qualified for the
              Final Round!
            </p>
          </div>
        </div>
      </div>

      {/* Event Details */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-2xl font-bold mb-4 text-primary-600">
            📅 Event Details
          </h3>
          <div className="space-y-3">
            <div>
              <p className="text-gray-600">Date</p>
              <p className="text-xl font-semibold">
                Last Week of February 2026
              </p>
            </div>
            <div>
              <p className="text-gray-600">Venue</p>
              <p className="text-xl font-semibold">NIT Silchar Campus</p>
              <p className="text-sm text-gray-500">Silchar, Assam - 788010</p>
            </div>
            <div>
              <p className="text-gray-600">Duration</p>
              <p className="text-xl font-semibold">24 Hours</p>
            </div>
            <div>
              <p className="text-gray-600">Format</p>
              <p className="text-xl font-semibold">In-Person Hackathon</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-2xl font-bold mb-4 text-primary-600">
            🏆 Prizes
          </h3>
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="text-4xl">🥇</div>
              <div>
                <p className="font-bold text-lg">First Prize</p>
                <p className="text-2xl text-yellow-600 font-bold">₹50,000</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-4xl">🥈</div>
              <div>
                <p className="font-bold text-lg">Second Prize</p>
                <p className="text-2xl text-gray-500 font-bold">₹40,000</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-4xl">🥉</div>
              <div>
                <p className="font-bold text-lg">Third Prize</p>
                <p className="text-2xl text-orange-600 font-bold">₹30,000</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* What to Expect */}
      <div className="bg-white p-6 rounded-lg shadow-md mb-8">
        <h3 className="text-2xl font-bold mb-4">🎯 What to Expect</h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <h4 className="font-bold mb-2">Hackathon Theme:</h4>
            <p className="text-gray-700">
              Build innovative solutions addressing real-world problems using
              latest technologies
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-2">Technologies:</h4>
            <p className="text-gray-700">
              AI/ML, Web Development, Mobile Apps, IoT, Blockchain, or any
              creative tech solution
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-2">Judging Criteria:</h4>
            <ul className="list-disc list-inside text-gray-700">
              <li>Innovation & Creativity (30%)</li>
              <li>Technical Implementation (30%)</li>
              <li>Practicality & Impact (25%)</li>
              <li>Presentation (15%)</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-2">Provided Facilities:</h4>
            <ul className="list-disc list-inside text-gray-700">
              <li>High-speed Internet</li>
              <li>Workspace & Power outlets</li>
              <li>Meals & Refreshments</li>
              <li>Mentor Support</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Coordinator Contact */}
      <div className="bg-blue-50 border-2 border-blue-200 p-6 rounded-lg shadow-md mb-8">
        <h3 className="text-2xl font-bold mb-4 text-blue-900">
          👥 Event Coordinators
        </h3>
        <p className="mb-4 text-gray-700">
          For any queries regarding the offline hackathon, please contact our
          coordinators:
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white p-4 rounded-lg">
            <h4 className="font-bold text-lg mb-2">Dr. Rajesh Kumar</h4>
            <p className="text-sm text-gray-600 mb-2">Faculty Coordinator</p>
            <div className="space-y-1 text-sm">
              <p>
                📧 Email:{" "}
                <a
                  href="mailto:rajesh.kumar@nits.ac.in"
                  className="text-blue-600 hover:underline"
                >
                  rajesh.kumar@nits.ac.in
                </a>
              </p>
              <p>
                📞 Phone:{" "}
                <a
                  href="tel:+919876543210"
                  className="text-blue-600 hover:underline"
                >
                  +91 98765 43210
                </a>
              </p>
              <p>🏢 Department: Computer Science & Engineering</p>
            </div>
          </div>

          <div className="bg-white p-4 rounded-lg">
            <h4 className="font-bold text-lg mb-2">Priya Sharma</h4>
            <p className="text-sm text-gray-600 mb-2">Student Coordinator</p>
            <div className="space-y-1 text-sm">
              <p>
                📧 Email:{" "}
                <a
                  href="mailto:priya.sharma.ug@nits.ac.in"
                  className="text-blue-600 hover:underline"
                >
                  priya.sharma.ug@nits.ac.in
                </a>
              </p>
              <p>
                📞 Phone:{" "}
                <a
                  href="tel:+919876543211"
                  className="text-blue-600 hover:underline"
                >
                  +91 98765 43211
                </a>
              </p>
              <p>🏢 Role: Technical Team Lead</p>
            </div>
          </div>

          <div className="bg-white p-4 rounded-lg">
            <h4 className="font-bold text-lg mb-2">Amit Verma</h4>
            <p className="text-sm text-gray-600 mb-2">Logistics Coordinator</p>
            <div className="space-y-1 text-sm">
              <p>
                📧 Email:{" "}
                <a
                  href="mailto:amit.verma.ug@nits.ac.in"
                  className="text-blue-600 hover:underline"
                >
                  amit.verma.ug@nits.ac.in
                </a>
              </p>
              <p>
                📞 Phone:{" "}
                <a
                  href="tel:+919876543212"
                  className="text-blue-600 hover:underline"
                >
                  +91 98765 43212
                </a>
              </p>
              <p>🏢 Role: Accommodation & Travel Support</p>
            </div>
          </div>

          <div className="bg-white p-4 rounded-lg">
            <h4 className="font-bold text-lg mb-2">General Helpdesk</h4>
            <p className="text-sm text-gray-600 mb-2">24/7 Support</p>
            <div className="space-y-1 text-sm">
              <p>
                📧 Email:{" "}
                <a
                  href="mailto:hackathon2026@nits.ac.in"
                  className="text-blue-600 hover:underline"
                >
                  hackathon2026@nits.ac.in
                </a>
              </p>
              <p>
                📞 Phone:{" "}
                <a
                  href="tel:+919876543213"
                  className="text-blue-600 hover:underline"
                >
                  +91 98765 43213
                </a>
              </p>
              <p>💬 WhatsApp Group: Link will be shared via email</p>
            </div>
          </div>
        </div>
      </div>

      {/* Important Instructions */}
      <div className="bg-yellow-50 border border-yellow-200 p-6 rounded-lg shadow-md mb-8">
        <h3 className="text-2xl font-bold mb-4">⚠️ Important Instructions</h3>
        <ul className="space-y-2 text-gray-700">
          <li className="flex gap-2">
            <span className="font-bold">1.</span>
            <span>
              All team members must be present at NIT Silchar campus on the
              event day
            </span>
          </li>
          <li className="flex gap-2">
            <span className="font-bold">2.</span>
            <span>
              Bring your college ID card and government-issued photo ID
              (Aadhar/Passport)
            </span>
          </li>
          <li className="flex gap-2">
            <span className="font-bold">3.</span>
            <span>
              Bring your own laptops and chargers (backup devices recommended)
            </span>
          </li>
          <li className="flex gap-2">
            <span className="font-bold">4.</span>
            <span>
              You will receive a detailed event schedule via email 2 weeks
              before the event
            </span>
          </li>
          <li className="flex gap-2">
            <span className="font-bold">5.</span>
            <span>
              Accommodation can be arranged for outstation teams (contact
              logistics coordinator)
            </span>
          </li>
          <li className="flex gap-2">
            <span className="font-bold">6.</span>
            <span>
              Travel reimbursement available for top 10 teams (up to ₹5,000 per
              team)
            </span>
          </li>
          <li className="flex gap-2">
            <span className="font-bold">7.</span>
            <span>
              Join the official WhatsApp group for real-time updates and
              announcements
            </span>
          </li>
        </ul>
      </div>

      {/* How to Reach */}
      <div className="bg-white p-6 rounded-lg shadow-md mb-8">
        <h3 className="text-2xl font-bold mb-4">🚗 How to Reach NIT Silchar</h3>
        <div className="grid md:grid-cols-3 gap-4">
          <div>
            <h4 className="font-bold mb-2">✈️ By Air</h4>
            <p className="text-sm text-gray-700">
              Nearest Airport: Silchar Airport (Kumbhirgram)
              <br />
              Distance: ~25 km from campus
              <br />
              Cab fare: ₹300-500
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-2">🚂 By Train</h4>
            <p className="text-sm text-gray-700">
              Nearest Railway Station: Silchar
              <br />
              Distance: ~20 km from campus
              <br />
              Auto/Cab available outside station
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-2">🚌 By Bus</h4>
            <p className="text-sm text-gray-700">
              Regular bus services from Guwahati
              <br />
              ASTC buses available
              <br />
              Travel time: ~12 hours from Guwahati
            </p>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-8 rounded-lg shadow-lg text-center">
        <h3 className="text-3xl font-bold mb-4">
          🚀 Get Ready for an Amazing Experience!
        </h3>
        <p className="text-lg mb-6">
          Start preparing your ideas, brush up your coding skills, and get ready
          to build something incredible!
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <a
            href="mailto:hackathon2026@nits.ac.in"
            className="bg-white text-purple-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition"
          >
            Contact Organizers
          </a>
          <a
            href="https://www.nits.ac.in"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-bold hover:bg-white hover:text-purple-600 transition"
          >
            Visit NIT Silchar
          </a>
        </div>
      </div>
    </div>
  );
};

export default Round3;
