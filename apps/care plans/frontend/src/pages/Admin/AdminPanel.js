import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useAuth } from '../../contexts/AuthContext';

const AdminPanel = () => {
  const { user, hasRole } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [users, setUsers] = useState([]);
  const [carePlans, setCarePlans] = useState([]);
  const [auditLogs, setAuditLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (hasRole('admin')) {
      loadAdminData();
    }
  }, [user, activeTab]);

  const loadAdminData = async () => {
    try {
      setLoading(true);
      
      if (activeTab === 'users') {
        const response = await axios.get('/api/admin/users');
        setUsers(response.data);
      } else if (activeTab === 'careplans') {
        const response = await axios.get('/api/admin/careplans');
        setCarePlans(response.data);
      } else if (activeTab === 'audit') {
        const response = await axios.get('/api/admin/audit');
        setAuditLogs(response.data);
      }
    } catch (error) {
      console.error('Load admin data error:', error);
      toast.error('Failed to load admin data');
    } finally {
      setLoading(false);
    }
  };

  if (!hasRole('admin')) {
    return (
      <div className="access-denied">
        <h2>Access Denied</h2>
        <p>This page is only available to administrators.</p>
      </div>
    );
  }

  return (
    <div className="admin-panel">
      <div className="page-header">
        <h1>Admin Panel</h1>
        <p className="page-subtitle">
          System administration and management
        </p>
      </div>

      {/* Tab Navigation */}
      <div className="tab-navigation">
        <button
          className={`tab-button ${activeTab === 'overview' ? 'active' : ''}`}
          onClick={() => setActiveTab('overview')}
        >
          📊 Overview
        </button>
        <button
          className={`tab-button ${activeTab === 'users' ? 'active' : ''}`}
          onClick={() => setActiveTab('users')}
        >
          👥 Users
        </button>
        <button
          className={`tab-button ${activeTab === 'careplans' ? 'active' : ''}`}
          onClick={() => setActiveTab('careplans')}
        >
          📋 Care Plans
        </button>
        <button
          className={`tab-button ${activeTab === 'audit' ? 'active' : ''}`}
          onClick={() => setActiveTab('audit')}
        >
          📝 Audit Logs
        </button>
      </div>

      {/* Tab Content */}
      <div className="tab-content">
        {activeTab === 'overview' && <OverviewTab />}
        {activeTab === 'users' && <UsersTab users={users} loading={loading} />}
        {activeTab === 'careplans' && <CarePlansTab carePlans={carePlans} loading={loading} />}
        {activeTab === 'audit' && <AuditTab auditLogs={auditLogs} loading={loading} />}
      </div>
    </div>
  );
};

// Overview Tab Component
const OverviewTab = () => {
  const [systemStats, setSystemStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSystemStats();
  }, []);

  const loadSystemStats = async () => {
    try {
      const response = await axios.get('/api/analytics/admin/overview');
      setSystemStats(response.data);
    } catch (error) {
      console.error('Load system stats error:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading-spinner"><div className="spinner"></div></div>;
  }

  return (
    <div className="overview-tab">
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <div className="stat-content">
            <h3>{systemStats?.summary?.totalUsers || 0}</h3>
            <p>Total Users</p>
            <small>
              {systemStats?.summary?.newUsersThisMonth || 0} new this month
            </small>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📋</div>
          <div className="stat-content">
            <h3>{systemStats?.summary?.totalCarePlans || 0}</h3>
            <p>Care Plans</p>
            <small>
              {systemStats?.summary?.activeCarePlans || 0} active
            </small>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📈</div>
          <div className="stat-content">
            <h3>{systemStats?.summary?.totalProgressLogs || 0}</h3>
            <p>Progress Logs</p>
            <small>
              {systemStats?.summary?.progressLogsThisWeek || 0} this week
            </small>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">🚨</div>
          <div className="stat-content">
            <h3>{systemStats?.summary?.criticalAlerts || 0}</h3>
            <p>Critical Alerts</p>
            <small>Require attention</small>
          </div>
        </div>
      </div>

      <div className="system-health">
        <div className="card">
          <div className="card-header">
            <h3>System Health</h3>
          </div>
          <div className="card-body">
            <div className="health-indicators">
              <div className="health-item">
                <div className="health-label">Database Status</div>
                <div className="health-status status-good">✅ Healthy</div>
              </div>
              <div className="health-item">
                <div className="health-label">API Response Time</div>
                <div className="health-status status-good">✅ 120ms avg</div>
              </div>
              <div className="health-item">
                <div className="health-label">Active Sessions</div>
                <div className="health-status status-good">
                  ✅ {systemStats?.systemHealth?.activeSessions || 0}
                </div>
              </div>
              <div className="health-item">
                <div className="health-label">Storage Usage</div>
                <div className="health-status status-warning">
                  ⚠️ {systemStats?.systemHealth?.storageUsage || '65%'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Users Tab Component
const UsersTab = ({ users, loading }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = roleFilter === 'all' || user.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  if (loading) {
    return <div className="loading-spinner"><div className="spinner"></div></div>;
  }

  return (
    <div className="users-tab">
      <div className="tab-controls">
        <input
          type="text"
          placeholder="Search users..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="form-control search-input"
        />
        <select
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
          className="form-control role-filter"
        >
          <option value="all">All Roles</option>
          <option value="patient">Patients</option>
          <option value="doctor">Doctors</option>
          <option value="admin">Admins</option>
        </select>
      </div>

      <div className="users-table">
        <table className="data-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Department</th>
              <th>Joined</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map((user) => (
              <tr key={user._id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>
                  <span className={`role-badge role-${user.role}`}>
                    {user.role}
                  </span>
                </td>
                <td>{user.department || '-'}</td>
                <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                <td>
                  <span className="status-badge status-active">Active</span>
                </td>
                <td>
                  <button className="btn btn-secondary btn-sm">Edit</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// Care Plans Tab Component
const CarePlansTab = ({ carePlans, loading }) => {
  const [statusFilter, setStatusFilter] = useState('all');

  const filteredCarePlans = carePlans.filter(plan => {
    return statusFilter === 'all' || plan.status === statusFilter;
  });

  const handleDeleteCarePlan = async (planId) => {
    if (window.confirm('Are you sure you want to delete this care plan?')) {
      try {
        await axios.delete(`/api/admin/careplans/${planId}`);
        toast.success('Care plan deleted successfully');
        // Reload data would be called here
      } catch (error) {
        toast.error('Failed to delete care plan');
      }
    }
  };

  if (loading) {
    return <div className="loading-spinner"><div className="spinner"></div></div>;
  }

  return (
    <div className="careplans-tab">
      <div className="tab-controls">
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="form-control status-filter"
        >
          <option value="all">All Status</option>
          <option value="Active">Active</option>
          <option value="Completed">Completed</option>
          <option value="On Hold">On Hold</option>
          <option value="Cancelled">Cancelled</option>
        </select>
      </div>

      <div className="careplans-table">
        <table className="data-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Patient</th>
              <th>Doctor</th>
              <th>Department</th>
              <th>Priority</th>
              <th>Status</th>
              <th>Created</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredCarePlans.map((plan) => (
              <tr key={plan._id}>
                <td>{plan.title}</td>
                <td>{plan.patient?.name}</td>
                <td>{plan.doctor?.name}</td>
                <td>{plan.department}</td>
                <td>
                  <span className={`priority-badge priority-${plan.priority.toLowerCase()}`}>
                    {plan.priority}
                  </span>
                </td>
                <td>
                  <span className={`status-badge status-${plan.status.toLowerCase().replace(' ', '-')}`}>
                    {plan.status}
                  </span>
                </td>
                <td>{new Date(plan.createdAt).toLocaleDateString()}</td>
                <td>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleDeleteCarePlan(plan._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// Audit Tab Component
const AuditTab = ({ auditLogs, loading }) => {
  const [actionFilter, setActionFilter] = useState('all');

  const filteredLogs = auditLogs.filter(log => {
    return actionFilter === 'all' || log.action === actionFilter;
  });

  if (loading) {
    return <div className="loading-spinner"><div className="spinner"></div></div>;
  }

  return (
    <div className="audit-tab">
      <div className="tab-controls">
        <select
          value={actionFilter}
          onChange={(e) => setActionFilter(e.target.value)}
          className="form-control action-filter"
        >
          <option value="all">All Actions</option>
          <option value="create">Create</option>
          <option value="update">Update</option>
          <option value="delete">Delete</option>
          <option value="login">Login</option>
          <option value="logout">Logout</option>
        </select>
      </div>

      <div className="audit-table">
        <table className="data-table">
          <thead>
            <tr>
              <th>Timestamp</th>
              <th>User</th>
              <th>Action</th>
              <th>Target</th>
              <th>IP Address</th>
              <th>Details</th>
            </tr>
          </thead>
          <tbody>
            {filteredLogs.map((log) => (
              <tr key={log._id}>
                <td>{new Date(log.timestamp).toLocaleString()}</td>
                <td>{log.actor?.name || 'System'}</td>
                <td>
                  <span className={`action-badge action-${log.action}`}>
                    {log.action}
                  </span>
                </td>
                <td>{log.targetType}</td>
                <td>{log.ipAddress}</td>
                <td>
                  {log.details && (
                    <details>
                      <summary>View</summary>
                      <pre>{JSON.stringify(log.details, null, 2)}</pre>
                    </details>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminPanel;
