import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useAuth } from '../../contexts/AuthContext';
import { carePlansAPI, usersAPI } from '../../services/api';

const EditCarePlan = () => {
  const { user, hasRole } = useAuth();
  const navigate = useNavigate();
  const { id } = useParams();
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [patients, setPatients] = useState([]);
  const [formData, setFormData] = useState({
    patientId: '',
    title: '',
    description: '',
    department: 'General',
    priority: 'Medium',
    careType: 'general',
    instructions: '',
    prescriptions: [{ medication: '', dosage: '', frequency: '', duration: '', notes: '' }],
    followUps: [{ date: '', type: '', description: '' }],
    lifestyle: ['']
  });

  useEffect(() => {
    if (!hasRole('doctor') && !hasRole('admin')) {
      navigate('/dashboard');
      return;
    }
    loadCarePlan();
    loadPatients();
  }, [id]);

  const loadCarePlan = async () => {
    try {
      setInitialLoading(true);
      const response = await carePlansAPI.getById(id);
      const plan = response.data;
      
      // Check if user can edit this plan
      if (user.role !== 'admin' && plan.doctor._id !== user._id) {
        toast.error('You are not authorized to edit this care plan');
        navigate('/care-plans');
        return;
      }
      
      setFormData({
        patientId: plan.patient._id,
        title: plan.title || '',
        description: plan.description || '',
        department: plan.department || 'General',
        priority: plan.priority || 'Medium',
        careType: plan.careType || 'general',
        instructions: plan.instructions || '',
        prescriptions: plan.prescriptions?.length > 0 ? plan.prescriptions : [{ medication: '', dosage: '', frequency: '', duration: '', notes: '' }],
        followUps: plan.followUps?.length > 0 ? plan.followUps.map(f => ({
          date: f.date ? new Date(f.date).toISOString().split('T')[0] : '',
          type: f.type || '',
          description: f.description || ''
        })) : [{ date: '', type: '', description: '' }],
        lifestyle: plan.lifestyle?.length > 0 ? plan.lifestyle : ['']
      });
    } catch (error) {
      console.error('Load care plan error:', error);
      toast.error('Failed to load care plan');
      navigate('/care-plans');
    } finally {
      setInitialLoading(false);
    }
  };

  const loadPatients = async () => {
    try {
      const response = await usersAPI.getPatients();
      setPatients(response.data);
    } catch (error) {
      console.error('Load patients error:', error);
      // For demo purposes, we'll create some dummy patients
      setPatients([
        { _id: '1', name: 'John Doe', email: 'john@example.com' },
        { _id: '2', name: 'Jane Smith', email: 'jane@example.com' }
      ]);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handlePrescriptionChange = (index, field, value) => {
    const updatedPrescriptions = [...formData.prescriptions];
    updatedPrescriptions[index][field] = value;
    setFormData({
      ...formData,
      prescriptions: updatedPrescriptions
    });
  };

  const addPrescription = () => {
    setFormData({
      ...formData,
      prescriptions: [
        ...formData.prescriptions,
        { medication: '', dosage: '', frequency: '', duration: '', notes: '' }
      ]
    });
  };

  const removePrescription = (index) => {
    const updatedPrescriptions = formData.prescriptions.filter((_, i) => i !== index);
    setFormData({
      ...formData,
      prescriptions: updatedPrescriptions
    });
  };

  const handleFollowUpChange = (index, field, value) => {
    const updatedFollowUps = [...formData.followUps];
    updatedFollowUps[index][field] = value;
    setFormData({
      ...formData,
      followUps: updatedFollowUps
    });
  };

  const addFollowUp = () => {
    setFormData({
      ...formData,
      followUps: [
        ...formData.followUps,
        { date: '', type: '', description: '' }
      ]
    });
  };

  const removeFollowUp = (index) => {
    const updatedFollowUps = formData.followUps.filter((_, i) => i !== index);
    setFormData({
      ...formData,
      followUps: updatedFollowUps
    });
  };

  const handleLifestyleChange = (index, value) => {
    const updatedLifestyle = [...formData.lifestyle];
    updatedLifestyle[index] = value;
    setFormData({
      ...formData,
      lifestyle: updatedLifestyle
    });
  };

  const addLifestyleItem = () => {
    setFormData({
      ...formData,
      lifestyle: [...formData.lifestyle, '']
    });
  };

  const removeLifestyleItem = (index) => {
    const updatedLifestyle = formData.lifestyle.filter((_, i) => i !== index);
    setFormData({
      ...formData,
      lifestyle: updatedLifestyle
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Clean up data before sending
      const cleanedData = {
        ...formData,
        prescriptions: formData.prescriptions.filter(p => p.medication.trim()),
        followUps: formData.followUps.filter(f => f.date && f.type),
        lifestyle: formData.lifestyle.filter(l => l.trim())
      };

      await carePlansAPI.update(id, cleanedData);
      toast.success('Care plan updated successfully!');
      navigate('/care-plans');
    } catch (error) {
      console.error('Update care plan error:', error);
      toast.error(error.response?.data?.error || 'Failed to update care plan');
    } finally {
      setLoading(false);
    }
  };

  if (initialLoading) {
    return (
      <div className="loading-spinner">
        <div className="spinner"></div>
        <p>Loading care plan...</p>
      </div>
    );
  }

  return (
    <div className="edit-care-plan-page">
      <div className="page-header">
        <h1>Edit Care Plan</h1>
        <p className="page-subtitle">Update the care plan details</p>
      </div>

      <form onSubmit={handleSubmit} className="care-plan-form">
        {/* Basic Information */}
        <div className="form-section">
          <h3 className="section-title">Basic Information</h3>
          
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="patientId" className="form-label">
                Patient *
              </label>
              <select
                id="patientId"
                name="patientId"
                value={formData.patientId}
                onChange={handleChange}
                className="form-control"
                required
              >
                <option value="">Select Patient</option>
                {patients.map((patient) => (
                  <option key={patient._id} value={patient._id}>
                    {patient.name} ({patient.email})
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="department" className="form-label">
                Department
              </label>
              <select
                id="department"
                name="department"
                value={formData.department}
                onChange={handleChange}
                className="form-control"
              >
                <option value="General">General</option>
                <option value="ENT">ENT</option>
                <option value="Gynecology">Gynecology</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="title" className="form-label">
                Care Plan Title *
              </label>
              <input
                type="text"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="form-control"
                placeholder="e.g., ENT Post-Surgery Recovery Plan"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="priority" className="form-label">
                Priority
              </label>
              <select
                id="priority"
                name="priority"
                value={formData.priority}
                onChange={handleChange}
                className="form-control"
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
                <option value="Critical">Critical</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="careType" className="form-label">
                Care Type
              </label>
              <select
                id="careType"
                name="careType"
                value={formData.careType}
                onChange={handleChange}
                className="form-control"
              >
                <option value="general">General</option>
                <option value="pre-care">Pre-Care</option>
                <option value="post-care">Post-Care</option>
                <option value="custom">Custom</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="description" className="form-label">
              Description
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="form-control"
              rows="3"
              placeholder="Brief description of the care plan..."
            />
          </div>

          <div className="form-group">
            <label htmlFor="instructions" className="form-label">
              General Instructions *
            </label>
            <textarea
              id="instructions"
              name="instructions"
              value={formData.instructions}
              onChange={handleChange}
              className="form-control"
              rows="4"
              placeholder="Detailed care instructions for the patient..."
              required
            />
          </div>
        </div>

        {/* Prescriptions */}
        <div className="form-section">
          <div className="section-header">
            <h3 className="section-title">Prescriptions</h3>
            <button
              type="button"
              onClick={addPrescription}
              className="btn btn-secondary btn-sm"
            >
              Add Prescription
            </button>
          </div>

          {formData.prescriptions.map((prescription, index) => (
            <div key={index} className="prescription-form">
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Medication</label>
                  <input
                    type="text"
                    value={prescription.medication}
                    onChange={(e) => handlePrescriptionChange(index, 'medication', e.target.value)}
                    className="form-control"
                    placeholder="e.g., Ibuprofen"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Dosage</label>
                  <input
                    type="text"
                    value={prescription.dosage}
                    onChange={(e) => handlePrescriptionChange(index, 'dosage', e.target.value)}
                    className="form-control"
                    placeholder="e.g., 200mg"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Frequency</label>
                  <input
                    type="text"
                    value={prescription.frequency}
                    onChange={(e) => handlePrescriptionChange(index, 'frequency', e.target.value)}
                    className="form-control"
                    placeholder="e.g., Twice daily"
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Duration</label>
                  <input
                    type="text"
                    value={prescription.duration}
                    onChange={(e) => handlePrescriptionChange(index, 'duration', e.target.value)}
                    className="form-control"
                    placeholder="e.g., 7 days"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Notes</label>
                  <input
                    type="text"
                    value={prescription.notes}
                    onChange={(e) => handlePrescriptionChange(index, 'notes', e.target.value)}
                    className="form-control"
                    placeholder="Additional notes..."
                  />
                </div>
                <div className="form-group">
                  <button
                    type="button"
                    onClick={() => removePrescription(index)}
                    className="btn btn-danger btn-sm remove-btn"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Follow-ups */}
        <div className="form-section">
          <div className="section-header">
            <h3 className="section-title">Follow-up Appointments</h3>
            <button
              type="button"
              onClick={addFollowUp}
              className="btn btn-secondary btn-sm"
            >
              Add Follow-up
            </button>
          </div>

          {formData.followUps.map((followUp, index) => (
            <div key={index} className="followup-form">
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Date</label>
                  <input
                    type="date"
                    value={followUp.date}
                    onChange={(e) => handleFollowUpChange(index, 'date', e.target.value)}
                    className="form-control"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Type</label>
                  <input
                    type="text"
                    value={followUp.type}
                    onChange={(e) => handleFollowUpChange(index, 'type', e.target.value)}
                    className="form-control"
                    placeholder="e.g., Check-up, Lab work"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Description</label>
                  <input
                    type="text"
                    value={followUp.description}
                    onChange={(e) => handleFollowUpChange(index, 'description', e.target.value)}
                    className="form-control"
                    placeholder="Follow-up details..."
                  />
                </div>
                <div className="form-group">
                  <button
                    type="button"
                    onClick={() => removeFollowUp(index)}
                    className="btn btn-danger btn-sm remove-btn"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Lifestyle Recommendations */}
        <div className="form-section">
          <div className="section-header">
            <h3 className="section-title">Lifestyle Recommendations</h3>
            <button
              type="button"
              onClick={addLifestyleItem}
              className="btn btn-secondary btn-sm"
            >
              Add Recommendation
            </button>
          </div>

          {formData.lifestyle.map((item, index) => (
            <div key={index} className="lifestyle-form">
              <div className="form-row">
                <div className="form-group flex-1">
                  <input
                    type="text"
                    value={item}
                    onChange={(e) => handleLifestyleChange(index, e.target.value)}
                    className="form-control"
                    placeholder="e.g., Avoid smoking, Drink plenty of water"
                  />
                </div>
                <div className="form-group">
                  <button
                    type="button"
                    onClick={() => removeLifestyleItem(index)}
                    className="btn btn-danger btn-sm"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Form Actions */}
        <div className="form-actions">
          <button
            type="button"
            onClick={() => navigate('/care-plans')}
            className="btn btn-secondary"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="btn btn-primary"
            disabled={loading}
          >
            {loading ? (
              <>
                <div className="loading"></div>
                Updating...
              </>
            ) : (
              'Update Care Plan'
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditCarePlan;
