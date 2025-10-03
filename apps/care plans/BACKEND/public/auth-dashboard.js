// Enhanced Path2Wellness Dashboard with Authentication
class Path2WellnessApp {
  constructor() {
    this.token = localStorage.getItem('token');
    this.user = null;
    this.charts = {};
    this.init();
  }

  async init() {
    if (!this.token) {
      this.showLogin();
      return;
    }

    try {
      await this.loadUser();
      this.setupUI();
      this.loadDashboard();
    } catch (error) {
      console.error('Init error:', error);
      this.showLogin();
    }
  }

  showLogin() {
    document.body.innerHTML = `
      <div style="min-height: 100vh; display: flex; align-items: center; justify-content: center; background: var(--dark);">
        <div class="card" style="width: 400px; max-width: 90vw;">
          <h2 style="text-align: center; margin-bottom: 24px;">Path2Wellness Login</h2>
          <div id="loginAlert"></div>
          <form id="loginForm">
            <div class="form-group">
              <label>Email</label>
              <input type="email" id="loginEmail" required value="patient@test.com">
            </div>
            <div class="form-group">
              <label>Password</label>
              <input type="password" id="loginPassword" required value="test123">
            </div>
            <button type="submit" class="btn" style="width: 100%;">Login</button>
          </form>
          <hr style="margin: 24px 0; border: none; border-top: 1px solid #374151;">
          <div style="text-align: center;">
            <p>Test Accounts:</p>
            <button class="btn secondary" onclick="app.fillLogin('patient@test.com', 'test123')">Patient</button>
            <button class="btn secondary" onclick="app.fillLogin('doctor@test.com', 'test123')">Doctor</button>
            <button class="btn secondary" onclick="app.fillLogin('admin@test.com', 'test123')">Admin</button>
          </div>
          <div style="text-align: center; margin-top: 16px;">
            <button class="btn warning" onclick="app.seedUsers()">Create Test Users</button>
          </div>
        </div>
      </div>
    `;

    document.getElementById('loginForm').onsubmit = (e) => this.handleLogin(e);
  }

  fillLogin(email, password) {
    document.getElementById('loginEmail').value = email;
    document.getElementById('loginPassword').value = password;
  }

  async seedUsers() {
    try {
      const response = await fetch('/api/test/seed-users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });
      
      if (response.ok) {
        this.showAlert('loginAlert', 'Test users created successfully!', 'success');
      } else {
        const error = await response.json();
        this.showAlert('loginAlert', error.error || 'Failed to create test users', 'error');
      }
    } catch (error) {
      this.showAlert('loginAlert', 'Network error: ' + error.message, 'error');
    }
  }

  async handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (response.ok) {
        this.token = data.token;
        this.user = data.user;
        localStorage.setItem('token', this.token);
        location.reload(); // Reload to show dashboard
      } else {
        this.showAlert('loginAlert', data.error || 'Login failed', 'error');
      }
    } catch (error) {
      this.showAlert('loginAlert', 'Network error: ' + error.message, 'error');
    }
  }

  async loadUser() {
    const response = await fetch('/api/auth/me', {
      headers: { 'Authorization': `Bearer ${this.token}` }
    });

    if (!response.ok) {
      throw new Error('Failed to load user');
    }

    const data = await response.json();
    this.user = data.user;
  }

  setupUI() {
    // Update user info in navbar
    document.getElementById('userName').textContent = this.user.name;
    document.getElementById('userRole').textContent = this.user.role.toUpperCase();
    document.getElementById('userAvatar').textContent = this.user.name.charAt(0).toUpperCase();

    // Show/hide navigation based on role
    if (this.user.role !== 'admin') {
      document.getElementById('adminNav').style.display = 'none';
    }

    // Setup event listeners
    this.setupEventListeners();
  }

  setupEventListeners() {
    // Pain level slider
    const painSlider = document.getElementById('painLevel');
    const painValue = document.getElementById('painLevelValue');
    if (painSlider && painValue) {
      painSlider.oninput = () => painValue.textContent = painSlider.value;
    }

    // File upload
    const fileUpload = document.getElementById('fileUpload');
    const fileInput = document.getElementById('fileInput');
    if (fileUpload && fileInput) {
      fileUpload.onclick = () => fileInput.click();
      fileInput.onchange = () => this.handleFileSelection();
      
      // Drag and drop
      fileUpload.ondragover = (e) => {
        e.preventDefault();
        fileUpload.classList.add('dragover');
      };
      fileUpload.ondragleave = () => fileUpload.classList.remove('dragover');
      fileUpload.ondrop = (e) => {
        e.preventDefault();
        fileUpload.classList.remove('dragover');
        fileInput.files = e.dataTransfer.files;
        this.handleFileSelection();
      };
    }

    // Forms
    const forms = ['carePlanForm', 'progressForm', 'symptomForm', 'noteForm'];
    forms.forEach(formId => {
      const form = document.getElementById(formId);
      if (form) {
        form.onsubmit = (e) => this.handleFormSubmit(e, formId);
      }
    });
  }

  handleFileSelection() {
    const fileInput = document.getElementById('fileInput');
    const fileList = document.getElementById('fileList');
    
    if (fileInput.files.length > 0) {
      fileList.innerHTML = '<h4>Selected Files:</h4>';
      Array.from(fileInput.files).forEach(file => {
        const fileItem = document.createElement('div');
        fileItem.innerHTML = `<small>📎 ${file.name} (${(file.size/1024/1024).toFixed(2)} MB)</small>`;
        fileList.appendChild(fileItem);
      });
    }
  }

  async handleFormSubmit(e, formId) {
    e.preventDefault();
    
    try {
      switch (formId) {
        case 'carePlanForm':
          await this.createCarePlan(e.target);
          break;
        case 'progressForm':
          await this.submitProgress(e.target);
          break;
        case 'symptomForm':
          await this.reportSymptom(e.target);
          break;
        case 'noteForm':
          await this.saveNote(e.target);
          break;
      }
    } catch (error) {
      console.error('Form submission error:', error);
      alert('Error: ' + error.message);
    }
  }

  async createCarePlan(form) {
    const formData = new FormData(form);
    const data = {
      patientId: formData.get('patientId') || document.getElementById('patientSelect').value,
      title: document.getElementById('planTitle').value,
      department: document.getElementById('planDepartment').value,
      priority: document.getElementById('planPriority').value,
      instructions: document.getElementById('planInstructions').value,
      specialAttention: document.getElementById('specialAttention').checked,
      specialAttentionNotes: document.getElementById('specialAttentionNotes').value,
      careType: document.getElementById('gynecologyType').value || 'general'
    };

    const response = await fetch('/api/careplans', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.token}`
      },
      body: JSON.stringify(data)
    });

    if (response.ok) {
      alert('Care plan created successfully!');
      form.reset();
      // Reset additional fields
      document.getElementById('gynecologyTemplates').classList.add('hidden');
      document.getElementById('templateInstructions').classList.add('hidden');
      document.getElementById('specialAttentionSection').classList.add('hidden');
      document.getElementById('specialAttention').checked = false;
      this.loadCarePlans();
    } else {
      const error = await response.json();
      throw new Error(error.error || 'Failed to create care plan');
    }
  }

  async submitProgress(form) {
    const formData = new FormData();
    
    // Add form fields
    formData.append('painLevel', document.getElementById('painLevel').value);
    formData.append('mood', document.getElementById('mood').value);
    formData.append('sleepQuality', document.getElementById('sleepQuality').value);
    formData.append('notes', document.getElementById('progressNotes').value);
    
    // Add files
    const fileInput = document.getElementById('fileInput');
    if (fileInput.files.length > 0) {
      Array.from(fileInput.files).forEach(file => {
        formData.append('files', file);
      });
    }

    const carePlanId = document.getElementById('progressCarePlan').value;
    const response = await fetch(`/api/careplans/${carePlanId}/feedback`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.token}`
      },
      body: formData
    });

    if (response.ok) {
      alert('Progress submitted successfully!');
      form.reset();
      document.getElementById('fileList').innerHTML = '';
      this.loadDashboard();
    } else {
      const error = await response.json();
      throw new Error(error.error || 'Failed to submit progress');
    }
  }

  async reportSymptom(form) {
    const data = {
      description: document.getElementById('symptomDescription').value,
      severity: document.getElementById('symptomSeverity').value,
      category: document.getElementById('symptomCategory').value
    };

    const carePlanId = document.getElementById('symptomCarePlan').value;
    const response = await fetch(`/api/careplans/${carePlanId}/symptoms`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.token}`
      },
      body: JSON.stringify(data)
    });

    if (response.ok) {
      alert('Symptom reported successfully!');
      form.reset();
      this.loadSymptoms();
    } else {
      const error = await response.json();
      throw new Error(error.error || 'Failed to report symptom');
    }
  }

  async saveNote(form) {
    const data = {
      content: document.getElementById('noteContent').value,
      type: document.getElementById('noteType').value,
      isPrivate: document.getElementById('notePrivate').checked
    };

    const carePlanId = document.getElementById('noteCarePlan').value;
    const response = await fetch(`/api/careplans/${carePlanId}/notes`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.token}`
      },
      body: JSON.stringify(data)
    });

    if (response.ok) {
      alert('Note saved successfully!');
      form.reset();
      this.loadNotes();
    } else {
      const error = await response.json();
      throw new Error(error.error || 'Failed to save note');
    }
  }

  async loadDashboard() {
    try {
      // Load analytics data
      const endpoint = this.user.role === 'patient' 
        ? `/api/analytics/patient/${this.user._id}`
        : this.user.role === 'doctor'
        ? `/api/analytics/doctor/${this.user._id}/patients`
        : '/api/analytics/admin/overview';

      const response = await fetch(endpoint, {
        headers: { 'Authorization': `Bearer ${this.token}` }
      });

      if (response.ok) {
        const data = await response.json();
        this.updateDashboardStats(data);
        this.updateCharts(data);
      }

      // Load care plans for dropdowns
      await this.loadCarePlansForDropdowns();
    } catch (error) {
      console.error('Dashboard load error:', error);
    }
  }

  updateDashboardStats(data) {
    if (data.summary) {
      document.getElementById('totalCarePlans').textContent = data.summary.totalCarePlans || 0;
      document.getElementById('activeCarePlans').textContent = data.summary.activeCarePlans || data.summary.activePlans || 0;
      document.getElementById('totalProgress').textContent = data.summary.totalProgressLogs || 0;
      document.getElementById('totalSymptoms').textContent = data.summary.totalSymptoms || 0;
    }
  }

  updateCharts(data) {
    // Pain level chart
    if (data.charts?.painLevels && document.getElementById('painChart')) {
      this.createLineChart('painChart', 'Pain Level Trend', data.charts.painLevels);
    }

    // Mood chart
    if (data.charts?.moodTrends && document.getElementById('moodChart')) {
      this.createMoodChart('moodChart', data.charts.moodTrends);
    }
  }

  createLineChart(canvasId, title, data) {
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;

    if (this.charts[canvasId]) {
      this.charts[canvasId].destroy();
    }

    this.charts[canvasId] = new Chart(ctx, {
      type: 'line',
      data: {
        labels: data.map(d => new Date(d.date).toLocaleDateString()),
        datasets: [{
          label: title,
          data: data.map(d => d.value),
          borderColor: '#2563eb',
          backgroundColor: 'rgba(37, 99, 235, 0.1)',
          tension: 0.4
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false }
        },
        scales: {
          y: { beginAtZero: true, max: 10 }
        }
      }
    });
  }

  createMoodChart(canvasId, data) {
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;

    const moodValues = { terrible: 1, poor: 2, fair: 3, good: 4, excellent: 5 };
    
    if (this.charts[canvasId]) {
      this.charts[canvasId].destroy();
    }

    this.charts[canvasId] = new Chart(ctx, {
      type: 'line',
      data: {
        labels: data.map(d => new Date(d.date).toLocaleDateString()),
        datasets: [{
          label: 'Mood Trend',
          data: data.map(d => moodValues[d.mood] || 3),
          borderColor: '#10b981',
          backgroundColor: 'rgba(16, 185, 129, 0.1)',
          tension: 0.4
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false }
        },
        scales: {
          y: { 
            beginAtZero: true, 
            max: 5,
            ticks: {
              callback: function(value) {
                const labels = ['', 'Terrible', 'Poor', 'Fair', 'Good', 'Excellent'];
                return labels[value];
              }
            }
          }
        }
      }
    });
  }

  async loadCarePlans() {
    try {
      let endpoint;
      if (this.user.role === 'patient') {
        endpoint = `/api/patient/${this.user._id}/careplans`;
      } else {
        endpoint = '/api/admin/careplans';
      }

      const response = await fetch(endpoint, {
        headers: { 'Authorization': `Bearer ${this.token}` }
      });

      if (response.ok) {
        const carePlans = await response.json();
        this.displayCarePlans(carePlans);
      }
    } catch (error) {
      console.error('Error loading care plans:', error);
    }
  }

  displayCarePlans(carePlans) {
    const container = document.getElementById('carePlansList');
    if (!container) return;

    if (carePlans.length === 0) {
      container.innerHTML = '<p>No care plans found.</p>';
      return;
    }

    container.innerHTML = carePlans.map(plan => `
      <div class="card" style="margin-bottom: 16px;">
        <div style="display: flex; justify-content: between; align-items: start; margin-bottom: 12px;">
          <div>
            <h4 style="margin: 0; color: var(--primary);">
              ${plan.title}
              ${plan.specialAttention ? '<span class="special-attention-badge">⚠️ Special Attention</span>' : ''}
            </h4>
            <p style="margin: 4px 0; color: var(--secondary);">
              ${plan.department} • Priority: ${plan.priority} • Status: ${plan.status}
            </p>
            ${plan.careType && plan.careType !== 'general' ? 
              `<p style="margin: 4px 0; color: var(--primary); font-size: 14px;">
                📋 ${plan.careType === 'pre-care' ? 'Pre-Care Plan' : plan.careType === 'post-care' ? 'Post-Care Plan' : 'Custom Plan'}
              </p>` : ''
            }
          </div>
          <span class="badge ${plan.status.toLowerCase()}">${plan.status}</span>
        </div>
        <p style="margin-bottom: 12px;">${plan.instructions || 'No instructions provided.'}</p>
        ${plan.specialAttentionNotes ? 
          `<div class="alert warning" style="margin-top: 12px;">
            <strong>⚠️ Special Attention Notes:</strong><br>
            ${plan.specialAttentionNotes}
          </div>` : ''
        }
        <small style="color: var(--secondary);">
          Created: ${new Date(plan.createdAt).toLocaleDateString()}
          ${plan.doctor ? ` • Doctor: ${plan.doctor.name}` : ''}
        </small>
      </div>
    `).join('');
  }

  async loadCarePlansForDropdowns() {
    try {
      let endpoint;
      if (this.user.role === 'patient') {
        endpoint = `/api/patient/${this.user._id}/careplans`;
      } else {
        // For doctors/admins, we'll need a different endpoint
        return;
      }

      const response = await fetch(endpoint, {
        headers: { 'Authorization': `Bearer ${this.token}` }
      });

      if (response.ok) {
        const carePlans = await response.json();
        this.populateCarePlanDropdowns(carePlans);
      }
    } catch (error) {
      console.error('Error loading care plans:', error);
    }
  }

  populateCarePlanDropdowns(carePlans) {
    const dropdowns = ['progressCarePlan', 'symptomCarePlan', 'noteCarePlan'];
    
    dropdowns.forEach(dropdownId => {
      const dropdown = document.getElementById(dropdownId);
      if (dropdown) {
        dropdown.innerHTML = '<option value="">Select Care Plan</option>';
        carePlans.forEach(plan => {
          const option = document.createElement('option');
          option.value = plan._id;
          option.textContent = plan.title;
          dropdown.appendChild(option);
        });
      }
    });
  }

  showAlert(containerId, message, type) {
    const container = document.getElementById(containerId);
    if (container) {
      container.innerHTML = `<div class="alert ${type}">${message}</div>`;
      setTimeout(() => container.innerHTML = '', 5000);
    }
  }

  logout() {
    localStorage.removeItem('token');
    location.reload();
  }
}

// Global functions
function showSection(sectionId) {
  // Hide all sections
  document.querySelectorAll('.section').forEach(section => {
    section.classList.add('hidden');
  });
  
  // Remove active class from nav items
  document.querySelectorAll('.nav-item').forEach(item => {
    item.classList.remove('active');
  });
  
  // Show selected section
  document.getElementById(sectionId).classList.remove('hidden');
  
  // Add active class to clicked nav item
  event.target.classList.add('active');
  
  // Load section-specific data
  if (app) {
    switch (sectionId) {
      case 'dashboard':
        app.loadDashboard();
        break;
      case 'careplans':
        app.loadCarePlans();
        break;
      case 'progress':
        app.loadProgress();
        break;
      case 'symptoms':
        app.loadSymptoms();
        break;
      case 'notes':
        app.loadNotes();
        break;
      case 'analytics':
        app.loadAnalytics();
        break;
      case 'admin':
        app.loadAdmin();
        break;
    }
  }
}

function logout() {
  if (app) {
    app.logout();
  }
}

// Gynecology Care Plan Templates
const gynecologyTemplates = {
  'pre-care': {
    title: 'Gynecology Pre-Care Plan',
    content: `
      <h4>🤰 Pre-Care (Before delivery/surgery/treatment)</h4>
      <ul>
        <li><strong>Regular prenatal checkups:</strong> Weekly/bi-weekly visits</li>
        <li><strong>Routine tests:</strong> Ultrasound scans, blood sugar, blood pressure monitoring</li>
        <li><strong>Prescribed supplements:</strong> Folic acid, iron, vitamins</li>
        <li><strong>Nutrition guidance:</strong> Safe exercises, balanced diet</li>
        <li><strong>Risk monitoring:</strong> Gestational diabetes, high blood pressure, abnormal fetal movement</li>
      </ul>
    `
  },
  'post-care': {
    title: 'Gynecology Post-Care Plan',
    content: `
      <h4>🏥 Post-Care (After delivery/surgery/treatment)</h4>
      <ul>
        <li><strong>Scheduled checkups:</strong> At 1 week and 6 weeks postnatal</li>
        <li><strong>Pain management:</strong> Wound healing observation</li>
        <li><strong>Lactation support:</strong> Breastfeeding counseling</li>
        <li><strong>Family planning:</strong> Mental health counseling (postpartum depression awareness)</li>
        <li><strong>Emergency monitoring:</strong> Excessive bleeding, infection, severe complications</li>
      </ul>
    `
  }
};

// Update care plan templates based on department selection
function updateCarePlanTemplates() {
  const department = document.getElementById('planDepartment').value;
  const gynecologyTemplates = document.getElementById('gynecologyTemplates');
  const templateInstructions = document.getElementById('templateInstructions');
  
  if (department === 'Gynecology') {
    gynecologyTemplates.classList.remove('hidden');
  } else {
    gynecologyTemplates.classList.add('hidden');
    templateInstructions.classList.add('hidden');
    document.getElementById('gynecologyType').value = '';
  }
}

// Load gynecology template content
function loadGynecologyTemplate() {
  const templateType = document.getElementById('gynecologyType').value;
  const templateInstructions = document.getElementById('templateInstructions');
  const templateContent = document.getElementById('templateContent');
  const planInstructions = document.getElementById('planInstructions');
  const planTitle = document.getElementById('planTitle');
  
  if (templateType && templateType !== 'custom') {
    const template = gynecologyTemplates[templateType];
    templateContent.innerHTML = template.content;
    templateInstructions.classList.remove('hidden');
    
    // Auto-fill title
    planTitle.value = template.title;
    
    // Auto-fill instructions with template content (text only)
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = template.content;
    const textContent = tempDiv.textContent || tempDiv.innerText || '';
    planInstructions.value = textContent.replace(/\s+/g, ' ').trim();
    
  } else if (templateType === 'custom') {
    templateInstructions.classList.add('hidden');
    planTitle.value = 'Custom Gynecology Care Plan';
    planInstructions.value = '';
  } else {
    templateInstructions.classList.add('hidden');
    planInstructions.value = '';
  }
}

// Toggle special attention section
function toggleSpecialAttention() {
  const checkbox = document.getElementById('specialAttention');
  const section = document.getElementById('specialAttentionSection');
  
  if (checkbox.checked) {
    section.classList.remove('hidden');
  } else {
    section.classList.add('hidden');
    document.getElementById('specialAttentionNotes').value = '';
  }
}

// Initialize app
let app;
document.addEventListener('DOMContentLoaded', () => {
  app = new Path2WellnessApp();
});
