// API service for escalation tickets with authentication
class EscalationApiService {
  static baseURL = 'http://localhost:5002/api/escalation-tickets';
  static authToken = null;

  // Set authentication token
  static setAuthToken(token) {
    this.authToken = token;
  }

  // Get headers with authentication
  static getHeaders() {
    const headers = {
      'Content-Type': 'application/json'
    };
    
    if (this.authToken) {
      headers['Authorization'] = `Bearer ${this.authToken}`;
    }
    
    return headers;
  }

  // Fetch all escalation tickets
  static async getEscalationTickets(filters = {}) {
    try {
      const queryParams = new URLSearchParams();
      
      if (filters.status) queryParams.append('status', filters.status);
      if (filters.severity) queryParams.append('severity', filters.severity);
      if (filters.search) queryParams.append('search', filters.search);

      const url = `${this.baseURL}?${queryParams.toString()}`;
      const response = await fetch(url, {
        headers: this.getHeaders()
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      return data.success ? data.data : [];
    } catch (error) {
      console.error('Error fetching escalation tickets:', error);
      return [];
    }
  }

  // Get single ticket by ID
  static async getTicket(ticketId) {
    try {
      const response = await fetch(`${this.baseURL}/${ticketId}`, {
        headers: this.getHeaders()
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      return data.success ? data.data : null;
    } catch (error) {
      console.error('Error fetching ticket:', error);
      return null;
    }
  }

  // Update ticket status and add feedback
  static async updateTicket(ticketId, updates) {
    try {
      const response = await fetch(`${this.baseURL}/${ticketId}`, {
        method: 'PUT',
        headers: this.getHeaders(),
        body: JSON.stringify(updates)
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      return data.success ? data.data : null;
    } catch (error) {
      console.error('Error updating ticket:', error);
      throw error;
    }
  }

  // Mark ticket as resolved
  static async resolveTicket(ticketId) {
    try {
      const response = await fetch(`${this.baseURL}/${ticketId}`, {
        method: 'DELETE',
        headers: this.getHeaders()
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      return data.success;
    } catch (error) {
      console.error('Error resolving ticket:', error);
      throw error;
    }
  }

  // Transform API data to match component expectations
  static transformTicketData(apiTicket) {
    return {
      id: apiTicket._id,
      ticketId: apiTicket.ticketId,
      patientId: apiTicket.patient?.sessionId || apiTicket.patient?.userId || 'unknown',
      patientName: apiTicket.patient?.name || 
                  (apiTicket.patient?.userId ? 
                   `${apiTicket.patient.userId.firstName} ${apiTicket.patient.userId.lastName}` : 
                   'Anonymous Patient'),
      age: apiTicket.patient?.age || 'Unknown',
      gender: apiTicket.patient?.gender || 'Unknown',
      question: apiTicket.interaction?.question || 'No question provided',
      aiResponse: apiTicket.interaction?.aiResponse || 'No AI response',
      severity: apiTicket.severity || 'normal',
      status: apiTicket.status || 'pending',
      escalatedAt: new Date(apiTicket.createdAt),
      resolvedAt: apiTicket.resolution?.resolvedAt ? new Date(apiTicket.resolution.resolvedAt) : null,
      sessionId: apiTicket.patient?.sessionId || 'unknown',
      aiConfidence: apiTicket.interaction?.confidence || 0.85,
      symptoms: apiTicket.symptoms || [],
      category: apiTicket.category || 'General',
      doctorNotes: apiTicket.doctorNotes || '',
      feedback: apiTicket.feedback || '',
      assignedDoctor: apiTicket.assignedTo ? 
                     `${apiTicket.assignedTo.firstName} ${apiTicket.assignedTo.lastName}` : 
                     'Unassigned',
      priority: apiTicket.priority || 'medium',
      dueDate: apiTicket.dueDate ? new Date(apiTicket.dueDate) : null,
      resolution: apiTicket.resolution?.notes || '',
      vitalSigns: {
        heartRate: 'Not provided',
        bloodPressure: 'Not provided',
        temperature: 'Not provided'
      }
    };
  }
}

export default EscalationApiService;
