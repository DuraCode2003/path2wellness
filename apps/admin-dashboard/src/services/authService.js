// Authentication service for admin dashboard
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
      
      // Check if user is admin
      if (data.data.role !== 'admin') {
        throw new Error('Access denied. Admin privileges required.');
      }
      
      // Store token and user info
      localStorage.setItem('admin_token', data.token);
      localStorage.setItem('admin_user', JSON.stringify(data.data));
      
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
      
      // Verify admin role
      if (data.data.role !== 'admin') {
        this.logout();
        return null;
      }
      
      return data.data;
    } catch (error) {
      console.error('Get current user error:', error);
      this.logout();
      return null;
    }
  }

  // Get stored token
  static getToken() {
    return localStorage.getItem('admin_token');
  }

  // Get stored user
  static getUser() {
    const userStr = localStorage.getItem('admin_user');
    return userStr ? JSON.parse(userStr) : null;
  }

  // Check if user is authenticated as admin
  static isAuthenticated() {
    // Check both admin_token and regular token for compatibility
    const adminToken = this.getToken();
    const regularToken = localStorage.getItem('token');
    const adminUser = this.getUser();
    const regularUser = localStorage.getItem('user');
    
    // If we have admin credentials, use them
    if (adminToken && adminUser && adminUser.role === 'admin') {
      return true;
    }
    
    // If we have regular credentials from profile management, check and convert
    if (regularToken && regularUser) {
      try {
        const user = JSON.parse(regularUser);
        if (user.role === 'admin') {
          // Convert regular auth to admin auth
          localStorage.setItem('admin_token', regularToken);
          localStorage.setItem('admin_user', regularUser);
          return true;
        }
      } catch (error) {
        console.error('Error parsing user data:', error);
      }
    }
    
    return false;
  }

  // Logout
  static logout() {
    localStorage.removeItem('admin_token');
    localStorage.removeItem('admin_user');
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('role');
    // Redirect to profile management login
    window.location.href = 'http://localhost:3000/login';
  }

  // Get headers with authentication
  static getHeaders() {
    const headers = {
      'Content-Type': 'application/json'
    };
    
    const token = this.getToken();
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
    
    return headers;
  }
}

export default AuthService;
