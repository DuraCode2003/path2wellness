import React, { useState } from 'react';
import { X, Save } from 'lucide-react';

const FeedbackModal = ({ ticket, isOpen, onClose, onSave }) => {
  const [feedback, setFeedback] = useState(ticket?.feedback || '');
  const [doctorNotes, setDoctorNotes] = useState(ticket?.doctorNotes || '');
  const [status, setStatus] = useState(ticket?.status || 'pending');

  const handleSave = () => {
    onSave({
      feedback,
      doctorNotes,
      status
    });
    onClose();
  };

  if (!isOpen || !ticket) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center p-6 border-b">
          <h2 className="text-xl font-bold text-gray-900">
            Review Ticket: {ticket.ticketId}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Patient Info */}
          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="font-semibold text-gray-900 mb-2">Patient Information</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="font-medium">Name:</span> {ticket.patientName}
              </div>
              <div>
                <span className="font-medium">Age:</span> {ticket.age}
              </div>
              <div>
                <span className="font-medium">Gender:</span> {ticket.gender}
              </div>
              <div>
                <span className="font-medium">Severity:</span> 
                <span className={`ml-2 px-2 py-1 rounded-full text-xs ${
                  ticket.severity === 'emergency' ? 'bg-red-100 text-red-800' :
                  ticket.severity === 'urgent' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-green-100 text-green-800'
                }`}>
                  {ticket.severity}
                </span>
              </div>
            </div>
          </div>

          {/* Original Question */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Patient Question
            </label>
            <div className="bg-blue-50 p-3 rounded-lg border-l-4 border-blue-500">
              <p className="text-gray-900">{ticket.question}</p>
            </div>
          </div>

          {/* AI Response */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              AI Response
            </label>
            <div className="bg-purple-50 p-3 rounded-lg border-l-4 border-purple-500">
              <p className="text-gray-900">{ticket.aiResponse}</p>
              <p className="text-sm text-gray-600 mt-2">
                AI Confidence: {(ticket.aiConfidence * 100).toFixed(1)}%
              </p>
            </div>
          </div>

          {/* Status Update */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Update Status
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="pending">Pending</option>
              <option value="in_review">In Review</option>
              <option value="resolved">Resolved</option>
            </select>
          </div>

          {/* Doctor Notes */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Doctor Notes (Internal)
            </label>
            <textarea
              value={doctorNotes}
              onChange={(e) => setDoctorNotes(e.target.value)}
              placeholder="Add your clinical notes, observations, or recommendations..."
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              rows="4"
            />
          </div>

          {/* Feedback */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Feedback on AI Response
            </label>
            <textarea
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              placeholder="Provide feedback on the AI's response accuracy, appropriateness, and any improvements needed..."
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              rows="4"
            />
          </div>
        </div>

        <div className="flex justify-end gap-3 p-6 border-t bg-gray-50">
          <button
            onClick={onClose}
            className="btn btn-secondary"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="btn btn-primary"
          >
            <Save size={16} />
            Save Review
          </button>
        </div>
      </div>
    </div>
  );
};

export default FeedbackModal;
