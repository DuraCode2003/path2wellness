import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const Sidebar = () => {
  const { user, hasRole, hasAnyRole } = useAuth();
  const location = useLocation();
  const [isCollapsed, setIsCollapsed] = useState(false);

  const menuItems = [
    {
      path: '/dashboard',
      icon: '📊',
      label: 'Dashboard',
      roles: ['patient', 'doctor', 'admin']
    },
    {
      path: '/care-plans',
      icon: '📋',
      label: 'Care Plans',
      roles: ['patient', 'doctor', 'admin']
    },
    {
      path: '/progress',
      icon: '📈',
      label: 'Progress',
      roles: ['patient']
    },
    {
      path: '/symptoms',
      icon: '🩺',
      label: 'Symptoms',
      roles: ['patient']
    },
    {
      path: '/notes',
      icon: '📝',
      label: 'Notes',
      roles: ['patient']
    },
    {
      path: '/analytics',
      icon: '📊',
      label: 'Analytics',
      roles: ['doctor', 'admin']
    },
    {
      path: '/admin',
      icon: '⚙️',
      label: 'Admin Panel',
      roles: ['admin']
    }
  ];

  const filteredMenuItems = menuItems.filter(item => 
    hasAnyRole(item.roles)
  );

  const isActive = (path) => {
    return location.pathname === path || 
           (path !== '/dashboard' && location.pathname.startsWith(path));
  };

  return (
    <aside className={`sidebar ${isCollapsed ? 'collapsed' : ''}`}>
      {/* Collapse Toggle */}
      <button
        className="collapse-toggle"
        onClick={() => setIsCollapsed(!isCollapsed)}
        title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      >
        {isCollapsed ? '→' : '←'}
      </button>

      {/* Navigation Menu */}
      <nav className="sidebar-nav">
        {filteredMenuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`nav-item ${isActive(item.path) ? 'active' : ''}`}
            title={isCollapsed ? item.label : ''}
          >
            <span className="nav-icon">{item.icon}</span>
            {!isCollapsed && <span className="nav-label">{item.label}</span>}
          </Link>
        ))}
      </nav>

      {/* User Role Badge */}
      {!isCollapsed && (
        <div className="sidebar-footer">
          <div className="role-badge">
            <span className="role-icon">
              {hasRole('admin') ? '👑' : hasRole('doctor') ? '👨‍⚕️' : '👤'}
            </span>
            <span className="role-text">{user?.role}</span>
          </div>
        </div>
      )}

      <style jsx>{`
        .sidebar {
          width: 250px;
          background: white;
          border-right: 1px solid var(--gray-200);
          display: flex;
          flex-direction: column;
          transition: width 0.3s ease;
          position: relative;
        }

        .sidebar.collapsed {
          width: 70px;
        }

        .collapse-toggle {
          position: absolute;
          top: 1rem;
          right: -12px;
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: var(--primary);
          color: white;
          border: none;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.75rem;
          z-index: 10;
          transition: background-color 0.2s;
        }

        .collapse-toggle:hover {
          background: var(--primary-dark);
        }

        .sidebar-nav {
          flex: 1;
          padding: 2rem 0;
        }

        .nav-item {
          display: flex;
          align-items: center;
          padding: 0.75rem 1.5rem;
          color: var(--gray-700);
          text-decoration: none;
          transition: all 0.2s;
          border-left: 3px solid transparent;
        }

        .nav-item:hover {
          background: var(--gray-50);
          color: var(--primary);
        }

        .nav-item.active {
          background: rgba(37, 99, 235, 0.1);
          color: var(--primary);
          border-left-color: var(--primary);
          font-weight: 500;
        }

        .nav-icon {
          font-size: 1.25rem;
          margin-right: 0.75rem;
          min-width: 20px;
          text-align: center;
        }

        .nav-label {
          font-size: 0.875rem;
          white-space: nowrap;
        }

        .sidebar.collapsed .nav-item {
          padding: 0.75rem;
          justify-content: center;
        }

        .sidebar.collapsed .nav-icon {
          margin-right: 0;
        }

        .sidebar-footer {
          padding: 1rem 1.5rem;
          border-top: 1px solid var(--gray-200);
        }

        .role-badge {
          display: flex;
          align-items: center;
          padding: 0.5rem;
          background: var(--gray-50);
          border-radius: 0.5rem;
        }

        .role-icon {
          font-size: 1rem;
          margin-right: 0.5rem;
        }

        .role-text {
          font-size: 0.75rem;
          font-weight: 500;
          color: var(--gray-600);
          text-transform: capitalize;
        }

        @media (max-width: 768px) {
          .sidebar {
            position: fixed;
            top: 60px;
            left: 0;
            height: calc(100vh - 60px);
            z-index: 50;
            transform: translateX(-100%);
            transition: transform 0.3s ease;
          }

          .sidebar.mobile-open {
            transform: translateX(0);
          }

          .collapse-toggle {
            display: none;
          }
        }
      `}</style>
    </aside>
  );
};

export default Sidebar;
