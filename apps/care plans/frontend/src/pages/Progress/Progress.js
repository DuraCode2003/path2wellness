import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { Line } from 'react-chartjs-2';
import { useAuth } from '../../contexts/AuthContext';

const Progress = () => {
  const { user, hasRole } = useAuth();
  const [carePlans, setCarePlans] = useState([]);
  const [progressLogs, setProgressLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [formData, setFormData] = useState({
    carePlanId: '',
    painLevel: 0,
    mood: '',
    sleepQuality: '',
    appetiteLevel: '',
    activityLevel: '',
    notes: '',
    sideEffects: '',
    metrics: {
      bloodPressure: { systolic: '', diastolic: '' },
      heartRate: '',
      temperature: '',
      weight: '',
      oxygenSaturation: ''
    }
  });

  useEffect(() => {
    if (hasRole('patient')) {
      loadCarePlans();
      loadProgressLogs();
    }
  }, [user]);

  const loadCarePlans = async () => {
    try {
      const response = await axios.get(`/api/patient/${user._id}/careplans`);
      setCarePlans(response.data.filter(plan => plan.status === 'Active'));
    } catch (error) {
      console.error('Load care plans error:', error);
      toast.error('Failed to load care plans');
    }
  };

  const loadProgressLogs = async () => {
    try {
      setLoading(true);
      // This endpoint would need to be implemented in the backend
      const response = await axios.get(`/api/patient/${user._id}/progress`);
      setProgressLogs(response.data);
    } catch (error) {
      console.error('Load progress logs error:', error);
      // For demo, we'll use empty array
      setProgressLogs([]);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    if (name.includes('.')) {
      const [parent, child, subchild] = name.split('.');
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: subchild ? {
            ...prev[parent][child],
            [subchild]: value
          } : value
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleFileChange = (e) => {
    setSelectedFiles(Array.from(e.target.files));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.carePlanId) {
      toast.error('Please select a care plan');
      return;
    }

    setSubmitting(true);

    try {
      const submitData = new FormData();
      
      // Add form data
      Object.keys(formData).forEach(key => {
        if (key === 'metrics') {
          submitData.append(key, JSON.stringify(formData[key]));
        } else {
          submitData.append(key, formData[key]);
        }
      });

      // Add files
      selectedFiles.forEach(file => {
        submitData.append('files', file);
      });

      await axios.post(`/api/careplans/${formData.carePlanId}/feedback`, submitData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      toast.success('Progress submitted successfully!');
      
      // Reset form
      setFormData({
        carePlanId: '',
        painLevel: 0,
        mood: '',
        sleepQuality: '',
        appetiteLevel: '',
        activityLevel: '',
        notes: '',
        sideEffects: '',
        metrics: {
          bloodPressure: { systolic: '', diastolic: '' },
          heartRate: '',
          temperature: '',
          weight: '',
          oxygenSaturation: ''
        }
      });
      setSelectedFiles([]);
      
      // Reload progress logs
      loadProgressLogs();
    } catch (error) {
      console.error('Submit progress error:', error);
      toast.error(error.response?.data?.error || 'Failed to submit progress');
    } finally {
      setSubmitting(false);
    }
  };

  if (!hasRole('patient')) {
    return (
      <div className="access-denied">
        <h2>Access Denied</h2>
        <p>This page is only available to patients.</p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="loading-spinner">
        <div className="spinner"></div>
        <p>Loading progress data...</p>
      </div>
    );
  }

  // Prepare chart data
  const chartData = {
    labels: progressLogs.map(log => new Date(log.date).toLocaleDateString()),
    datasets: [
      {
        label: 'Pain Level',
        data: progressLogs.map(log => log.painLevel || 0),
        borderColor: '#ef4444',
        backgroundColor: 'rgba(239, 68, 68, 0.1)',
        tension: 0.4,
      }
    ]
  };

  return (
    <div className="progress-page">
      <div className="page-header">
        <h1>Progress Tracking</h1>
        <p className="page-subtitle">
          Track your daily health progress and recovery journey
        </p>
      </div>

      <div className="progress-content">
        {/* Progress Chart */}
        {progressLogs.length > 0 && (
          <div className="chart-section">
            <div className="card">
              <div className="card-header">
                <h3>Pain Level Trend</h3>
              </div>
              <div className="card-body">
                <div className="chart-container">
                  <Line data={chartData} options={{ responsive: true, maintainAspectRatio: false }} />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Progress Form */}
        <div className="form-section">
          <div className="card">
            <div className="card-header">
              <h3>Submit Today's Progress</h3>
            </div>
            <div className="card-body">
              <form onSubmit={handleSubmit} className="progress-form">
                {/* Care Plan Selection */}
                <div className="form-group">
                  <label htmlFor="carePlanId" className="form-label">
                    Care Plan *
                  </label>
                  <select
                    id="carePlanId"
                    name="carePlanId"
                    value={formData.carePlanId}
                    onChange={handleChange}
                    className="form-control"
                    required
                  >
                    <option value="">Select Care Plan</option>
                    {carePlans.map(plan => (
                      <option key={plan._id} value={plan._id}>
                        {plan.title}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Pain Level */}
                <div className="form-group">
                  <label htmlFor="painLevel" className="form-label">
                    Pain Level (0-10): {formData.painLevel}
                  </label>
                  <input
                    type="range"
                    id="painLevel"
                    name="painLevel"
                    min="0"
                    max="10"
                    value={formData.painLevel}
                    onChange={handleChange}
                    className="form-range"
                  />
                  <div className="range-labels">
                    <span>No Pain</span>
                    <span>Severe Pain</span>
                  </div>
                </div>

                {/* Mood and Quality Metrics */}
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="mood" className="form-label">Mood</label>
                    <select
                      id="mood"
                      name="mood"
                      value={formData.mood}
                      onChange={handleChange}
                      className="form-control"
                    >
                      <option value="">Select Mood</option>
                      <option value="excellent">😄 Excellent</option>
                      <option value="good">🙂 Good</option>
                      <option value="fair">😐 Fair</option>
                      <option value="poor">🙁 Poor</option>
                      <option value="terrible">😢 Terrible</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="sleepQuality" className="form-label">Sleep Quality</label>
                    <select
                      id="sleepQuality"
                      name="sleepQuality"
                      value={formData.sleepQuality}
                      onChange={handleChange}
                      className="form-control"
                    >
                      <option value="">Select Quality</option>
                      <option value="excellent">Excellent</option>
                      <option value="good">Good</option>
                      <option value="fair">Fair</option>
                      <option value="poor">Poor</option>
                      <option value="terrible">Terrible</option>
                    </select>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="appetiteLevel" className="form-label">Appetite</label>
                    <select
                      id="appetiteLevel"
                      name="appetiteLevel"
                      value={formData.appetiteLevel}
                      onChange={handleChange}
                      className="form-control"
                    >
                      <option value="">Select Appetite</option>
                      <option value="excellent">Excellent</option>
                      <option value="good">Good</option>
                      <option value="fair">Fair</option>
                      <option value="poor">Poor</option>
                      <option value="terrible">Terrible</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="activityLevel" className="form-label">Activity Level</label>
                    <select
                      id="activityLevel"
                      name="activityLevel"
                      value={formData.activityLevel}
                      onChange={handleChange}
                      className="form-control"
                    >
                      <option value="">Select Activity</option>
                      <option value="very_active">Very Active</option>
                      <option value="active">Active</option>
                      <option value="moderate">Moderate</option>
                      <option value="low">Low</option>
                      <option value="bedridden">Bedridden</option>
                    </select>
                  </div>
                </div>

                {/* Health Metrics */}
                <div className="metrics-section">
                  <h4>Health Metrics (Optional)</h4>
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Blood Pressure</label>
                      <div className="bp-inputs">
                        <input
                          type="number"
                          name="metrics.bloodPressure.systolic"
                          value={formData.metrics.bloodPressure.systolic}
                          onChange={handleChange}
                          className="form-control"
                          placeholder="Systolic"
                        />
                        <span>/</span>
                        <input
                          type="number"
                          name="metrics.bloodPressure.diastolic"
                          value={formData.metrics.bloodPressure.diastolic}
                          onChange={handleChange}
                          className="form-control"
                          placeholder="Diastolic"
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label htmlFor="heartRate" className="form-label">Heart Rate (bpm)</label>
                      <input
                        type="number"
                        id="heartRate"
                        name="metrics.heartRate"
                        value={formData.metrics.heartRate}
                        onChange={handleChange}
                        className="form-control"
                        placeholder="72"
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="temperature" className="form-label">Temperature (°F)</label>
                      <input
                        type="number"
                        step="0.1"
                        id="temperature"
                        name="metrics.temperature"
                        value={formData.metrics.temperature}
                        onChange={handleChange}
                        className="form-control"
                        placeholder="98.6"
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="weight" className="form-label">Weight (lbs)</label>
                      <input
                        type="number"
                        step="0.1"
                        id="weight"
                        name="metrics.weight"
                        value={formData.metrics.weight}
                        onChange={handleChange}
                        className="form-control"
                        placeholder="150"
                      />
                    </div>
                  </div>
                </div>

                {/* Notes and Side Effects */}
                <div className="form-group">
                  <label htmlFor="notes" className="form-label">Daily Notes</label>
                  <textarea
                    id="notes"
                    name="notes"
                    value={formData.notes}
                    onChange={handleChange}
                    className="form-control"
                    rows="3"
                    placeholder="How are you feeling today? Any observations..."
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="sideEffects" className="form-label">Side Effects</label>
                  <textarea
                    id="sideEffects"
                    name="sideEffects"
                    value={formData.sideEffects}
                    onChange={handleChange}
                    className="form-control"
                    rows="2"
                    placeholder="Any side effects from medications..."
                  />
                </div>

                {/* File Upload */}
                <div className="form-group">
                  <label htmlFor="files" className="form-label">
                    Upload Files (Reports, Images)
                  </label>
                  <input
                    type="file"
                    id="files"
                    multiple
                    onChange={handleFileChange}
                    className="form-control"
                    accept="image/*,.pdf,.doc,.docx"
                  />
                  {selectedFiles.length > 0 && (
                    <div className="file-list">
                      {selectedFiles.map((file, index) => (
                        <div key={index} className="file-item">
                          📎 {file.name} ({(file.size / 1024 / 1024).toFixed(2)} MB)
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Submit Button */}
                <div className="form-actions">
                  <button
                    type="submit"
                    className="btn btn-primary btn-lg"
                    disabled={submitting}
                  >
                    {submitting ? (
                      <>
                        <div className="loading"></div>
                        Submitting...
                      </>
                    ) : (
                      'Submit Progress'
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* Recent Progress Logs */}
        {progressLogs.length > 0 && (
          <div className="logs-section">
            <div className="card">
              <div className="card-header">
                <h3>Recent Progress Logs</h3>
              </div>
              <div className="card-body">
                <div className="progress-logs">
                  {progressLogs.slice(0, 5).map((log, index) => (
                    <div key={index} className="progress-log-item">
                      <div className="log-date">
                        {new Date(log.date).toLocaleDateString()}
                      </div>
                      <div className="log-content">
                        <div className="log-metrics">
                          <span className="metric">Pain: {log.painLevel}/10</span>
                          {log.mood && <span className="metric">Mood: {log.mood}</span>}
                          {log.sleepQuality && <span className="metric">Sleep: {log.sleepQuality}</span>}
                        </div>
                        {log.notes && <p className="log-notes">{log.notes}</p>}
                        {log.sideEffects && (
                          <p className="log-side-effects">
                            <strong>Side Effects:</strong> {log.sideEffects}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Progress;
