import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useAuth } from '../../contexts/AuthContext';

const Symptoms = () => {
  const { user, hasRole } = useAuth();
  const [symptoms, setSymptoms] = useState([]);
  const [carePlans, setCarePlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    carePlanId: '',
    description: '',
    severity: 'mild',
    category: 'pain',
    location: '',
    duration: '',
    frequency: 'once',
    triggers: '',
    notes: ''
  });

  useEffect(() => {
    if (hasRole('patient')) {
      loadCarePlans();
      loadSymptoms();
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

  const loadSymptoms = async () => {
    try {
      setLoading(true);
      // This endpoint would need to be implemented in the backend
      const response = await axios.get(`/api/patient/${user._id}/symptoms`);
      setSymptoms(response.data);
    } catch (error) {
      console.error('Load symptoms error:', error);
      // For demo, we'll use empty array
      setSymptoms([]);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.carePlanId) {
      toast.error('Please select a care plan');
      return;
    }

    setSubmitting(true);

    try {
      await axios.post(`/api/careplans/${formData.carePlanId}/symptoms`, formData);
      toast.success('Symptom reported successfully!');
      
      // Reset form
      setFormData({
        carePlanId: '',
        description: '',
        severity: 'mild',
        category: 'pain',
        location: '',
        duration: '',
        frequency: 'once',
        triggers: '',
        notes: ''
      });
      
      // Reload symptoms
      loadSymptoms();
    } catch (error) {
      console.error('Submit symptom error:', error);
      toast.error(error.response?.data?.error || 'Failed to report symptom');
    } finally {
      setSubmitting(false);
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'mild': return 'severity-mild';
      case 'moderate': return 'severity-moderate';
      case 'severe': return 'severity-severe';
      case 'critical': return 'severity-critical';
      default: return 'severity-mild';
    }
  };

  const getCategoryIcon = (category) => {
    const icons = {
      pain: '🩹',
      nausea: '🤢',
      fatigue: '😴',
      headache: '🤕',
      fever: '🌡️',
      breathing: '🫁',
      digestive: '🍽️',
      skin: '🧴',
      mental: '🧠',
      other: '❓'
    };
    return icons[category] || '❓';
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
        <p>Loading symptoms...</p>
      </div>
    );
  }

  return (
    <div className="symptoms-page">
      <div className="page-header">
        <h1>Symptom Reporting</h1>
        <p className="page-subtitle">
          Report and track your symptoms to help your healthcare team
        </p>
      </div>

      <div className="symptoms-content">
        {/* Symptom Form */}
        <div className="form-section">
          <div className="card">
            <div className="card-header">
              <h3>Report New Symptom</h3>
            </div>
            <div className="card-body">
              <form onSubmit={handleSubmit} className="symptom-form">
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

                {/* Symptom Description */}
                <div className="form-group">
                  <label htmlFor="description" className="form-label">
                    Symptom Description *
                  </label>
                  <textarea
                    id="description"
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    className="form-control"
                    rows="3"
                    placeholder="Describe your symptom in detail..."
                    required
                  />
                </div>

                {/* Severity and Category */}
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="severity" className="form-label">
                      Severity *
                    </label>
                    <select
                      id="severity"
                      name="severity"
                      value={formData.severity}
                      onChange={handleChange}
                      className="form-control"
                      required
                    >
                      <option value="mild">😊 Mild - Barely noticeable</option>
                      <option value="moderate">😐 Moderate - Noticeable but manageable</option>
                      <option value="severe">😰 Severe - Significantly impacts daily life</option>
                      <option value="critical">🚨 Critical - Emergency attention needed</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="category" className="form-label">
                      Category
                    </label>
                    <select
                      id="category"
                      name="category"
                      value={formData.category}
                      onChange={handleChange}
                      className="form-control"
                    >
                      <option value="pain">🩹 Pain</option>
                      <option value="nausea">🤢 Nausea</option>
                      <option value="fatigue">😴 Fatigue</option>
                      <option value="headache">🤕 Headache</option>
                      <option value="fever">🌡️ Fever</option>
                      <option value="breathing">🫁 Breathing Issues</option>
                      <option value="digestive">🍽️ Digestive</option>
                      <option value="skin">🧴 Skin Issues</option>
                      <option value="mental">🧠 Mental Health</option>
                      <option value="other">❓ Other</option>
                    </select>
                  </div>
                </div>

                {/* Location and Duration */}
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="location" className="form-label">
                      Location/Body Part
                    </label>
                    <input
                      type="text"
                      id="location"
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      className="form-control"
                      placeholder="e.g., Head, Chest, Left arm"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="duration" className="form-label">
                      Duration
                    </label>
                    <input
                      type="text"
                      id="duration"
                      name="duration"
                      value={formData.duration}
                      onChange={handleChange}
                      className="form-control"
                      placeholder="e.g., 2 hours, 3 days, ongoing"
                    />
                  </div>
                </div>

                {/* Frequency and Triggers */}
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="frequency" className="form-label">
                      Frequency
                    </label>
                    <select
                      id="frequency"
                      name="frequency"
                      value={formData.frequency}
                      onChange={handleChange}
                      className="form-control"
                    >
                      <option value="once">Once</option>
                      <option value="occasional">Occasional</option>
                      <option value="frequent">Frequent</option>
                      <option value="constant">Constant</option>
                      <option value="intermittent">Intermittent</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="triggers" className="form-label">
                      Triggers
                    </label>
                    <input
                      type="text"
                      id="triggers"
                      name="triggers"
                      value={formData.triggers}
                      onChange={handleChange}
                      className="form-control"
                      placeholder="What seems to trigger this symptom?"
                    />
                  </div>
                </div>

                {/* Additional Notes */}
                <div className="form-group">
                  <label htmlFor="notes" className="form-label">
                    Additional Notes
                  </label>
                  <textarea
                    id="notes"
                    name="notes"
                    value={formData.notes}
                    onChange={handleChange}
                    className="form-control"
                    rows="2"
                    placeholder="Any additional information..."
                  />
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
                        Reporting...
                      </>
                    ) : (
                      'Report Symptom'
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* Symptoms History */}
        <div className="history-section">
          <div className="card">
            <div className="card-header">
              <h3>Symptom History</h3>
            </div>
            <div className="card-body">
              {symptoms.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-state-icon">🩺</div>
                  <h4>No Symptoms Reported</h4>
                  <p>You haven't reported any symptoms yet.</p>
                </div>
              ) : (
                <div className="symptoms-list">
                  {symptoms.map((symptom, index) => (
                    <div key={index} className="symptom-item">
                      <div className="symptom-header">
                        <div className="symptom-info">
                          <span className="symptom-icon">
                            {getCategoryIcon(symptom.category)}
                          </span>
                          <div className="symptom-details">
                            <h4>{symptom.description}</h4>
                            <div className="symptom-meta">
                              <span className={`severity-badge ${getSeverityColor(symptom.severity)}`}>
                                {symptom.severity}
                              </span>
                              <span className="category-badge">
                                {symptom.category}
                              </span>
                              <span className="date-badge">
                                {new Date(symptom.reportedAt).toLocaleDateString()}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="symptom-body">
                        {symptom.location && (
                          <div className="symptom-field">
                            <strong>Location:</strong> {symptom.location}
                          </div>
                        )}
                        {symptom.duration && (
                          <div className="symptom-field">
                            <strong>Duration:</strong> {symptom.duration}
                          </div>
                        )}
                        {symptom.frequency && (
                          <div className="symptom-field">
                            <strong>Frequency:</strong> {symptom.frequency}
                          </div>
                        )}
                        {symptom.triggers && (
                          <div className="symptom-field">
                            <strong>Triggers:</strong> {symptom.triggers}
                          </div>
                        )}
                        {symptom.notes && (
                          <div className="symptom-field">
                            <strong>Notes:</strong> {symptom.notes}
                          </div>
                        )}
                      </div>

                      {symptom.doctorResponse && (
                        <div className="doctor-response">
                          <div className="response-header">
                            <strong>👨‍⚕️ Doctor's Response:</strong>
                          </div>
                          <p>{symptom.doctorResponse}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Symptoms;
