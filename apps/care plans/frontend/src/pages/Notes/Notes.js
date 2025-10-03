import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useAuth } from '../../contexts/AuthContext';

const Notes = () => {
  const { user, hasRole } = useAuth();
  const [notes, setNotes] = useState([]);
  const [carePlans, setCarePlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [editingNote, setEditingNote] = useState(null);
  const [formData, setFormData] = useState({
    carePlanId: '',
    content: '',
    type: 'general',
    isPrivate: false
  });

  useEffect(() => {
    if (hasRole('patient')) {
      loadCarePlans();
      loadNotes();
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

  const loadNotes = async () => {
    try {
      setLoading(true);
      // This endpoint would need to be implemented in the backend
      const response = await axios.get(`/api/patient/${user._id}/notes`);
      setNotes(response.data);
    } catch (error) {
      console.error('Load notes error:', error);
      // For demo, we'll use empty array
      setNotes([]);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.carePlanId) {
      toast.error('Please select a care plan');
      return;
    }

    if (!formData.content.trim()) {
      toast.error('Please enter note content');
      return;
    }

    setSubmitting(true);

    try {
      if (editingNote) {
        // Update existing note
        await axios.patch(`/api/notes/${editingNote._id}`, formData);
        toast.success('Note updated successfully!');
        setEditingNote(null);
      } else {
        // Create new note
        await axios.post(`/api/careplans/${formData.carePlanId}/notes`, formData);
        toast.success('Note saved successfully!');
      }
      
      // Reset form
      setFormData({
        carePlanId: '',
        content: '',
        type: 'general',
        isPrivate: false
      });
      
      // Reload notes
      loadNotes();
    } catch (error) {
      console.error('Submit note error:', error);
      toast.error(error.response?.data?.error || 'Failed to save note');
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (note) => {
    setEditingNote(note);
    setFormData({
      carePlanId: note.carePlan._id,
      content: note.content,
      type: note.type,
      isPrivate: note.isPrivate
    });
  };

  const handleDelete = async (noteId) => {
    if (window.confirm('Are you sure you want to delete this note?')) {
      try {
        await axios.delete(`/api/notes/${noteId}`);
        toast.success('Note deleted successfully!');
        loadNotes();
      } catch (error) {
        toast.error('Failed to delete note');
      }
    }
  };

  const cancelEdit = () => {
    setEditingNote(null);
    setFormData({
      carePlanId: '',
      content: '',
      type: 'general',
      isPrivate: false
    });
  };

  const getTypeIcon = (type) => {
    const icons = {
      general: '📝',
      medication: '💊',
      appointment: '📅',
      symptom: '🩺',
      question: '❓',
      reminder: '⏰'
    };
    return icons[type] || '📝';
  };

  const getTypeColor = (type) => {
    const colors = {
      general: 'type-general',
      medication: 'type-medication',
      appointment: 'type-appointment',
      symptom: 'type-symptom',
      question: 'type-question',
      reminder: 'type-reminder'
    };
    return colors[type] || 'type-general';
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
        <p>Loading notes...</p>
      </div>
    );
  }

  return (
    <div className="notes-page">
      <div className="page-header">
        <h1>Personal Notes</h1>
        <p className="page-subtitle">
          Keep track of your thoughts, questions, and observations
        </p>
      </div>

      <div className="notes-content">
        {/* Note Form */}
        <div className="form-section">
          <div className="card">
            <div className="card-header">
              <h3>{editingNote ? 'Edit Note' : 'Add New Note'}</h3>
              {editingNote && (
                <button
                  type="button"
                  onClick={cancelEdit}
                  className="btn btn-secondary btn-sm"
                >
                  Cancel Edit
                </button>
              )}
            </div>
            <div className="card-body">
              <form onSubmit={handleSubmit} className="note-form">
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

                {/* Note Type and Privacy */}
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="type" className="form-label">
                      Note Type
                    </label>
                    <select
                      id="type"
                      name="type"
                      value={formData.type}
                      onChange={handleChange}
                      className="form-control"
                    >
                      <option value="general">📝 General</option>
                      <option value="medication">💊 Medication</option>
                      <option value="appointment">📅 Appointment</option>
                      <option value="symptom">🩺 Symptom</option>
                      <option value="question">❓ Question</option>
                      <option value="reminder">⏰ Reminder</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <div className="checkbox-group">
                      <label className="checkbox-label">
                        <input
                          type="checkbox"
                          name="isPrivate"
                          checked={formData.isPrivate}
                          onChange={handleChange}
                          className="checkbox-input"
                        />
                        <span className="checkbox-text">
                          🔒 Private Note (only visible to you)
                        </span>
                      </label>
                    </div>
                  </div>
                </div>

                {/* Note Content */}
                <div className="form-group">
                  <label htmlFor="content" className="form-label">
                    Note Content *
                  </label>
                  <textarea
                    id="content"
                    name="content"
                    value={formData.content}
                    onChange={handleChange}
                    className="form-control"
                    rows="6"
                    placeholder="Write your note here..."
                    required
                  />
                </div>

                {/* Submit Button */}
                <div className="form-actions">
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={submitting}
                  >
                    {submitting ? (
                      <>
                        <div className="loading"></div>
                        {editingNote ? 'Updating...' : 'Saving...'}
                      </>
                    ) : (
                      editingNote ? 'Update Note' : 'Save Note'
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* Notes List */}
        <div className="notes-section">
          <div className="card">
            <div className="card-header">
              <h3>Your Notes ({notes.length})</h3>
            </div>
            <div className="card-body">
              {notes.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-state-icon">📝</div>
                  <h4>No Notes Yet</h4>
                  <p>Start by adding your first note above.</p>
                </div>
              ) : (
                <div className="notes-list">
                  {notes.map((note) => (
                    <div key={note._id} className="note-item">
                      <div className="note-header">
                        <div className="note-info">
                          <span className="note-icon">
                            {getTypeIcon(note.type)}
                          </span>
                          <div className="note-meta">
                            <div className="note-badges">
                              <span className={`type-badge ${getTypeColor(note.type)}`}>
                                {note.type}
                              </span>
                              {note.isPrivate && (
                                <span className="privacy-badge">
                                  🔒 Private
                                </span>
                              )}
                            </div>
                            <div className="note-date">
                              {new Date(note.createdAt).toLocaleDateString()} at{' '}
                              {new Date(note.createdAt).toLocaleTimeString()}
                            </div>
                            <div className="note-careplan">
                              Care Plan: {note.carePlan?.title}
                            </div>
                          </div>
                        </div>
                        <div className="note-actions">
                          <button
                            onClick={() => handleEdit(note)}
                            className="btn btn-secondary btn-sm"
                          >
                            ✏️ Edit
                          </button>
                          <button
                            onClick={() => handleDelete(note._id)}
                            className="btn btn-danger btn-sm"
                          >
                            🗑️ Delete
                          </button>
                        </div>
                      </div>

                      <div className="note-content">
                        <p>{note.content}</p>
                      </div>

                      {note.updatedAt !== note.createdAt && (
                        <div className="note-footer">
                          <small className="text-muted">
                            Last updated: {new Date(note.updatedAt).toLocaleDateString()} at{' '}
                            {new Date(note.updatedAt).toLocaleTimeString()}
                          </small>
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

      <style jsx>{`
        .notes-page {
          padding: 0;
        }

        .notes-content {
          display: grid;
          gap: 2rem;
        }

        .checkbox-group {
          display: flex;
          align-items: center;
          margin-top: 1.5rem;
        }

        .checkbox-label {
          display: flex;
          align-items: center;
          cursor: pointer;
          font-size: 0.875rem;
        }

        .checkbox-input {
          margin-right: 0.5rem;
        }

        .checkbox-text {
          color: var(--gray-700);
        }

        .notes-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .note-item {
          border: 1px solid var(--gray-200);
          border-radius: 0.5rem;
          padding: 1rem;
          background: white;
        }

        .note-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 0.75rem;
        }

        .note-info {
          display: flex;
          align-items: flex-start;
          gap: 0.75rem;
        }

        .note-icon {
          font-size: 1.25rem;
          margin-top: 0.125rem;
        }

        .note-meta {
          flex: 1;
        }

        .note-badges {
          display: flex;
          gap: 0.5rem;
          margin-bottom: 0.25rem;
        }

        .type-badge {
          padding: 0.125rem 0.5rem;
          border-radius: 0.25rem;
          font-size: 0.75rem;
          font-weight: 500;
          text-transform: capitalize;
        }

        .type-general { background: rgba(107, 114, 128, 0.1); color: var(--gray-600); }
        .type-medication { background: rgba(16, 185, 129, 0.1); color: var(--success); }
        .type-appointment { background: rgba(37, 99, 235, 0.1); color: var(--primary); }
        .type-symptom { background: rgba(239, 68, 68, 0.1); color: var(--danger); }
        .type-question { background: rgba(245, 158, 11, 0.1); color: var(--warning); }
        .type-reminder { background: rgba(139, 92, 246, 0.1); color: #8b5cf6; }

        .privacy-badge {
          padding: 0.125rem 0.5rem;
          border-radius: 0.25rem;
          font-size: 0.75rem;
          font-weight: 500;
          background: rgba(239, 68, 68, 0.1);
          color: var(--danger);
        }

        .note-date {
          font-size: 0.75rem;
          color: var(--gray-500);
          margin-bottom: 0.125rem;
        }

        .note-careplan {
          font-size: 0.75rem;
          color: var(--gray-600);
          font-weight: 500;
        }

        .note-actions {
          display: flex;
          gap: 0.5rem;
        }

        .note-content {
          margin-bottom: 0.5rem;
        }

        .note-content p {
          margin: 0;
          line-height: 1.6;
          color: var(--gray-700);
          white-space: pre-wrap;
        }

        .note-footer {
          padding-top: 0.5rem;
          border-top: 1px solid var(--gray-200);
        }

        @media (max-width: 768px) {
          .note-header {
            flex-direction: column;
            gap: 0.75rem;
          }

          .note-actions {
            align-self: flex-start;
          }
        }
      `}</style>
    </div>
  );
};

export default Notes;
