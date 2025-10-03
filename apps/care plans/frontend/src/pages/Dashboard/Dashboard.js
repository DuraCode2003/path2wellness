import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Line, Doughnut, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  BarElement,
} from 'chart.js';

import { useAuth } from '../../contexts/AuthContext';
import axios from 'axios';
import { toast } from 'react-toastify';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  BarElement
);

const Dashboard = () => {
  const { user, hasRole } = useAuth();
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, [user]);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      let endpoint = '';
      
      if (hasRole('patient')) {
        endpoint = `/api/analytics/patient/${user._id}`;
      } else if (hasRole('doctor')) {
        endpoint = `/api/analytics/doctor/${user._id}/patients`;
      } else if (hasRole('admin')) {
        endpoint = '/api/analytics/admin/overview';
      }

      const response = await axios.get(endpoint);
      setDashboardData(response.data);
    } catch (error) {
      console.error('Dashboard data error:', error);
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="loading-spinner">
        <div className="spinner"></div>
        <p>Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Welcome back, {user?.name}!</h1>
        <p className="dashboard-subtitle">
          {hasRole('patient') && 'Track your health progress and manage your care plans'}
          {hasRole('doctor') && 'Monitor your patients and manage care plans'}
          {hasRole('admin') && 'System overview and administration'}
        </p>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        <StatCard
          title="Care Plans"
          value={dashboardData?.summary?.totalCarePlans || 0}
          icon="📋"
          color="primary"
          subtitle={hasRole('patient') ? 'Your plans' : 'Total plans'}
        />
        <StatCard
          title={hasRole('patient') ? 'Active Plans' : 'Active Plans'}
          value={dashboardData?.summary?.activePlans || dashboardData?.summary?.activeCarePlans || 0}
          icon="✅"
          color="success"
          subtitle="Currently active"
        />
        <StatCard
          title={hasRole('patient') ? 'Progress Logs' : hasRole('admin') ? 'Total Users' : 'Patients'}
          value={dashboardData?.summary?.totalProgressLogs || dashboardData?.summary?.totalUsers || dashboardData?.summary?.totalPatients || 0}
          icon={hasRole('patient') ? '📈' : hasRole('admin') ? '👥' : '👤'}
          color="info"
          subtitle={hasRole('patient') ? 'Submitted' : hasRole('admin') ? 'Registered' : 'Under care'}
        />
        <StatCard
          title={hasRole('patient') ? 'Symptoms' : 'Critical Alerts'}
          value={dashboardData?.summary?.totalSymptoms || dashboardData?.summary?.criticalAlerts || 0}
          icon={hasRole('patient') ? '🩺' : '🚨'}
          color={hasRole('patient') ? 'warning' : 'danger'}
          subtitle={hasRole('patient') ? 'Reported' : 'Need attention'}
        />
      </div>

      {/* Charts Section */}
      <div className="charts-section">
        {hasRole('patient') && (
          <PatientCharts data={dashboardData} />
        )}
        {hasRole('doctor') && (
          <DoctorCharts data={dashboardData} />
        )}
        {hasRole('admin') && (
          <AdminCharts data={dashboardData} />
        )}
      </div>

      {/* Recent Activity */}
      <div className="activity-section">
        <RecentActivity data={dashboardData} userRole={user?.role} />
      </div>
    </div>
  );
};

// Stat Card Component
const StatCard = ({ title, value, icon, color, subtitle }) => (
  <div className={`stat-card stat-${color}`}>
    <div className="stat-icon">{icon}</div>
    <div className="stat-content">
      <h3 className="stat-value">{value}</h3>
      <p className="stat-title">{title}</p>
      <p className="stat-subtitle">{subtitle}</p>
    </div>
  </div>
);

// Patient Charts Component
const PatientCharts = ({ data }) => {
  const painChartData = {
    labels: data?.charts?.painLevels?.map(item => 
      new Date(item.date).toLocaleDateString()
    ) || [],
    datasets: [
      {
        label: 'Pain Level',
        data: data?.charts?.painLevels?.map(item => item.value) || [],
        borderColor: '#ef4444',
        backgroundColor: 'rgba(239, 68, 68, 0.1)',
        tension: 0.4,
      },
    ],
  };

  const moodChartData = {
    labels: Object.keys(data?.charts?.symptomsByCategory || {}),
    datasets: [
      {
        data: Object.values(data?.charts?.symptomsByCategory || {}),
        backgroundColor: [
          '#3b82f6',
          '#10b981',
          '#f59e0b',
          '#ef4444',
          '#8b5cf6',
          '#06b6d4',
        ],
      },
    ],
  };

  return (
    <>
      <div className="chart-card">
        <h3>Pain Level Trend</h3>
        <div className="chart-container">
          <Line data={painChartData} options={{ responsive: true, maintainAspectRatio: false }} />
        </div>
      </div>
      <div className="chart-card">
        <h3>Symptoms by Category</h3>
        <div className="chart-container">
          <Doughnut data={moodChartData} options={{ responsive: true, maintainAspectRatio: false }} />
        </div>
      </div>
    </>
  );
};

// Doctor Charts Component
const DoctorCharts = ({ data }) => {
  const departmentData = {
    labels: Object.keys(data?.charts?.departmentDistribution || {}),
    datasets: [
      {
        label: 'Patients by Department',
        data: Object.values(data?.charts?.departmentDistribution || {}),
        backgroundColor: ['#3b82f6', '#10b981', '#f59e0b'],
      },
    ],
  };

  const statusData = {
    labels: Object.keys(data?.charts?.carePlanStatus || {}),
    datasets: [
      {
        data: Object.values(data?.charts?.carePlanStatus || {}),
        backgroundColor: ['#10b981', '#3b82f6', '#ef4444', '#f59e0b'],
      },
    ],
  };

  return (
    <>
      <div className="chart-card">
        <h3>Department Distribution</h3>
        <div className="chart-container">
          <Bar data={departmentData} options={{ responsive: true, maintainAspectRatio: false }} />
        </div>
      </div>
      <div className="chart-card">
        <h3>Care Plan Status</h3>
        <div className="chart-container">
          <Doughnut data={statusData} options={{ responsive: true, maintainAspectRatio: false }} />
        </div>
      </div>
    </>
  );
};

// Admin Charts Component
const AdminCharts = ({ data }) => {
  const monthlyData = {
    labels: data?.charts?.monthlyActivity?.map(item => item.month) || [],
    datasets: [
      {
        label: 'Care Plans',
        data: data?.charts?.monthlyActivity?.map(item => item.carePlans) || [],
        borderColor: '#3b82f6',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
      },
      {
        label: 'Progress Logs',
        data: data?.charts?.monthlyActivity?.map(item => item.progressLogs) || [],
        borderColor: '#10b981',
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
      },
    ],
  };

  const userRoleData = {
    labels: Object.keys(data?.charts?.usersByRole || {}),
    datasets: [
      {
        data: Object.values(data?.charts?.usersByRole || {}),
        backgroundColor: ['#3b82f6', '#10b981', '#f59e0b'],
      },
    ],
  };

  return (
    <>
      <div className="chart-card">
        <h3>Monthly Activity</h3>
        <div className="chart-container">
          <Line data={monthlyData} options={{ responsive: true, maintainAspectRatio: false }} />
        </div>
      </div>
      <div className="chart-card">
        <h3>Users by Role</h3>
        <div className="chart-container">
          <Doughnut data={userRoleData} options={{ responsive: true, maintainAspectRatio: false }} />
        </div>
      </div>
    </>
  );
};

// Recent Activity Component
const RecentActivity = ({ data, userRole }) => {
  return (
    <div className="card">
      <div className="card-header">
        <h3>Recent Activity</h3>
      </div>
      <div className="card-body">
        {userRole === 'patient' && (
          <div className="activity-list">
            {data?.recentActivity?.latestProgressLog && (
              <div className="activity-item">
                <span className="activity-icon">📈</span>
                <div className="activity-content">
                  <p>Latest progress update</p>
                  <small>{new Date(data.recentActivity.latestProgressLog.createdAt).toLocaleDateString()}</small>
                </div>
              </div>
            )}
            {data?.recentActivity?.upcomingFollowUps?.slice(0, 3).map((followUp, index) => (
              <div key={index} className="activity-item">
                <span className="activity-icon">📅</span>
                <div className="activity-content">
                  <p>{followUp.description}</p>
                  <small>{new Date(followUp.date).toLocaleDateString()}</small>
                </div>
              </div>
            ))}
          </div>
        )}
        
        {userRole === 'doctor' && (
          <div className="activity-list">
            {data?.alerts?.criticalSymptoms?.slice(0, 3).map((symptom, index) => (
              <div key={index} className="activity-item alert-item">
                <span className="activity-icon">🚨</span>
                <div className="activity-content">
                  <p>Critical symptom reported</p>
                  <small>{symptom.description}</small>
                </div>
              </div>
            ))}
          </div>
        )}

        {userRole === 'admin' && (
          <div className="system-health">
            <div className="health-metric">
              <span className="metric-label">Active Users</span>
              <span className="metric-value">{data?.systemHealth?.activeUsers || 0}</span>
            </div>
            <div className="health-metric">
              <span className="metric-label">Recent Logins</span>
              <span className="metric-value">{data?.systemHealth?.recentLogins || 0}</span>
            </div>
            <div className="health-metric">
              <span className="metric-label">Critical Symptoms</span>
              <span className="metric-value critical">{data?.systemHealth?.criticalSymptoms || 0}</span>
            </div>
          </div>
        )}

        <div className="activity-footer">
          <Link to={userRole === 'admin' ? '/admin' : '/analytics'} className="btn btn-primary btn-sm">
            View All Analytics
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

// Add styles
const styles = `
  .dashboard {
    padding: 0;
  }

  .dashboard-header {
    margin-bottom: 2rem;
  }

  .dashboard-header h1 {
    font-size: 2rem;
    font-weight: 700;
    color: var(--gray-900);
    margin-bottom: 0.5rem;
  }

  .dashboard-subtitle {
    color: var(--gray-600);
    font-size: 1rem;
  }

  .stats-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 1.5rem;
    margin-bottom: 2rem;
  }

  .stat-card {
    background: white;
    border-radius: 0.75rem;
    padding: 1.5rem;
    box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
    display: flex;
    align-items: center;
    gap: 1rem;
  }

  .stat-icon {
    font-size: 2.5rem;
    opacity: 0.8;
  }

  .stat-value {
    font-size: 2rem;
    font-weight: 700;
    margin: 0;
    color: var(--gray-900);
  }

  .stat-title {
    font-size: 0.875rem;
    font-weight: 500;
    color: var(--gray-600);
    margin: 0.25rem 0 0 0;
  }

  .stat-subtitle {
    font-size: 0.75rem;
    color: var(--gray-500);
    margin: 0;
  }

  .charts-section {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
    gap: 1.5rem;
    margin-bottom: 2rem;
  }

  .chart-card {
    background: white;
    border-radius: 0.75rem;
    padding: 1.5rem;
    box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
  }

  .chart-card h3 {
    margin: 0 0 1rem 0;
    font-size: 1.125rem;
    font-weight: 600;
    color: var(--gray-900);
  }

  .chart-container {
    height: 300px;
    position: relative;
  }

  .activity-section {
    margin-bottom: 2rem;
  }

  .activity-list {
    space-y: 1rem;
  }

  .activity-item {
    display: flex;
    align-items: center;
    gap: 1rem;
    padding: 0.75rem 0;
    border-bottom: 1px solid var(--gray-200);
  }

  .activity-item:last-child {
    border-bottom: none;
  }

  .activity-item.alert-item {
    background: rgba(239, 68, 68, 0.05);
    padding: 0.75rem;
    border-radius: 0.5rem;
    border: 1px solid rgba(239, 68, 68, 0.2);
  }

  .activity-icon {
    font-size: 1.25rem;
  }

  .activity-content p {
    margin: 0;
    font-weight: 500;
    color: var(--gray-900);
  }

  .activity-content small {
    color: var(--gray-500);
    font-size: 0.75rem;
  }

  .system-health {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: 1rem;
  }

  .health-metric {
    text-align: center;
    padding: 1rem;
    background: var(--gray-50);
    border-radius: 0.5rem;
  }

  .metric-label {
    display: block;
    font-size: 0.75rem;
    color: var(--gray-600);
    margin-bottom: 0.5rem;
  }

  .metric-value {
    display: block;
    font-size: 1.5rem;
    font-weight: 700;
    color: var(--gray-900);
  }

  .metric-value.critical {
    color: var(--danger);
  }

  .activity-footer {
    margin-top: 1rem;
    padding-top: 1rem;
    border-top: 1px solid var(--gray-200);
    text-align: center;
  }

  @media (max-width: 768px) {
    .stats-grid {
      grid-template-columns: 1fr;
    }

    .charts-section {
      grid-template-columns: 1fr;
    }

    .system-health {
      grid-template-columns: 1fr;
    }
  }
`;

// Inject styles
if (typeof document !== 'undefined') {
  const styleSheet = document.createElement('style');
  styleSheet.textContent = styles;
  document.head.appendChild(styleSheet);
}
