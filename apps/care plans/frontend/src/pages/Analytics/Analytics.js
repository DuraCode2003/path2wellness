import React, { useState, useEffect } from 'react';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useAuth } from '../../contexts/AuthContext';

const Analytics = () => {
  const { user, hasRole } = useAuth();
  const [analyticsData, setAnalyticsData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState('30'); // days

  useEffect(() => {
    loadAnalyticsData();
  }, [user, timeRange]);

  const loadAnalyticsData = async () => {
    try {
      setLoading(true);
      let endpoint = '';
      
      if (hasRole('patient')) {
        endpoint = `/api/analytics/patient/${user._id}?days=${timeRange}`;
      } else if (hasRole('doctor')) {
        endpoint = `/api/analytics/doctor/${user._id}/patients?days=${timeRange}`;
      } else if (hasRole('admin')) {
        endpoint = `/api/analytics/admin/overview?days=${timeRange}`;
      }

      const response = await axios.get(endpoint);
      setAnalyticsData(response.data);
    } catch (error) {
      console.error('Analytics data error:', error);
      toast.error('Failed to load analytics data');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="loading-spinner">
        <div className="spinner"></div>
        <p>Loading analytics...</p>
      </div>
    );
  }

  return (
    <div className="analytics-page">
      <div className="page-header">
        <div className="header-content">
          <h1>Analytics Dashboard</h1>
          <p className="page-subtitle">
            {hasRole('patient') && 'Your health progress and insights'}
            {hasRole('doctor') && 'Patient analytics and care insights'}
            {hasRole('admin') && 'System-wide analytics and reporting'}
          </p>
        </div>
        <div className="header-controls">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="form-control time-range-select"
          >
            <option value="7">Last 7 days</option>
            <option value="30">Last 30 days</option>
            <option value="90">Last 90 days</option>
            <option value="365">Last year</option>
          </select>
        </div>
      </div>

      {hasRole('patient') && (
        <PatientAnalytics data={analyticsData} />
      )}
      {hasRole('doctor') && (
        <DoctorAnalytics data={analyticsData} />
      )}
      {hasRole('admin') && (
        <AdminAnalytics data={analyticsData} />
      )}
    </div>
  );
};

// Patient Analytics Component
const PatientAnalytics = ({ data }) => {
  const painTrendData = {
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
        fill: true,
      },
    ],
  };

  const moodData = {
    labels: ['Excellent', 'Good', 'Fair', 'Poor', 'Terrible'],
    datasets: [
      {
        data: [
          data?.charts?.moodDistribution?.excellent || 0,
          data?.charts?.moodDistribution?.good || 0,
          data?.charts?.moodDistribution?.fair || 0,
          data?.charts?.moodDistribution?.poor || 0,
          data?.charts?.moodDistribution?.terrible || 0,
        ],
        backgroundColor: [
          '#10b981',
          '#3b82f6',
          '#f59e0b',
          '#ef4444',
          '#991b1b',
        ],
      },
    ],
  };

  const symptomCategoryData = {
    labels: Object.keys(data?.charts?.symptomsByCategory || {}),
    datasets: [
      {
        label: 'Symptoms Reported',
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
    <div className="patient-analytics">
      {/* Summary Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">📋</div>
          <div className="stat-content">
            <h3>{data?.summary?.totalCarePlans || 0}</h3>
            <p>Care Plans</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📈</div>
          <div className="stat-content">
            <h3>{data?.summary?.totalProgressLogs || 0}</h3>
            <p>Progress Logs</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">🩺</div>
          <div className="stat-content">
            <h3>{data?.summary?.totalSymptoms || 0}</h3>
            <p>Symptoms Reported</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📝</div>
          <div className="stat-content">
            <h3>{data?.summary?.totalNotes || 0}</h3>
            <p>Personal Notes</p>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="charts-grid">
        <div className="chart-card">
          <h3>Pain Level Trend</h3>
          <div className="chart-container">
            <Line data={painTrendData} options={{ responsive: true, maintainAspectRatio: false }} />
          </div>
        </div>

        <div className="chart-card">
          <h3>Mood Distribution</h3>
          <div className="chart-container">
            <Doughnut data={moodData} options={{ responsive: true, maintainAspectRatio: false }} />
          </div>
        </div>

        <div className="chart-card">
          <h3>Symptoms by Category</h3>
          <div className="chart-container">
            <Bar data={symptomCategoryData} options={{ responsive: true, maintainAspectRatio: false }} />
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="activity-section">
        <div className="card">
          <div className="card-header">
            <h3>Recent Activity</h3>
          </div>
          <div className="card-body">
            <div className="activity-list">
              {data?.recentActivity?.map((activity, index) => (
                <div key={index} className="activity-item">
                  <span className="activity-icon">{activity.icon}</span>
                  <div className="activity-content">
                    <p>{activity.description}</p>
                    <small>{new Date(activity.date).toLocaleDateString()}</small>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Doctor Analytics Component
const DoctorAnalytics = ({ data }) => {
  const patientStatusData = {
    labels: Object.keys(data?.charts?.patientsByStatus || {}),
    datasets: [
      {
        data: Object.values(data?.charts?.patientsByStatus || {}),
        backgroundColor: ['#10b981', '#3b82f6', '#f59e0b', '#ef4444'],
      },
    ],
  };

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

  return (
    <div className="doctor-analytics">
      {/* Summary Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">👤</div>
          <div className="stat-content">
            <h3>{data?.summary?.totalPatients || 0}</h3>
            <p>Total Patients</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📋</div>
          <div className="stat-content">
            <h3>{data?.summary?.activeCarePlans || 0}</h3>
            <p>Active Care Plans</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">🚨</div>
          <div className="stat-content">
            <h3>{data?.summary?.criticalAlerts || 0}</h3>
            <p>Critical Alerts</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📅</div>
          <div className="stat-content">
            <h3>{data?.summary?.upcomingFollowUps || 0}</h3>
            <p>Upcoming Follow-ups</p>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="charts-grid">
        <div className="chart-card">
          <h3>Patients by Status</h3>
          <div className="chart-container">
            <Doughnut data={patientStatusData} options={{ responsive: true, maintainAspectRatio: false }} />
          </div>
        </div>

        <div className="chart-card">
          <h3>Department Distribution</h3>
          <div className="chart-container">
            <Bar data={departmentData} options={{ responsive: true, maintainAspectRatio: false }} />
          </div>
        </div>
      </div>

      {/* Critical Alerts */}
      <div className="alerts-section">
        <div className="card">
          <div className="card-header">
            <h3>Critical Alerts</h3>
          </div>
          <div className="card-body">
            {data?.alerts?.criticalSymptoms?.length > 0 ? (
              <div className="alerts-list">
                {data.alerts.criticalSymptoms.map((alert, index) => (
                  <div key={index} className="alert-item">
                    <span className="alert-icon">🚨</span>
                    <div className="alert-content">
                      <p><strong>{alert.patientName}</strong> - {alert.description}</p>
                      <small>{new Date(alert.reportedAt).toLocaleDateString()}</small>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-center text-muted">No critical alerts at this time.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// Admin Analytics Component
const AdminAnalytics = ({ data }) => {
  const userRoleData = {
    labels: Object.keys(data?.charts?.usersByRole || {}),
    datasets: [
      {
        data: Object.values(data?.charts?.usersByRole || {}),
        backgroundColor: ['#3b82f6', '#10b981', '#f59e0b'],
      },
    ],
  };

  const monthlyActivityData = {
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

  return (
    <div className="admin-analytics">
      {/* Summary Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <div className="stat-content">
            <h3>{data?.summary?.totalUsers || 0}</h3>
            <p>Total Users</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📋</div>
          <div className="stat-content">
            <h3>{data?.summary?.totalCarePlans || 0}</h3>
            <p>Total Care Plans</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📈</div>
          <div className="stat-content">
            <h3>{data?.summary?.totalProgressLogs || 0}</h3>
            <p>Progress Logs</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">🚨</div>
          <div className="stat-content">
            <h3>{data?.summary?.criticalAlerts || 0}</h3>
            <p>Critical Alerts</p>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="charts-grid">
        <div className="chart-card">
          <h3>Users by Role</h3>
          <div className="chart-container">
            <Doughnut data={userRoleData} options={{ responsive: true, maintainAspectRatio: false }} />
          </div>
        </div>

        <div className="chart-card">
          <h3>Monthly Activity Trend</h3>
          <div className="chart-container">
            <Line data={monthlyActivityData} options={{ responsive: true, maintainAspectRatio: false }} />
          </div>
        </div>
      </div>

      {/* System Health */}
      <div className="system-health-section">
        <div className="card">
          <div className="card-header">
            <h3>System Health</h3>
          </div>
          <div className="card-body">
            <div className="health-metrics">
              <div className="health-metric">
                <div className="metric-label">Active Users (24h)</div>
                <div className="metric-value">{data?.systemHealth?.activeUsers || 0}</div>
              </div>
              <div className="health-metric">
                <div className="metric-label">Recent Logins</div>
                <div className="metric-value">{data?.systemHealth?.recentLogins || 0}</div>
              </div>
              <div className="health-metric">
                <div className="metric-label">System Uptime</div>
                <div className="metric-value">99.9%</div>
              </div>
              <div className="health-metric">
                <div className="metric-label">Database Size</div>
                <div className="metric-value">{data?.systemHealth?.databaseSize || 'N/A'}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
