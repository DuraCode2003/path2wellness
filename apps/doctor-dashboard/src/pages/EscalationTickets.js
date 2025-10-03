import React, { useState, useEffect } from 'react';
import { 
  AlertTriangle, 
  Clock, 
  CheckCircle, 
  MessageSquare,
  Filter,
  Search,
  ExternalLink,
  Edit
} from 'lucide-react';
import EscalationApiService from '../services/escalationApiService';
import FeedbackModal from '../components/FeedbackModal';

const EscalationTickets = () => {
  const [tickets, setTickets] = useState([]);
  const [filteredTickets, setFilteredTickets] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterSeverity, setFilterSeverity] = useState('all');
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);

  useEffect(() => {
    loadEscalationTickets();
  }, []);

  useEffect(() => {
    filterTickets();
  }, [tickets, searchTerm, filterStatus, filterSeverity]); // eslint-disable-line react-hooks/exhaustive-deps

  const loadEscalationTickets = async () => {
    try {
      // Fetch real data from API
      const apiTickets = await EscalationApiService.getEscalationTickets();
      
      // Transform API data to match component expectations
      const transformedTickets = apiTickets.map(ticket => 
        EscalationApiService.transformTicketData(ticket)
      );
      
      setTickets(transformedTickets);
    } catch (error) {
      console.error('Failed to load escalation tickets:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterTickets = () => {
    let filtered = tickets;

    if (searchTerm) {
      filtered = filtered.filter(ticket =>
        ticket.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        ticket.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
        ticket.id.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (filterStatus !== 'all') {
      filtered = filtered.filter(ticket => ticket.status === filterStatus);
    }

    if (filterSeverity !== 'all') {
      filtered = filtered.filter(ticket => ticket.severity === filterSeverity);
    }

    setFilteredTickets(filtered);
  };

  const handleStatusUpdate = async (ticketId, newStatus, additionalData = {}) => {
    try {
      const updateData = { status: newStatus, ...additionalData };
      await EscalationApiService.updateTicket(ticketId, updateData);
      
      // Update local state
      setTickets(prev => prev.map(ticket => 
        ticket.id === ticketId 
          ? { 
              ...ticket, 
              status: newStatus,
              ...additionalData,
              ...(newStatus === 'resolved' ? { resolvedAt: new Date() } : {})
            }
          : ticket
      ));
    } catch (error) {
      console.error('Failed to update ticket status:', error);
      alert('Failed to update ticket status. Please try again.');
    }
  };

  const handleFeedbackSave = async (feedbackData) => {
    if (!selectedTicket) return;
    
    try {
      await handleStatusUpdate(selectedTicket.id, feedbackData.status, {
        doctorNotes: feedbackData.doctorNotes,
        feedback: feedbackData.feedback
      });
      
      // Update selected ticket with new data
      setSelectedTicket(prev => ({
        ...prev,
        ...feedbackData
      }));
    } catch (error) {
      console.error('Failed to save feedback:', error);
    }
  };

  const formatTimeAgo = (date) => {
    const now = new Date();
    const diff = now - date;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);
    
    if (minutes < 60) {
      return `${minutes}m ago`;
    } else if (hours < 24) {
      return `${hours}h ago`;
    } else {
      return `${days}d ago`;
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'emergency': return '#e53e3e';
      case 'urgent': return '#f59e0b';
      case 'normal': return '#48bb78';
      default: return '#6b7280';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'resolved': return <CheckCircle size={16} className="text-green-500" />;
      case 'in_review': return <MessageSquare size={16} className="text-blue-500" />;
      case 'pending': return <Clock size={16} className="text-yellow-500" />;
      default: return <Clock size={16} className="text-gray-500" />;
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="loading-spinner"></div>
        <p className="ml-4">Loading escalation tickets...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Path AI Escalation Tickets</h1>
          <p className="text-gray-600 mt-1">Critical cases escalated from AI chat system</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-500">Total: {filteredTickets.length}</span>
          <button 
            className="btn btn-primary"
            onClick={() => window.open('http://localhost:3000', '_blank')}
          >
            <ExternalLink size={16} />
            Open Path AI
          </button>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="dashboard-card">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
              <input
                type="text"
                placeholder="Search tickets..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="in_review">In Review</option>
              <option value="resolved">Resolved</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Severity</label>
            <select
              value={filterSeverity}
              onChange={(e) => setFilterSeverity(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Severity</option>
              <option value="emergency">Emergency</option>
              <option value="urgent">Urgent</option>
              <option value="normal">Normal</option>
            </select>
          </div>
          
          <div className="flex items-end">
            <button 
              onClick={() => {
                setSearchTerm('');
                setFilterStatus('all');
                setFilterSeverity('all');
              }}
              className="btn btn-secondary w-full"
            >
              <Filter size={16} />
              Clear Filters
            </button>
          </div>
        </div>
      </div>

      {/* Tickets Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Tickets List */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold">Escalation Tickets ({filteredTickets.length})</h2>
          {filteredTickets.map((ticket) => (
            <div
              key={ticket.id}
              onClick={() => setSelectedTicket(ticket)}
              className={`escalation-card dashboard-card cursor-pointer transition-all ${
                ticket.severity
              } ${selectedTicket?.id === ticket.id ? 'ring-2 ring-blue-500' : ''}`}
            >
              <div className="escalation-header">
                <div className="patient-info">
                  <div className="patient-avatar">
                    {ticket.patientName.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{ticket.patientName}</h4>
                    <p className="text-sm text-gray-600">{ticket.age} years, {ticket.gender}</p>
                    <p className="text-xs text-gray-500">ID: {ticket.id}</p>
                  </div>
                </div>
                
                <div className="flex flex-col items-end gap-2">
                  <div className="flex items-center gap-2">
                    {getStatusIcon(ticket.status)}
                    <span 
                      className="status-badge text-xs px-2 py-1 rounded-full"
                      style={{ 
                        backgroundColor: `${getSeverityColor(ticket.severity)}20`,
                        color: getSeverityColor(ticket.severity)
                      }}
                    >
                      {ticket.severity}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500">{formatTimeAgo(ticket.escalatedAt)}</p>
                </div>
              </div>
              
              <div className="escalation-content">
                <p className="text-sm text-gray-700 line-clamp-3">
                  {ticket.question.length > 150 
                    ? `${ticket.question.substring(0, 150)}...` 
                    : ticket.question
                  }
                </p>
              </div>
              
              <div className="escalation-actions">
                {ticket.status === 'pending' && (
                  <>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        handleStatusUpdate(ticket.id, 'in_review');
                      }}
                      className="btn btn-primary btn-sm"
                    >
                      Start Review
                    </button>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        handleStatusUpdate(ticket.id, 'resolved');
                      }}
                      className="btn btn-success btn-sm"
                    >
                      Mark Resolved
                    </button>
                  </>
                )}
                {ticket.status === 'in_review' && (
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      handleStatusUpdate(ticket.id, 'resolved');
                    }}
                    className="btn btn-success btn-sm"
                  >
                    Mark Resolved
                  </button>
                )}
              </div>
            </div>
          ))}
          
          {filteredTickets.length === 0 && (
            <div className="dashboard-card text-center py-8">
              <AlertTriangle className="mx-auto text-gray-400 mb-4" size={48} />
              <p className="text-gray-600">No escalation tickets found</p>
              <p className="text-sm text-gray-500 mt-2">
                {searchTerm || filterStatus !== 'all' || filterSeverity !== 'all' 
                  ? 'Try adjusting your filters' 
                  : 'All clear! No critical cases at the moment.'
                }
              </p>
            </div>
          )}
        </div>

        {/* Ticket Details */}
        <div className="dashboard-card">
          <div className="card-header">
            <h2 className="card-title">Ticket Details</h2>
          </div>
          
          {selectedTicket ? (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Patient</label>
                  <p className="text-gray-900 font-semibold">{selectedTicket.patientName}</p>
                  <p className="text-sm text-gray-600">{selectedTicket.age} years, {selectedTicket.gender}</p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700">Ticket ID</label>
                  <p className="text-gray-900 font-mono">{selectedTicket.id}</p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700">Severity</label>
                  <span 
                    className="status-badge inline-block"
                    style={{ 
                      backgroundColor: `${getSeverityColor(selectedTicket.severity)}20`,
                      color: getSeverityColor(selectedTicket.severity)
                    }}
                  >
                    {selectedTicket.severity}
                  </span>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700">Status</label>
                  <div className="flex items-center gap-2">
                    {getStatusIcon(selectedTicket.status)}
                    <span className="capitalize">{selectedTicket.status.replace('_', ' ')}</span>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700">Escalated</label>
                  <p className="text-gray-900">{formatTimeAgo(selectedTicket.escalatedAt)}</p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700">AI Confidence</label>
                  <p className="text-gray-900">{(selectedTicket.aiConfidence * 100).toFixed(1)}%</p>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Patient Question</label>
                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-gray-900">{selectedTicket.question}</p>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">AI Response</label>
                <div className="bg-blue-50 p-3 rounded-lg border-l-4 border-blue-500">
                  <p className="text-gray-900">{selectedTicket.aiResponse}</p>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Symptoms</label>
                <div className="flex flex-wrap gap-2">
                  {selectedTicket.symptoms.map((symptom, index) => (
                    <span 
                      key={index}
                      className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                    >
                      {symptom}
                    </span>
                  ))}
                </div>
              </div>
              
              {selectedTicket.resolution && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Resolution</label>
                  <div className="bg-green-50 p-3 rounded-lg border-l-4 border-green-500">
                    <p className="text-gray-900">{selectedTicket.resolution}</p>
                  </div>
                </div>
              )}
              
              <div className="flex gap-2 pt-4 border-t">
                <button 
                  onClick={() => window.open(`http://localhost:3000?session=${selectedTicket.sessionId}`, '_blank')}
                  className="btn btn-secondary"
                >
                  <MessageSquare size={16} />
                  View Chat Session
                </button>
                <button 
                  onClick={() => setShowFeedbackModal(true)}
                  className="btn btn-primary"
                >
                  <Edit size={16} />
                  Review & Feedback
                </button>
                {selectedTicket.status !== 'resolved' && (
                  <button 
                    onClick={() => handleStatusUpdate(selectedTicket.id, 'resolved')}
                    className="btn btn-success"
                  >
                    <CheckCircle size={16} />
                    Mark Resolved
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="text-center text-gray-500 py-8">
              <AlertTriangle className="mx-auto mb-4" size={48} />
              <p>Select a ticket to view details</p>
            </div>
          )}
        </div>
      </div>

      {/* Feedback Modal */}
      <FeedbackModal
        ticket={selectedTicket}
        isOpen={showFeedbackModal}
        onClose={() => setShowFeedbackModal(false)}
        onSave={handleFeedbackSave}
      />
    </div>
  );
};

export default EscalationTickets;
