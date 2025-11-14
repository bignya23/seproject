import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const Layout = ({ children }) => {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-primary-800 text-white shadow-lg">
        <nav className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <Link to="/" className="text-2xl font-bold">
              Hackathon 2026
            </Link>

            <div className="flex items-center space-x-6">
              <Link to="/" className="hover:text-primary-200 transition">
                Home
              </Link>

              {isAuthenticated ? (
                <>
                  <Link
                    to="/dashboard"
                    className="hover:text-primary-200 transition"
                  >
                    Dashboard
                  </Link>
                  {isAdmin && (
                    <Link
                      to="/admin"
                      className="hover:text-primary-200 transition"
                    >
                      Admin
                    </Link>
                  )}
                  <div className="flex items-center space-x-4">
                    <span className="text-sm">{user?.full_name}</span>
                    <button
                      onClick={handleLogout}
                      className="bg-secondary-500 hover:bg-secondary-600 px-4 py-2 rounded transition"
                    >
                      Logout
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="hover:text-primary-200 transition"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="bg-secondary-500 hover:bg-secondary-600 px-4 py-2 rounded transition"
                  >
                    Register
                  </Link>
                </>
              )}
            </div>
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-grow">{children}</main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Hackathon 2026</h3>
              <p className="text-gray-400">
                National-Level Coding Competition organized by NIT Silchar
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li>
                  <Link
                    to="/"
                    className="text-gray-400 hover:text-white transition"
                  >
                    Home
                  </Link>
                </li>
                {isAuthenticated && (
                  <li>
                    <Link
                      to="/dashboard"
                      className="text-gray-400 hover:text-white transition"
                    >
                      Dashboard
                    </Link>
                  </li>
                )}
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">Contact</h3>
              <p className="text-gray-400">
                Email: hackathon2026@nits.ac.in
                <br />
                NIT Silchar, Assam, India
              </p>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-700 text-center text-gray-400">
            <p>&copy; 2025 NIT Silchar. CS 304 Software Engineering Project.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
