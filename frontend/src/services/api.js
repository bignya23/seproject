import axios from "axios";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000/api";

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("access_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Handle token refresh
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = localStorage.getItem("refresh_token");
        const response = await axios.post(
          `${API_URL}/auth/refresh`,
          {},
          {
            headers: { Authorization: `Bearer ${refreshToken}` },
          }
        );

        const { access_token } = response.data;
        localStorage.setItem("access_token", access_token);

        originalRequest.headers.Authorization = `Bearer ${access_token}`;
        return api(originalRequest);
      } catch (refreshError) {
        localStorage.removeItem("access_token");
        localStorage.removeItem("refresh_token");
        window.location.href = "/login";
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

// Auth APIs
export const authAPI = {
  register: (data) => api.post("/auth/register", data),
  login: (data) => api.post("/auth/login", data),
  getCurrentUser: () => api.get("/auth/me"),
  logout: () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
  },
};

// Registration APIs
export const registrationAPI = {
  registerTeam: (data) => api.post("/registration/team", data),
  updatePayment: (formData) =>
    api.put("/registration/payment", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
  getStatus: () => api.get("/registration/status"),
  getConfig: () => api.get("/registration/config"),
};

// Rounds APIs
export const roundsAPI = {
  getQuestions: (roundNumber) => api.get(`/rounds/${roundNumber}/questions`),
  submitAnswer: (roundNumber, data) =>
    api.post(`/rounds/${roundNumber}/submit`, data),
  getSubmissions: (roundNumber) =>
    api.get(`/rounds/${roundNumber}/submissions`),
  getResults: (roundNumber) => api.get(`/rounds/${roundNumber}/results`),
  getLeaderboard: (roundNumber) =>
    api.get(`/rounds/${roundNumber}/leaderboard`),
};

// Admin APIs
export const adminAPI = {
  getDashboard: () => api.get("/admin/dashboard"),
  getAllTeams: () => api.get("/admin/teams"),
  verifyPayment: (teamId, status) =>
    api.put(`/admin/teams/${teamId}/verify-payment`, { status }),
  approveTeamForRound: (teamId, roundNumber) =>
    api.put(`/admin/teams/${teamId}/approve-round/${roundNumber}`),
  rejectTeamForRound: (teamId, roundNumber) =>
    api.put(`/admin/teams/${teamId}/reject-round/${roundNumber}`),

  // Questions
  getAllQuestions: (round) =>
    api.get(`/admin/questions${round ? `?round=${round}` : ""}`),
  createQuestion: (data) => api.post("/admin/questions", data),
  updateQuestion: (id, data) => api.put(`/admin/questions/${id}`, data),
  deleteQuestion: (id) => api.delete(`/admin/questions/${id}`),

  // Submissions
  getAllSubmissions: (round, teamId) =>
    api.get("/admin/submissions", {
      params: { round, team_id: teamId },
    }),

  // Results
  calculateResults: (roundNumber) =>
    api.post(`/admin/results/calculate/${roundNumber}`),
  getRoundResults: (roundNumber) => api.get(`/admin/results/${roundNumber}`),
};

// Certificates APIs
export const certificatesAPI = {
  getMyCertificates: () => api.get("/certificates"),
  downloadCertificate: (id) =>
    api.get(`/certificates/${id}/download`, {
      responseType: "blob",
    }),
  generateCertificates: (data) => api.post("/certificates/generate", data),
};

export default api;
