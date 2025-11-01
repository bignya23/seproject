import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";

// Pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import TeamRegistration from "./pages/TeamRegistration";
import Round1 from "./pages/Round1";
import Round2 from "./pages/Round2";
import Round3 from "./pages/Round3";
import Results from "./pages/Results";
import Certificates from "./pages/Certificates";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminQuestions from "./pages/admin/AdminQuestions";
import AdminTeams from "./pages/admin/AdminTeams";
import AdminSubmissions from "./pages/admin/AdminSubmissions";
import AdminCertificates from "./pages/admin/AdminCertificates";

// Layout
import Layout from "./components/common/Layout";
import AdminLayout from "./components/common/AdminLayout";

// Protected Route Component
const ProtectedRoute = ({ children, adminOnly = false }) => {
  const { isAuthenticated, isAdmin, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  if (adminOnly && !isAdmin) {
    return <Navigate to="/dashboard" />;
  }

  return children;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route
            path="/"
            element={
              <Layout>
                <Home />
              </Layout>
            }
          />
          <Route
            path="/login"
            element={
              <Layout>
                <Login />
              </Layout>
            }
          />
          <Route
            path="/register"
            element={
              <Layout>
                <Register />
              </Layout>
            }
          />

          {/* Protected Routes */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Layout>
                  <Dashboard />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/team-registration"
            element={
              <ProtectedRoute>
                <Layout>
                  <TeamRegistration />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/round1"
            element={
              <ProtectedRoute>
                <Layout>
                  <Round1 />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/round2"
            element={
              <ProtectedRoute>
                <Layout>
                  <Round2 />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/round3"
            element={
              <ProtectedRoute>
                <Layout>
                  <Round3 />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/results"
            element={
              <ProtectedRoute>
                <Layout>
                  <Results />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/certificates"
            element={
              <ProtectedRoute>
                <Layout>
                  <Certificates />
                </Layout>
              </ProtectedRoute>
            }
          />

          {/* Admin Routes */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute adminOnly>
                <AdminLayout>
                  <AdminDashboard />
                </AdminLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/questions"
            element={
              <ProtectedRoute adminOnly>
                <AdminLayout>
                  <AdminQuestions />
                </AdminLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/teams"
            element={
              <ProtectedRoute adminOnly>
                <AdminLayout>
                  <AdminTeams />
                </AdminLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/submissions"
            element={
              <ProtectedRoute adminOnly>
                <AdminLayout>
                  <AdminSubmissions />
                </AdminLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/certificates"
            element={
              <ProtectedRoute adminOnly>
                <AdminLayout>
                  <AdminCertificates />
                </AdminLayout>
              </ProtectedRoute>
            }
          />

          {/* 404 */}
          <Route
            path="*"
            element={
              <Layout>
                <div className="text-center py-20">
                  <h1 className="text-4xl font-bold">404 - Page Not Found</h1>
                </div>
              </Layout>
            }
          />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
