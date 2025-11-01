import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Home = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-700 to-primary-900 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Hackathon 2026
            </h1>
            <p className="text-2xl md:text-3xl mb-4">
              National-Level Coding Competition
            </p>
            <p className="text-xl mb-8">Organized by NIT Silchar</p>
            <div className="flex gap-4 justify-center">
              {!isAuthenticated ? (
                <>
                  <Link
                    to="/register"
                    className="bg-secondary-500 hover:bg-secondary-600 text-white px-8 py-3 rounded-lg text-lg font-semibold transition"
                  >
                    Register Now
                  </Link>
                  <Link
                    to="/login"
                    className="bg-white text-primary-700 hover:bg-gray-100 px-8 py-3 rounded-lg text-lg font-semibold transition"
                  >
                    Login
                  </Link>
                </>
              ) : (
                <Link
                  to="/dashboard"
                  className="bg-secondary-500 hover:bg-secondary-600 text-white px-8 py-3 rounded-lg text-lg font-semibold transition"
                >
                  Go to Dashboard
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* About NIT Silchar */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-8">
            About NIT Silchar
          </h2>
          <div className="max-w-4xl mx-auto">
            <p className="text-lg mb-4">
              The National Institute of Technology, Silchar, established in
              1967, is one of India's premier technical institutions. Upgraded
              to National Institute of Technology in 2002 and declared an
              Institute of National Importance under the NIT Act of 2007.
            </p>
            <div className="grid md:grid-cols-2 gap-6 mt-8">
              <div className="bg-primary-50 p-6 rounded-lg">
                <h3 className="text-xl font-bold mb-2">NIRF Ranking 2024</h3>
                <p className="text-3xl font-bold text-primary-700">40</p>
                <p className="text-gray-600">Engineering Category</p>
              </div>
              <div className="bg-primary-50 p-6 rounded-lg">
                <h3 className="text-xl font-bold mb-2">QS Asia Ranking 2025</h3>
                <p className="text-3xl font-bold text-primary-700">541</p>
                <p className="text-gray-600">Asia University</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Competition Structure */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">
            Competition Structure
          </h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="text-4xl font-bold text-primary-700 mb-4">
                Round 1
              </div>
              <h3 className="text-2xl font-bold mb-4">Online Screening</h3>
              <p className="text-gray-600 mb-4">January 2026 (Second Week)</p>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">✓</span>
                  <span>MCQs on coding concepts</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">✓</span>
                  <span>Aptitude questions</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">✓</span>
                  <span>Basic coding problems</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">✓</span>
                  <span>Top 75% or 50%+ qualify</span>
                </li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="text-4xl font-bold text-primary-700 mb-4">
                Round 2
              </div>
              <h3 className="text-2xl font-bold mb-4">Coding Challenge</h3>
              <p className="text-gray-600 mb-4">February 2026 (First Week)</p>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">✓</span>
                  <span>AI/ML applications</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">✓</span>
                  <span>Advanced coding</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">✓</span>
                  <span>Real-world problems</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">✓</span>
                  <span>Top teams advance</span>
                </li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="text-4xl font-bold text-primary-700 mb-4">
                Round 3
              </div>
              <h3 className="text-2xl font-bold mb-4">Final Hackathon</h3>
              <p className="text-gray-600 mb-4">February 2026 (Last Week)</p>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">✓</span>
                  <span>Offline at NIT Silchar</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">✓</span>
                  <span>Real-time problem solving</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">✓</span>
                  <span>Free accommodation</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">✓</span>
                  <span>Gala dinner</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Prizes */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">
            Prizes & Recognition
          </h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="bg-gradient-to-br from-yellow-400 to-yellow-600 p-8 rounded-lg shadow-lg text-white">
              <div className="text-6xl mb-4">🥇</div>
              <h3 className="text-2xl font-bold mb-2">First Prize</h3>
              <p className="text-4xl font-bold mb-2">₹50,000</p>
              <p>+ Certificate of Achievement</p>
            </div>

            <div className="bg-gradient-to-br from-gray-300 to-gray-500 p-8 rounded-lg shadow-lg text-white">
              <div className="text-6xl mb-4">🥈</div>
              <h3 className="text-2xl font-bold mb-2">Second Prize</h3>
              <p className="text-4xl font-bold mb-2">₹40,000</p>
              <p>+ Certificate of Achievement</p>
            </div>

            <div className="bg-gradient-to-br from-orange-400 to-orange-600 p-8 rounded-lg shadow-lg text-white">
              <div className="text-6xl mb-4">🥉</div>
              <h3 className="text-2xl font-bold mb-2">Third Prize</h3>
              <p className="text-4xl font-bold mb-2">₹30,000</p>
              <p>+ Certificate of Achievement</p>
            </div>
          </div>

          <div className="mt-12 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold mb-6 text-center">
              Certificates for All
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-gray-50 p-6 rounded-lg text-center">
                <h4 className="font-bold mb-2">Participation</h4>
                <p className="text-gray-600">All registered participants</p>
              </div>
              <div className="bg-gray-50 p-6 rounded-lg text-center">
                <h4 className="font-bold mb-2">Appreciation</h4>
                <p className="text-gray-600">50%+ marks or top 75%</p>
              </div>
              <div className="bg-gray-50 p-6 rounded-lg text-center">
                <h4 className="font-bold mb-2">Outstanding</h4>
                <p className="text-gray-600">Top 10% (≥80% marks)</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Registration Details */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">
            Registration Details
          </h2>
          <div className="max-w-4xl mx-auto bg-white p-8 rounded-lg shadow-md">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-bold mb-4">Important Dates</h3>
                <ul className="space-y-3">
                  <li className="flex justify-between">
                    <span className="font-semibold">
                      Registration Deadline:
                    </span>
                    <span>30 Dec 2025</span>
                  </li>
                  <li className="flex justify-between">
                    <span className="font-semibold">Round 1:</span>
                    <span>Jan 2026 (Week 2)</span>
                  </li>
                  <li className="flex justify-between">
                    <span className="font-semibold">Round 2:</span>
                    <span>Feb 2026 (Week 1)</span>
                  </li>
                  <li className="flex justify-between">
                    <span className="font-semibold">Round 3:</span>
                    <span>Feb 2026 (Week 4)</span>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-bold mb-4">Eligibility</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <span className="text-primary-600 mr-2">✓</span>
                    <span>Team of up to 3 members</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary-600 mr-2">✓</span>
                    <span>UG/PG/PhD students</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary-600 mr-2">✓</span>
                    <span>Registration Fee: ₹2,000/team</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary-600 mr-2">✓</span>
                    <span>Free accommodation in finals</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-8 text-center">
              {!isAuthenticated && (
                <Link
                  to="/register"
                  className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-3 rounded-lg text-lg font-semibold inline-block transition"
                >
                  Register Your Team Now
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-16 bg-primary-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Contact Us</h2>
          <p className="text-xl mb-4">For any queries or clarifications</p>
          <p className="text-lg">
            Email:{" "}
            <a href="mailto:hackathon2026@nits.ac.in" className="underline">
              hackathon2026@nits.ac.in
            </a>
          </p>
          <p className="text-lg mt-2">
            Coordinators: CR, Sec A & B, B.Tech (CSE), 3rd year, NIT Silchar
          </p>
        </div>
      </section>
    </div>
  );
};

export default Home;
