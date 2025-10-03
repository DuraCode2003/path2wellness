import AuthService from './authService';

// Base API service for admin dashboard
class ApiService {
  static baseURL = 'http://localhost:5002/api';

  // Generic API request method
  static async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const config = {
      headers: AuthService.getHeaders(),
      ...options
    };

    try {
      const response = await fetch(url, config);
      
      if (response.status === 401) {
        AuthService.logout();
        throw new Error('Authentication required');
      }

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || `HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error(`API request failed: ${endpoint}`, error);
      throw error;
    }
  }

  // GET request
  static async get(endpoint) {
    return this.request(endpoint, { method: 'GET' });
  }

  // POST request
  static async post(endpoint, data) {
    return this.request(endpoint, {
      method: 'POST',
      body: JSON.stringify(data)
    });
  }

  // PUT request
  static async put(endpoint, data) {
    return this.request(endpoint, {
      method: 'PUT',
      body: JSON.stringify(data)
    });
  }

  // DELETE request
  static async delete(endpoint) {
    return this.request(endpoint, { method: 'DELETE' });
  }
}

// User Management API
export class UserAPI extends ApiService {
  // Get all users
  static async getUsers(filters = {}) {
    const queryParams = new URLSearchParams();
    
    if (filters.role) queryParams.append('role', filters.role);
    if (filters.search) queryParams.append('search', filters.search);
    if (filters.status) queryParams.append('status', filters.status);
    
    const query = queryParams.toString();
    return this.get(`/users${query ? `?${query}` : ''}`);
  }

  // Get single user
  static async getUser(userId) {
    return this.get(`/users/${userId}`);
  }

  // Create new user
  static async createUser(userData) {
    return this.post('/users', userData);
  }

  // Update user
  static async updateUser(userId, userData) {
    return this.put(`/users/${userId}`, userData);
  }

  // Delete user
  static async deleteUser(userId) {
    return this.delete(`/users/${userId}`);
  }

  // Get user statistics
  static async getUserStats() {
    return this.get('/users/stats/overview');
  }
}

// Escalation Tickets API
export class EscalationAPI extends ApiService {
  // Get all escalation tickets
  static async getTickets(filters = {}) {
    const queryParams = new URLSearchParams();
    
    if (filters.status) queryParams.append('status', filters.status);
    if (filters.severity) queryParams.append('severity', filters.severity);
    if (filters.priority) queryParams.append('priority', filters.priority);
    if (filters.search) queryParams.append('search', filters.search);
    if (filters.page) queryParams.append('page', filters.page);
    if (filters.limit) queryParams.append('limit', filters.limit);
    
    const query = queryParams.toString();
    return this.get(`/escalation-tickets${query ? `?${query}` : ''}`);
  }

  // Get single ticket
  static async getTicket(ticketId) {
    return this.get(`/escalation-tickets/${ticketId}`);
  }

  // Update ticket
  static async updateTicket(ticketId, updates) {
    return this.put(`/escalation-tickets/${ticketId}`, updates);
  }

  // Delete/resolve ticket
  static async resolveTicket(ticketId) {
    return this.delete(`/escalation-tickets/${ticketId}`);
  }

  // Get ticket statistics
  static async getTicketStats() {
    return this.get('/escalation-tickets/stats/overview');
  }
}

// System Analytics API
export class AnalyticsAPI extends ApiService {
  // Get dashboard statistics
  static async getDashboardStats() {
    try {
      const [userStats, ticketStats] = await Promise.all([
        UserAPI.getUserStats(),
        EscalationAPI.getTicketStats()
      ]);

      return {
        users: userStats.data || {},
        tickets: ticketStats.data || {}
      };
    } catch (error) {
      console.error('Failed to fetch dashboard stats:', error);
      return {
        users: {},
        tickets: {}
      };
    }
  }

  // Get system health
  static async getSystemHealth() {
    return this.get('/health');
  }
}

export default ApiService;
