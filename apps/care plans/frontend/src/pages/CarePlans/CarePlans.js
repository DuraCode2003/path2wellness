import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useAuth } from '../../contexts/AuthContext';
import { carePlansAPI } from '../../services/api';

const CarePlans = () => {
  const { user, hasRole } = useAuth();
  const [carePlans, setCarePlans] = useState([]);
  const [filteredPlans, setFilteredPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [filters, setFilters] = useState({
    careType: '',
    status: '',
    department: '',
    search: ''
  });

  useEffect(() => {
    loadCarePlans();
  }, [user]);

  useEffect(() => {
    applyFilters();
  }, [carePlans, filters]);

  const loadCarePlans = async () => {
    try {
      setLoading(true);
      
      if (hasRole('patient')) {
        // For patients, get their specific care plans
        const response = await carePlansAPI.getPatientPlans(user._id);
        setCarePlans(response.data);
      } else if (hasRole('admin')) {
        // For admins, get all care plans
        const response = await carePlansAPI.getAllForAdmin();
        setCarePlans(response.data);
      } else {
        // For doctors and others, get all care plans for now
        const response = await carePlansAPI.getAll();
        setCarePlans(response.data);
      }
    } catch (error) {
      console.error('Load care plans error:', error);
      toast.error('Failed to load care plans');
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...carePlans];

    // Apply care type filter
    if (filters.careType) {
      filtered = filtered.filter(plan => plan.careType === filters.careType);
    }

    // Apply status filter
    if (filters.status) {
      filtered = filtered.filter(plan => plan.status === filters.status);
    }

    // Apply department filter
    if (filters.department) {
      filtered = filtered.filter(plan => plan.department === filters.department);
    }

    // Apply search filter
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      filtered = filtered.filter(plan => 
        plan.title.toLowerCase().includes(searchLower) ||
        plan.patient?.name.toLowerCase().includes(searchLower) ||
        plan.doctor?.name.toLowerCase().includes(searchLower) ||
        plan.description?.toLowerCase().includes(searchLower)
      );
    }

    setFilteredPlans(filtered);
  };

  const handleFilterChange = (filterName, value) => {
    setFilters(prev => ({
      ...prev,
      [filterName]: value
    }));
  };

  const clearFilters = () => {
    setFilters({
      careType: '',
      status: '',
      department: '',
      search: ''
    });
  };

  const handleStatusUpdate = async (planId, newStatus) => {
    try {
      await carePlansAPI.updateStatus(planId, newStatus);
      toast.success('Care plan status updated');
      loadCarePlans();
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  const handleArchivePlan = async (planId) => {
    if (window.confirm('Are you sure you want to archive this care plan?')) {
      try {
        await carePlansAPI.archive(planId);
        toast.success('Care plan archived');
        loadCarePlans();
      } catch (error) {
        toast.error('Failed to archive care plan');
      }
    }
  };

  const handleDeletePlan = async (planId) => {
    if (window.confirm('Are you sure you want to permanently delete this care plan? This action cannot be undone and will also delete all related progress logs, symptoms, and notes.')) {
      try {
        await carePlansAPI.delete(planId);
        toast.success('Care plan deleted successfully');
        loadCarePlans();
      } catch (error) {
        toast.error('Failed to delete care plan');
      }
    }
  };

  const viewPlanDetails = async (planId) => {
    try {
      const response = await carePlansAPI.getById(planId);
      setSelectedPlan(response.data);
      setShowModal(true);
    } catch (error) {
      toast.error('Failed to load plan details');
    }
  };

  if (loading) {
    return (
      <div className="loading-spinner">
        <div className="spinner"></div>
        <p>Loading care plans...</p>
      </div>
    );
  }

  return (
    <div className="care-plans-page">
      <div className="page-header">
        <div className="header-content">
          <h1>Care Plans</h1>
          <p className="page-subtitle">
            {hasRole('patient') && 'View and track your care plans'}
            {hasRole('doctor') && 'Manage patient care plans'}
            {hasRole('admin') && 'System-wide care plan management'}
          </p>
        </div>
        {(hasRole('doctor') || hasRole('admin')) && (
          <Link to="/care-plans/create" className="btn btn-primary">
            <span>➕</span> Create Care Plan
          </Link>
        )}
      </div>

      {/* Filters Section */}
      <div className="filters-section">
        <div className="filters-row">
          <div className="filter-group">
            <input
              type="text"
              placeholder="Search care plans..."
              value={filters.search}
              onChange={(e) => handleFilterChange('search', e.target.value)}
              className="search-input"
            />
          </div>
          
          <div className="filter-group">
            <select
              value={filters.careType}
              onChange={(e) => handleFilterChange('careType', e.target.value)}
              className="filter-select"
            >
              <option value="">All Care Types</option>
              <option value="pre-care">Pre-Care</option>
              <option value="post-care">Post-Care</option>
              <option value="general">General</option>
              <option value="custom">Custom</option>
            </select>
          </div>

          <div className="filter-group">
            <select
              value={filters.status}
              onChange={(e) => handleFilterChange('status', e.target.value)}
              className="filter-select"
            >
              <option value="">All Statuses</option>
              <option value="Active">Active</option>
              <option value="Completed">Completed</option>
              <option value="On Hold">On Hold</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>

          <div className="filter-group">
            <select
              value={filters.department}
              onChange={(e) => handleFilterChange('department', e.target.value)}
              className="filter-select"
            >
              <option value="">All Departments</option>
              <option value="General">General</option>
              <option value="ENT">ENT</option>
              <option value="Gynecology">Gynecology</option>
            </select>
          </div>

          <button onClick={clearFilters} className="btn btn-secondary btn-sm">
            Clear Filters
          </button>
        </div>
      </div>

      {filteredPlans.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">📋</div>
          <h3>No Care Plans Found</h3>
          <p>
            {hasRole('patient') && 'You don\'t have any care plans yet. Your doctor will create one for you.'}
            {hasRole('doctor') && 'You haven\'t created any care plans yet.'}
            {hasRole('admin') && 'No care plans in the system yet.'}
          </p>
          {(hasRole('doctor') || hasRole('admin')) && (
            <Link to="/care-plans/create" className="btn btn-primary">
              Create First Care Plan
            </Link>
          )}
        </div>
      ) : (
        <div className="care-plans-grid">
          {filteredPlans.map((plan) => (
            <CarePlanCard
              key={plan._id}
              plan={plan}
              userRole={user?.role}
              onStatusUpdate={handleStatusUpdate}
              onArchive={handleArchivePlan}
              onDelete={handleDeletePlan}
              onViewDetails={viewPlanDetails}
            />
          ))}
        </div>
      )}

      {/* Plan Details Modal */}
      {showModal && selectedPlan && (
        <PlanDetailsModal
          plan={selectedPlan}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  );
};

// Care Plan Card Component
const CarePlanCard = ({ plan, userRole, onStatusUpdate, onArchive, onDelete, onViewDetails }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'Active': return 'status-active';
      case 'Completed': return 'status-completed';
      case 'Cancelled': return 'status-cancelled';
      case 'On Hold': return 'status-on-hold';
      default: return 'status-active';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'Low': return 'priority-low';
      case 'Medium': return 'priority-medium';
      case 'High': return 'priority-high';
      case 'Critical': return 'priority-critical';
      default: return 'priority-medium';
    }
  };

  return (
    <div className="care-plan-card">
      <div className="card-header">
        <div className="plan-title">
          <h3>{plan.title}</h3>
          <div className="plan-badges">
            <span className={`status-badge ${getStatusColor(plan.status)}`}>
              {plan.status}
            </span>
            <span className={`priority-badge ${getPriorityColor(plan.priority)}`}>
              {plan.priority}
            </span>
            {plan.careType && (
              <span className={`care-type-badge care-type-${plan.careType}`}>
                {plan.careType === 'pre-care' ? 'Pre-Care' : 
                 plan.careType === 'post-care' ? 'Post-Care' : 
                 plan.careType.charAt(0).toUpperCase() + plan.careType.slice(1)}
              </span>
            )}
          </div>
        </div>
        <div className="plan-department">
          <span className="department-badge">{plan.department}</span>
        </div>
      </div>

      <div className="card-body">
        <div className="plan-info">
          <div className="info-item">
            <span className="info-label">Patient:</span>
            <span className="info-value">{plan.patient?.name}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Doctor:</span>
            <span className="info-value">{plan.doctor?.name}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Created:</span>
            <span className="info-value">
              {new Date(plan.createdAt).toLocaleDateString()}
            </span>
          </div>
        </div>

        {plan.instructions && (
          <div className="plan-preview">
            <p>{plan.instructions.substring(0, 100)}...</p>
          </div>
        )}

        <div className="plan-stats">
          <div className="stat">
            <span className="stat-number">{plan.prescriptions?.length || 0}</span>
            <span className="stat-label">Prescriptions</span>
          </div>
          <div className="stat">
            <span className="stat-number">{plan.followUps?.length || 0}</span>
            <span className="stat-label">Follow-ups</span>
          </div>
        </div>
      </div>

      <div className="card-footer">
        <button
          className="btn btn-secondary btn-sm"
          onClick={() => onViewDetails(plan._id)}
        >
          View Details
        </button>

        {(userRole === 'doctor' || userRole === 'admin') && (
          <div className="action-buttons">
            <Link
              to={`/care-plans/edit/${plan._id}`}
              className="btn btn-secondary btn-sm"
            >
              Edit
            </Link>
            <select
              value={plan.status}
              onChange={(e) => onStatusUpdate(plan._id, e.target.value)}
              className="status-select"
            >
              <option value="Active">Active</option>
              <option value="Completed">Completed</option>
              <option value="On Hold">On Hold</option>
              <option value="Cancelled">Cancelled</option>
            </select>
            <button
              className="btn btn-warning btn-sm"
              onClick={() => onArchive(plan._id)}
            >
              Archive
            </button>
            {userRole === 'admin' && (
              <button
                className="btn btn-danger btn-sm"
                onClick={() => onDelete(plan._id)}
              >
                Delete
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

// Plan Details Modal Component
const PlanDetailsModal = ({ plan, onClose }) => {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{plan.title}</h2>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>

        <div className="modal-body">
          <div className="plan-details">
            <div className="detail-section">
              <h4>Basic Information</h4>
              <div className="detail-grid">
                <div className="detail-item">
                  <label>Patient:</label>
                  <span>{plan.patient?.name}</span>
                </div>
                <div className="detail-item">
                  <label>Doctor:</label>
                  <span>{plan.doctor?.name}</span>
                </div>
                <div className="detail-item">
                  <label>Department:</label>
                  <span>{plan.department}</span>
                </div>
                <div className="detail-item">
                  <label>Priority:</label>
                  <span>{plan.priority}</span>
                </div>
                <div className="detail-item">
                  <label>Status:</label>
                  <span>{plan.status}</span>
                </div>
                <div className="detail-item">
                  <label>Created:</label>
                  <span>{new Date(plan.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            </div>

            {plan.instructions && (
              <div className="detail-section">
                <h4>Instructions</h4>
                <p>{plan.instructions}</p>
              </div>
            )}

            {plan.prescriptions && plan.prescriptions.length > 0 && (
              <div className="detail-section">
                <h4>Prescriptions</h4>
                <div className="prescription-list">
                  {plan.prescriptions.map((prescription, index) => (
                    <div key={index} className="prescription-item">
                      <div className="prescription-name">{prescription.medication}</div>
                      <div className="prescription-details">
                        {prescription.dosage} - {prescription.frequency}
                        {prescription.duration && ` for ${prescription.duration}`}
                      </div>
                      {prescription.notes && (
                        <div className="prescription-notes">{prescription.notes}</div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {plan.followUps && plan.followUps.length > 0 && (
              <div className="detail-section">
                <h4>Follow-up Appointments</h4>
                <div className="followup-list">
                  {plan.followUps.map((followUp, index) => (
                    <div key={index} className="followup-item">
                      <div className="followup-date">
                        {new Date(followUp.date).toLocaleDateString()}
                      </div>
                      <div className="followup-type">{followUp.type}</div>
                      <div className="followup-description">{followUp.description}</div>
                      <div className="followup-status">
                        {followUp.completed ? '✅ Completed' : '⏳ Pending'}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {plan.lifestyle && plan.lifestyle.length > 0 && (
              <div className="detail-section">
                <h4>Lifestyle Recommendations</h4>
                <ul className="lifestyle-list">
                  {plan.lifestyle.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarePlans;
