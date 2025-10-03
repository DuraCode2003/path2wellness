// Authentication service for doctor dashboard
class AuthService {
  static baseURL = 'http://localhost:5002/api/auth';

  // Login with credentials
  static async login(email, password) {
    try {
      const response = await fetch(`${this.baseURL}/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password })
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Login failed');
      }

      const data = await response.json();
      
      // Store token and user info
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      
      return data;
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  }

  // Get current user from token
  static async getCurrentUser() {
    try {
      const token = this.getToken();
      if (!token) return null;

      const response = await fetch(`${this.baseURL}/me`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (!response.ok) {
        this.logout();
        return null;
      }

      const data = await response.json();
      return data.user;
    } catch (error) {
      console.error('Get current user error:', error);
      this.logout();
      return null;
    }
  }

  // Get stored token
  static getToken() {
    return localStorage.getItem('token');
  }

  // Get stored user
  static getUser() {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  }

  // Check if user is authenticated
  static isAuthenticated() {
    const token = this.getToken();
    const user = this.getUser();
    return !!(token && user);
  }

  // Check if user has specific role
  static hasRole(role) {
    const user = this.getUser();
    return user && user.role === role;
  }

  // Logout
  static logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('role');
  }

  // Auto-login for testing (temporary)
  static async autoLoginDoctor() {
    try {
      return await this.login('doctor@path2wellness.com', 'Doctor123!@#');
    } catch (error) {
      console.error('Auto-login failed:', error);
      return null;
    }
  }

  // Auto-login admin for testing (temporary)
  static async autoLoginAdmin() {
    try {
      return await this.login('admin@path2wellness.com', 'Admin123!@#');
    } catch (error) {
      console.error('Auto-login failed:', error);
      return null;
    }
  }
}

export default AuthService;
