// Path2Wellness Backend - Pre and Post Care Management
// Enhanced with Authentication, File Uploads, Notifications, and Analytics

import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

// Fix for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
import fs from 'fs';

// Import models
import { User, CarePlan, ProgressLog, Symptom, Note, AuditLog } from './models/index.js';

// Import middleware and utilities
import { authenticate, authorize, generateToken } from './middleware/auth.js';
import { uploadSingle, uploadMultiple, getFileInfo } from './utils/fileUpload.js';
import { sendEmail, emailTemplates } from './utils/notifications.js';
import { 
  validateUserRegistration, 
  validateUserLogin, 
  validateCarePlan, 
  validateProgressLog, 
  validateSymptom, 
  validateNote,
  validateObjectId,
  handleValidationErrors 
} from './utils/validation.js';

// Import routes
import analyticsRoutes from './routes/analytics.js';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Create uploads directory if it doesn't exist
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Mount routes
app.use('/api/analytics', analyticsRoutes);

// --- Database ---
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/path2wellness';
mongoose
  .connect(MONGO_URI, { 
    dbName: 'path2wellness',
    serverSelectionTimeoutMS: 5000,
    socketTimeoutMS: 45000,
    bufferMaxEntries: 0,
    maxPoolSize: 10
  })
  .then(() => console.log('✅ MongoDB connected successfully'))
  .catch((err) => {
    console.error('❌ MongoDB connection error:', err.message);
    console.log('🔧 Troubleshooting tips:');
    console.log('1. Check internet connection');
    console.log('2. Verify MongoDB Atlas cluster is running');
    console.log('3. Ensure IP is whitelisted (0.0.0.0/0)');
    console.log('4. Check username/password in connection string');
  });

// Models are imported from separate files

// Helper: record audit events with enhanced info
async function audit(actorId, action, targetType, targetId, details = {}, req = null) {
  try {
    const auditData = {
      actor: actorId,
      action,
      targetType,
      targetId,
      details,
      ipAddress: req?.ip || req?.connection?.remoteAddress,
      userAgent: req?.get('User-Agent'),
      severity: details.severity || 'low',
      category: details.category || 'system'
    };
    await AuditLog.create(auditData);
  } catch (e) {
    console.error('Audit error:', e.message);
  }
}

// --- Authentication Routes ---
app.post('/api/auth/register', validateUserRegistration, handleValidationErrors, async (req, res) => {
  try {
    const { name, email, password, role, phone, department, specialization, licenseNumber } = req.body;
    
    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: 'User already exists with this email' });
    }

    // Create new user
    const user = await User.create({
      name,
      email,
      password,
      role,
      phone,
      department,
      specialization,
      licenseNumber
    });

    // Generate token
    const token = generateToken(user._id);
    
    await audit(user._id, 'USER_REGISTER', 'User', user._id, { role, category: 'auth' }, req);
    
    res.status(201).json({
      message: 'User registered successfully',
      token,
      user
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/auth/login', validateUserLogin, handleValidationErrors, async (req, res) => {
  try {
    const { email, password } = req.body;
    
    // Temporary fallback for test users when MongoDB is unavailable
    if (mongoose.connection.readyState !== 1) {
      console.log('⚠️  MongoDB unavailable, using test credentials fallback');
      
      const testCredentials = {
        'patient@test.com': { name: 'Test Patient', role: 'patient', _id: 'test_patient_001' },
        'doctor@test.com': { name: 'Dr. Test Doctor', role: 'doctor', _id: 'test_doctor_001' },
        'admin@test.com': { name: 'Test Administrator', role: 'admin', _id: 'test_admin_001' }
      };
      
      if (testCredentials[email] && password === 'test123') {
        const token = generateToken(testCredentials[email]._id);
        return res.json({
          message: 'Login successful (test mode)',
          token,
          user: testCredentials[email]
        });
      } else {
        return res.status(401).json({ 
          error: 'Invalid credentials. Try: patient@test.com/test123, doctor@test.com/test123, or admin@test.com/test123' 
        });
      }
    }
    
    // Normal MongoDB operation
    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Check password
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Update last login
    user.lastLogin = new Date();
    await user.save();

    // Generate token
    const token = generateToken(user._id);
    
    await audit(user._id, 'USER_LOGIN', 'User', user._id, { category: 'auth' }, req);
    
    res.json({
      message: 'Login successful',
      token,
      user: user.toJSON() // This removes password due to toJSON override
    });
  } catch (error) {
    console.error('Login error:', error.message);
    
    // If it's a MongoDB timeout, provide helpful error
    if (error.message.includes('buffering timed out')) {
      res.status(500).json({ 
        error: 'Database connection timeout. Please check MongoDB Atlas connection or try test credentials: patient@test.com/test123' 
      });
    } else {
      res.status(500).json({ error: error.message });
    }
  }
});

app.get('/api/auth/me', authenticate, async (req, res) => {
  res.json({ user: req.user });
});

// --- Public Routes ---
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// Enhanced seed users for testing (NOT for production)
app.post('/api/test/seed-users', async (req, res) => {
  try {
    const { patientName = 'Patient One', doctorName = 'Dr. Smith' } = req.body || {};
    
    const patient = await User.create({ 
      name: patientName, 
      email: `patient@test.com`,
      password: 'test123',
      role: 'patient',
      phone: '+1234567890'
    });
    
    const doctor = await User.create({ 
      name: doctorName, 
      email: `doctor@test.com`,
      password: 'test123',
      role: 'doctor',
      department: 'ENT',
      specialization: 'ENT Surgery',
      licenseNumber: 'DOC123456'
    });
    
    const admin = await User.create({ 
      name: 'Admin User', 
      email: `admin@test.com`,
      password: 'test123',
      role: 'admin'
    });
    
    res.json({ patient, doctor, admin });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// --- Care Plan Routes ---
// Get all care plans (for doctors/admins)
app.get('/api/careplans', authenticate, authorize('doctor', 'admin'), async (req, res) => {
  try {
    const { careType, status, department } = req.query;
    
    // Build filter based on user role
    let filter = { archived: false };
    
    // If doctor, only show their care plans
    if (req.user.role === 'doctor') {
      filter.doctor = req.user._id;
    }
    
    // Apply additional filters
    if (careType) filter.careType = careType;
    if (status) filter.status = status;
    if (department) filter.department = department;
    
    const plans = await CarePlan.find(filter)
      .populate('doctor patient', 'name email role specialization')
      .sort({ createdAt: -1 });
    
    res.json(plans);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get users by role (for patient selection)
app.get('/api/users', authenticate, authorize('doctor', 'admin'), async (req, res) => {
  try {
    const { role } = req.query;
    
    if (!role) {
      return res.status(400).json({ error: 'Role parameter is required' });
    }
    
    const users = await User.find({ role })
      .select('name email phone department')
      .sort({ name: 1 });
    
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Doctors: Create Care Plan
app.post('/api/careplans', authenticate, authorize('doctor', 'admin'), validateCarePlan, handleValidationErrors, async (req, res) => {
  try {
    const { patientId, title, description, department, instructions, prescriptions = [], followUps = [], lifestyle = [], priority = 'Medium', specialAttention = false, specialAttentionNotes = '', careType = 'general' } = req.body;
    
    // Verify patient exists
    const patient = await User.findById(patientId);
    if (!patient || patient.role !== 'patient') {
      return res.status(404).json({ error: 'Patient not found' });
    }

    const plan = await CarePlan.create({ 
      doctor: req.user._id, 
      patient: patientId, 
      title, 
      description,
      department, 
      instructions, 
      prescriptions, 
      followUps, 
      lifestyle,
      priority,
      specialAttention,
      specialAttentionNotes,
      careType
    });

    await audit(req.user._id, 'CREATE_CAREPLAN', 'CarePlan', plan._id, { patientId, category: 'careplan' }, req);
    
    // Send notification to patient
    const template = emailTemplates.carePlanCreated(patient.name, req.user.name, title);
    await sendEmail(patient.email, template.subject, template.html);
    
    const populatedPlan = await CarePlan.findById(plan._id).populate('doctor patient', 'name email role');
    res.status(201).json(populatedPlan);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Doctors/Admin: Update Care Plan
app.patch('/api/careplans/:id', authenticate, authorize('doctor', 'admin'), validateObjectId('id'), handleValidationErrors, async (req, res) => {
  try {
    const { title, description, department, instructions, prescriptions, followUps, lifestyle, priority } = req.body;
    
    const plan = await CarePlan.findById(req.params.id);
    if (!plan) return res.status(404).json({ error: 'Care plan not found' });
    
    // Check if user is the assigned doctor or admin
    if (req.user.role !== 'admin' && plan.doctor.toString() !== req.user._id.toString()) {
      return res.status(403).json({ error: 'Not authorized to update this care plan' });
    }

    const updates = { title, description, department, instructions, prescriptions, followUps, lifestyle, priority };
    Object.keys(updates).forEach(key => updates[key] === undefined && delete updates[key]);
    
    const updatedPlan = await CarePlan.findByIdAndUpdate(req.params.id, updates, { new: true })
      .populate('doctor patient', 'name email role');
    
    await audit(req.user._id, 'UPDATE_CAREPLAN', 'CarePlan', updatedPlan._id, { updates, category: 'careplan' }, req);
    
    // Send notification to patient
    const template = emailTemplates.carePlanUpdated(updatedPlan.patient.name, req.user.name, updatedPlan.title);
    await sendEmail(updatedPlan.patient.email, template.subject, template.html);
    
    res.json(updatedPlan);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// --- File Upload Routes ---
app.post('/api/upload/single', authenticate, uploadSingle, async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const fileInfo = getFileInfo(req.file);
    await audit(req.user._id, 'FILE_UPLOAD', 'File', null, { filename: fileInfo.filename, category: 'system' }, req);
    
    res.json({
      message: 'File uploaded successfully',
      file: fileInfo
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/upload/multiple', authenticate, uploadMultiple, async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ error: 'No files uploaded' });
    }

    const filesInfo = req.files.map(file => getFileInfo(file));
    await audit(req.user._id, 'MULTIPLE_FILE_UPLOAD', 'File', null, { count: filesInfo.length, category: 'system' }, req);
    
    res.json({
      message: 'Files uploaded successfully',
      files: filesInfo
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Doctors/Admin: Update status
app.patch('/api/careplans/:id/status', authenticate, authorize('doctor', 'admin'), validateObjectId('id'), handleValidationErrors, async (req, res) => {
  try {
    const { status } = req.body;
    if (!['Active', 'Completed', 'Cancelled', 'On Hold'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }
    
    const plan = await CarePlan.findById(req.params.id);
    if (!plan) return res.status(404).json({ error: 'Care plan not found' });
    
    // Check authorization
    if (req.user.role !== 'admin' && plan.doctor.toString() !== req.user._id.toString()) {
      return res.status(403).json({ error: 'Not authorized to update this care plan' });
    }
    
    const updatedPlan = await CarePlan.findByIdAndUpdate(req.params.id, { status }, { new: true })
      .populate('doctor patient', 'name email role');
    
    await audit(req.user._id, 'UPDATE_STATUS', 'CarePlan', updatedPlan._id, { status, category: 'careplan' }, req);
    res.json(updatedPlan);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Doctors: Archive (retire) care plan (soft delete)
app.patch('/api/careplans/:id/archive', authenticate, authorize('doctor', 'admin'), validateObjectId('id'), handleValidationErrors, async (req, res) => {
  try {
    const plan = await CarePlan.findById(req.params.id);
    if (!plan) return res.status(404).json({ error: 'Care plan not found' });
    
    // Check authorization
    if (req.user.role !== 'admin' && plan.doctor.toString() !== req.user._id.toString()) {
      return res.status(403).json({ error: 'Not authorized to archive this care plan' });
    }
    
    const updatedPlan = await CarePlan.findByIdAndUpdate(req.params.id, { archived: true }, { new: true });
    await audit(req.user._id, 'ARCHIVE_CAREPLAN', 'CarePlan', updatedPlan._id, { category: 'careplan' }, req);
    res.json(updatedPlan);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Doctors/Admin: Delete care plan (hard delete - use with caution)
app.delete('/api/careplans/:id', authenticate, authorize('doctor', 'admin'), validateObjectId('id'), handleValidationErrors, async (req, res) => {
  try {
    const plan = await CarePlan.findById(req.params.id);
    if (!plan) return res.status(404).json({ error: 'Care plan not found' });
    
    // Check authorization
    if (req.user.role !== 'admin' && plan.doctor.toString() !== req.user._id.toString()) {
      return res.status(403).json({ error: 'Not authorized to delete this care plan' });
    }
    
    // Delete related data first
    await ProgressLog.deleteMany({ carePlan: req.params.id });
    await Symptom.deleteMany({ carePlan: req.params.id });
    await Note.deleteMany({ carePlan: req.params.id });
    
    // Delete the care plan
    await CarePlan.findByIdAndDelete(req.params.id);
    
    await audit(req.user._id, 'DELETE_CAREPLAN', 'CarePlan', req.params.id, { category: 'careplan', severity: 'high' }, req);
    res.json({ success: true, message: 'Care plan deleted successfully' });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// --- Patient Routes ---
// Patients: View active care plans
app.get('/api/patient/:patientId/careplans', authenticate, validateObjectId('patientId'), handleValidationErrors, async (req, res) => {
  try {
    const { patientId } = req.params;
    
    // Check authorization - patients can only see their own plans
    if (req.user.role === 'patient' && req.user._id.toString() !== patientId) {
      return res.status(403).json({ error: 'Access denied' });
    }
    
    const plans = await CarePlan.find({ patient: patientId, archived: false })
      .populate('doctor', 'name email specialization')
      .sort({ createdAt: -1 });
    
    res.json(plans);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Read: Care plan details (instructions, schedules, prescriptions)
app.get('/api/careplans/:id', async (req, res) => {
  try {
    const plan = await CarePlan.findById(req.params.id).populate('doctor patient', 'name role');
    if (!plan) return res.status(404).json({ error: 'CarePlan not found' });
    res.json(plan);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Patients: Provide feedback/progress on care plan with file uploads
app.post('/api/careplans/:id/feedback', authenticate, authorize('patient'), validateObjectId('id'), validateProgressLog, handleValidationErrors, uploadMultiple, async (req, res) => {
  try {
    const { painLevel, sideEffects, notes, mood, sleepQuality, appetiteLevel, activityLevel, metrics } = req.body;
    
    const carePlan = await CarePlan.findById(req.params.id);
    if (!carePlan) return res.status(404).json({ error: 'Care plan not found' });
    
    // Check if user is the patient assigned to this care plan
    if (carePlan.patient.toString() !== req.user._id.toString()) {
      return res.status(403).json({ error: 'Not authorized to add feedback to this care plan' });
    }

    // Process uploaded files
    const attachments = req.files ? req.files.map(file => getFileInfo(file)) : [];
    
    // Parse metrics if it's a string
    let parsedMetrics = {};
    if (typeof metrics === 'string') {
      try {
        parsedMetrics = JSON.parse(metrics);
      } catch (e) {
        parsedMetrics = {};
      }
    } else if (metrics) {
      parsedMetrics = metrics;
    }

    const log = await ProgressLog.create({ 
      patient: req.user._id, 
      carePlan: carePlan._id, 
      painLevel: painLevel ? Number(painLevel) : undefined, 
      sideEffects, 
      notes, 
      mood,
      sleepQuality,
      appetiteLevel,
      activityLevel,
      metrics: parsedMetrics,
      attachments
    });
    
    await audit(req.user._id, 'CREATE_PROGRESS', 'ProgressLog', log._id, { carePlanId: carePlan._id, category: 'patient' }, req);
    
    // Populate the response
    const populatedLog = await ProgressLog.findById(log._id).populate('patient', 'name');
    res.status(201).json(populatedLog);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Patients: Report symptoms with enhanced details
app.post('/api/careplans/:id/symptoms', authenticate, authorize('patient'), validateObjectId('id'), validateSymptom, handleValidationErrors, async (req, res) => {
  try {
    const { description, severity, category, location, duration, triggers, relievingFactors, frequency } = req.body;
    
    const carePlan = await CarePlan.findById(req.params.id);
    if (!carePlan) return res.status(404).json({ error: 'Care plan not found' });
    
    // Check if user is the patient assigned to this care plan
    if (carePlan.patient.toString() !== req.user._id.toString()) {
      return res.status(403).json({ error: 'Not authorized to report symptoms for this care plan' });
    }

    const symptom = await Symptom.create({ 
      patient: req.user._id, 
      carePlan: carePlan._id, 
      description, 
      severity, 
      category,
      location,
      duration,
      triggers: Array.isArray(triggers) ? triggers : (triggers ? [triggers] : []),
      relievingFactors: Array.isArray(relievingFactors) ? relievingFactors : (relievingFactors ? [relievingFactors] : []),
      frequency
    });
    
    await audit(req.user._id, 'CREATE_SYMPTOM', 'Symptom', symptom._id, { carePlanId: carePlan._id, severity, category: 'patient' }, req);
    
    // Send alert to doctor if symptom is severe or critical
    if (['severe', 'critical'].includes(severity)) {
      const doctor = await User.findById(carePlan.doctor);
      if (doctor) {
        const template = emailTemplates.symptomAlert(doctor.name, req.user.name, { severity, description });
        await sendEmail(doctor.email, template.subject, template.html);
      }
    }
    
    const populatedSymptom = await Symptom.findById(symptom._id).populate('patient', 'name');
    res.status(201).json(populatedSymptom);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.patch('/api/symptoms/:id', async (req, res) => {
  try {
    const { actorId, ...updates } = req.body; // actorId expected to be patient
    const symptom = await Symptom.findByIdAndUpdate(req.params.id, updates, { new: true });
    if (!symptom) return res.status(404).json({ error: 'Symptom not found' });
    await audit(actorId, 'UPDATE_SYMPTOM', 'Symptom', symptom._id, { updates });
    res.json(symptom);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Patients: Notes CRUD (patients cannot delete care plans, but can manage their notes)
app.post('/api/careplans/:id/notes', async (req, res) => {
  try {
    const { patientId, content, uploadedReports = [] } = req.body;
    if (!patientId || !content) return res.status(400).json({ error: 'patientId and content are required' });
    const carePlan = await CarePlan.findById(req.params.id);
    if (!carePlan) return res.status(404).json({ error: 'CarePlan not found' });
    const note = await Note.create({ patient: patientId, carePlan: carePlan._id, content, uploadedReports });
    await audit(patientId, 'CREATE_NOTE', 'Note', note._id, { carePlanId: carePlan._id });
    res.status(201).json(note);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.patch('/api/notes/:id', async (req, res) => {
  try {
    const { actorId, ...updates } = req.body; // actorId expected to be patient
    const note = await Note.findByIdAndUpdate(req.params.id, updates, { new: true });
    if (!note) return res.status(404).json({ error: 'Note not found' });
    await audit(actorId, 'UPDATE_NOTE', 'Note', note._id, { updates });
    res.json(note);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.delete('/api/notes/:id', async (req, res) => {
  try {
    const { actorId } = req.body; // actorId expected to be patient
    const note = await Note.findByIdAndDelete(req.params.id);
    if (!note) return res.status(404).json({ error: 'Note not found' });
    await audit(actorId, 'DELETE_NOTE', 'Note', note._id, {});
    res.json({ success: true });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Doctors: Read patient history, progress, symptoms
app.get('/api/doctor/:doctorId/patient/:patientId/overview', async (req, res) => {
  try {
    const { patientId } = req.params;
    const plans = await CarePlan.find({ patient: patientId }).sort({ createdAt: -1 });
    const logs = await ProgressLog.find({ patient: patientId }).sort({ createdAt: -1 });
    const symptoms = await Symptom.find({ patient: patientId }).sort({ createdAt: -1 });
    res.json({ plans, logs, symptoms });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Admin: Assign doctor to care plan
app.post('/api/admin/assign', async (req, res) => {
  try {
    const { adminId, carePlanId, doctorId } = req.body;
    const plan = await CarePlan.findByIdAndUpdate(carePlanId, { doctor: doctorId }, { new: true });
    if (!plan) return res.status(404).json({ error: 'CarePlan not found' });
    await audit(adminId, 'ASSIGN_DOCTOR', 'CarePlan', plan._id, { doctorId });
    res.json(plan);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Admin: Approve templates (simple log for demo)
app.post('/api/admin/templates/approve', async (req, res) => {
  try {
    const { adminId, templateName, department } = req.body;
    await audit(adminId, 'APPROVE_TEMPLATE', 'Template', undefined, { templateName, department });
    res.json({ approved: true, templateName, department });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Admin: View all care plans
app.get('/api/admin/careplans', async (req, res) => {
  try {
    const plans = await CarePlan.find().populate('doctor patient', 'name role').sort({ createdAt: -1 });
    res.json(plans);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Admin: Audit logs
app.get('/api/admin/audit', async (req, res) => {
  try {
    const logs = await AuditLog.find().populate('actor', 'name role').sort({ createdAt: -1 }).limit(200);
    res.json(logs);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Admin: Override plan settings
app.patch('/api/admin/careplans/:id', async (req, res) => {
  try {
    const { adminId, ...updates } = req.body;
    const plan = await CarePlan.findByIdAndUpdate(req.params.id, updates, { new: true });
    if (!plan) return res.status(404).json({ error: 'CarePlan not found' });
    await audit(adminId, 'ADMIN_OVERRIDE', 'CarePlan', plan._id, { updates });
    res.json(plan);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Admin: Remove duplicated/invalid plans (soft-delete with audit)
app.delete('/api/admin/careplans/:id', async (req, res) => {
  try {
    const { adminId, reason } = req.body;
    const plan = await CarePlan.findByIdAndUpdate(req.params.id, { archived: true }, { new: true });
    if (!plan) return res.status(404).json({ error: 'CarePlan not found' });
    await audit(adminId, 'ADMIN_REMOVE_PLAN', 'CarePlan', plan._id, { reason });
    res.json({ success: true, plan });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// API health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Path2Wellness API is running' });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Path2Wellness server running on http://localhost:${PORT}`));

