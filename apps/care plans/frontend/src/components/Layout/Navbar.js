import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const Navbar = () => {
  const { user, logout, getUserName, getUserInitials } = useAuth();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setIsDropdownOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-content">
        {/* Logo and Brand */}
        <div className="navbar-brand">
          <Link to="/dashboard" className="brand-link">
            <div className="brand-icon">🏥</div>
            <span className="brand-text">Path2Wellness</span>
          </Link>
        </div>

        {/* User Menu */}
        <div className="navbar-user">
          <div className="user-info">
            <span className="user-role">{user?.role?.toUpperCase()}</span>
            <span className="user-name">{getUserName()}</span>
          </div>
          
          <div className="user-dropdown">
            <button
              className="user-avatar"
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            >
              {getUserInitials()}
            </button>
            
            {isDropdownOpen && (
              <div className="dropdown-menu">
                <Link
                  to="/profile"
                  className="dropdown-item"
                  onClick={() => setIsDropdownOpen(false)}
                >
                  <span className="dropdown-icon">👤</span>
                  Profile
                </Link>
                <hr className="dropdown-divider" />
                <button
                  className="dropdown-item"
                  onClick={handleLogout}
                >
                  <span className="dropdown-icon">🚪</span>
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <style jsx>{`
        .navbar {
          background: white;
          border-bottom: 1px solid var(--gray-200);
          padding: 0;
          position: sticky;
          top: 0;
          z-index: 100;
          box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
        }

        .navbar-content {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1rem 2rem;
          max-width: 100%;
        }

        .navbar-brand {
          display: flex;
          align-items: center;
        }

        .brand-link {
          display: flex;
          align-items: center;
          text-decoration: none;
          color: var(--gray-900);
          font-weight: 600;
          font-size: 1.25rem;
        }

        .brand-icon {
          font-size: 1.5rem;
          margin-right: 0.5rem;
        }

        .brand-text {
          color: var(--primary);
        }

        .navbar-user {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .user-info {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          margin-right: 0.5rem;
        }

        .user-role {
          font-size: 0.75rem;
          color: var(--primary);
          font-weight: 500;
          letter-spacing: 0.05em;
        }

        .user-name {
          font-size: 0.875rem;
          color: var(--gray-700);
          font-weight: 500;
        }

        .user-dropdown {
          position: relative;
        }

        .user-avatar {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: var(--primary);
          color: white;
          border: none;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background-color 0.2s;
        }

        .user-avatar:hover {
          background: var(--primary-dark);
        }

        .dropdown-menu {
          position: absolute;
          top: 100%;
          right: 0;
          margin-top: 0.5rem;
          background: white;
          border: 1px solid var(--gray-200);
          border-radius: 0.5rem;
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
          min-width: 160px;
          z-index: 1000;
        }

        .dropdown-item {
          display: flex;
          align-items: center;
          width: 100%;
          padding: 0.75rem 1rem;
          text-decoration: none;
          color: var(--gray-700);
          background: none;
          border: none;
          cursor: pointer;
          transition: background-color 0.2s;
        }

        .dropdown-item:hover {
          background: var(--gray-50);
        }

        .dropdown-icon {
          margin-right: 0.5rem;
        }

        .dropdown-divider {
          margin: 0.5rem 0;
          border: none;
          border-top: 1px solid var(--gray-200);
        }

        @media (max-width: 768px) {
          .navbar-content {
            padding: 1rem;
          }

          .user-info {
            display: none;
          }

          .brand-text {
            display: none;
          }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
