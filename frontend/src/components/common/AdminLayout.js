import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const AdminLayout = ({ children }) => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const menuItems = [
    { path: "/admin", label: "Dashboard", icon: "📊" },
    { path: "/admin/teams", label: "Teams", icon: "👥" },
    { path: "/admin/questions", label: "Questions", icon: "❓" },
    { path: "/admin/submissions", label: "Submissions", icon: "📝" },
    { path: "/admin/certificates", label: "Certificates", icon: "🏆" },
  ];

  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      <aside className="w-64 bg-primary-800 text-white">
        <div className="p-6">
          <h2 className="text-2xl font-bold mb-8">Admin Panel</h2>
          <nav>
            <ul className="space-y-2">
              {menuItems.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className={`flex items-center space-x-3 px-4 py-3 rounded transition ${
                      location.pathname === item.path
                        ? "bg-primary-700"
                        : "hover:bg-primary-700"
                    }`}
                  >
                    <span className="text-xl">{item.icon}</span>
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/dashboard"
                  className="flex items-center space-x-3 px-4 py-3 rounded hover:bg-primary-700 transition"
                >
                  <span className="text-xl">🏠</span>
                  <span>User View</span>
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-white shadow-md">
          <div className="px-8 py-4 flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-800">
              Hackathon 2026 - Admin
            </h1>
            <div className="flex items-center space-x-4">
              <span className="text-gray-600">{user?.full_name}</span>
              <button
                onClick={handleLogout}
                className="bg-secondary-500 hover:bg-secondary-600 text-white px-4 py-2 rounded transition"
              >
                Logout
              </button>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 bg-gray-50 p-8">{children}</main>
      </div>
    </div>
  );
};

export default AdminLayout;
