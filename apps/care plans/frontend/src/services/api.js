import axios from 'axios';

// Create axios instance with base configuration
const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:4000/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API calls
export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
  getProfile: () => api.get('/auth/me'),
  createTestUsers: () => api.post('/test/seed-users'),
};

// Care Plans API
export const carePlansAPI = {
  getAll: () => api.get('/careplans'),
  getById: (id) => api.get(`/careplans/${id}`),
  getPatientPlans: (patientId) => api.get(`/patient/${patientId}/careplans`),
  getAllForAdmin: () => api.get('/admin/careplans'),
  create: (data) => api.post('/careplans', data),
  update: (id, data) => api.patch(`/careplans/${id}`, data),
  updateStatus: (id, status) => api.patch(`/careplans/${id}/status`, { status }),
  archive: (id) => api.patch(`/careplans/${id}/archive`, { actorId: 'current_user' }),
  delete: (id) => api.delete(`/careplans/${id}`),
};

// Users API
export const usersAPI = {
  getPatients: () => api.get('/users?role=patient'),
  getAll: () => api.get('/users'),
  getById: (id) => api.get(`/users/${id}`),
  update: (id, data) => api.patch(`/users/${id}`, data),
  delete: (id) => api.delete(`/users/${id}`),
};

// Health check
export const healthCheck = () => api.get('/health');

export default api;