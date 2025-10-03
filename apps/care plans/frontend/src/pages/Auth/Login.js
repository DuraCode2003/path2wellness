import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { authAPI } from '../../services/api';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [creatingUsers, setCreatingUsers] = useState(false);

  const { login, loading, error, isAuthenticated, clearError } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/dashboard';

  useEffect(() => {
    if (isAuthenticated) {
      navigate(from, { replace: true });
    }
  }, [isAuthenticated, navigate, from]);

  useEffect(() => {
    clearError();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await login(formData.email, formData.password);
    if (result.success) {
      navigate(from, { replace: true });
    }
  };

  const fillTestCredentials = (role) => {
    const credentials = {
      patient: { email: 'patient@test.com', password: 'test123' },
      doctor: { email: 'doctor@test.com', password: 'test123' },
      admin: { email: 'admin@test.com', password: 'test123' }
    };
    setFormData(credentials[role]);
  };

  const createTestUsers = async () => {
    setCreatingUsers(true);
    try {
      await authAPI.createTestUsers();
      alert('✅ Test users created successfully!\n\nYou can now login with:\n• patient@test.com / test123\n• doctor@test.com / test123\n• admin@test.com / test123');
    } catch (error) {
      alert('❌ Failed to create test users. Please check if the backend server is running.');
    } finally {
      setCreatingUsers(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        {/* Header */}
        <div className="auth-header">
          <div className="brand-logo">
            <span className="brand-icon">🏥</span>
            <h1 className="brand-title">Path2Wellness</h1>
          </div>
          <p className="auth-subtitle">Sign in to your account</p>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="alert alert-error">
            {error}
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="email" className="form-label">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="form-control"
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password" className="form-label">
              Password
            </label>
            <div className="password-input">
              <input
                type={showPassword ? 'text' : 'password'}
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="form-control"
                placeholder="Enter your password"
                required
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? '👁️' : '👁️‍🗨️'}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-primary btn-lg auth-submit"
            disabled={loading}
          >
            {loading ? (
              <>
                <div className="loading"></div>
                Signing In...
              </>
            ) : (
              'Sign In'
            )}
          </button>
        </form>

        {/* Test Accounts */}
        <div className="test-section">
          <p className="test-title">Try Test Accounts:</p>
          <div className="test-buttons">
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => fillTestCredentials('patient')}
            >
              👤 Patient
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => fillTestCredentials('doctor')}
            >
              👨‍⚕️ Doctor
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => fillTestCredentials('admin')}
            >
              👑 Admin
            </button>
          </div>
          <div className="create-test-section">
            <p className="test-subtitle">Having login issues?</p>
            <button
              type="button"
              className="btn btn-warning btn-sm"
              onClick={createTestUsers}
              disabled={creatingUsers}
            >
              {creatingUsers ? '⏳ Creating...' : '🔧 Create Test Users'}
            </button>
          </div>
        </div>

        {/* Register Link */}
        <div className="auth-footer">
          <p>
            Don't have an account?{' '}
            <Link to="/register" className="auth-link">
              Sign up here
            </Link>
          </p>
        </div>
      </div>

      <style jsx>{`
        .auth-container {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%);
          padding: 1rem;
        }

        .auth-card {
          background: white;
          border-radius: 1rem;
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
          padding: 2rem;
          width: 100%;
          max-width: 400px;
        }

        .auth-header {
          text-align: center;
          margin-bottom: 2rem;
        }

        .brand-logo {
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1rem;
        }

        .brand-icon {
          font-size: 2rem;
          margin-right: 0.5rem;
        }

        .brand-title {
          color: var(--primary);
          font-size: 1.75rem;
          font-weight: 700;
          margin: 0;
        }

        .auth-subtitle {
          color: var(--gray-600);
          margin: 0;
        }

        .auth-form {
          margin-bottom: 1.5rem;
        }

        .password-input {
          position: relative;
        }

        .password-toggle {
          position: absolute;
          right: 0.75rem;
          top: 50%;
          transform: translateY(-50%);
          background: none;
          border: none;
          cursor: pointer;
          font-size: 1rem;
        }

        .auth-submit {
          width: 100%;
          margin-bottom: 1rem;
        }

        .test-section {
          text-align: center;
          margin-bottom: 1.5rem;
          padding: 1rem;
          background: var(--gray-50);
          border-radius: 0.5rem;
        }

        .test-title {
          font-size: 0.875rem;
          color: var(--gray-600);
          margin-bottom: 0.75rem;
        }

        .test-buttons {
          display: flex;
          gap: 0.5rem;
          justify-content: center;
          flex-wrap: wrap;
        }

        .create-test-section {
          margin-top: 1rem;
          padding-top: 1rem;
          border-top: 1px solid var(--gray-200);
        }

        .test-subtitle {
          font-size: 0.75rem;
          color: var(--gray-500);
          margin-bottom: 0.5rem;
        }

        .auth-footer {
          text-align: center;
          padding-top: 1rem;
          border-top: 1px solid var(--gray-200);
        }

        .auth-link {
          color: var(--primary);
          text-decoration: none;
          font-weight: 500;
        }

        .auth-link:hover {
          text-decoration: underline;
        }

        @media (max-width: 480px) {
          .auth-card {
            padding: 1.5rem;
          }

          .test-buttons {
            flex-direction: column;
          }
        }
      `}</style>
    </div>
  );
};

export default Login;
