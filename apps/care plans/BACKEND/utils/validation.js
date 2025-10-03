// Validation Utilities
import { body, param, validationResult } from 'express-validator';

// Handle validation errors
export const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      error: 'Validation failed',
      details: errors.array()
    });
  }
  next();
};

// User validation rules
export const validateUserRegistration = [
  body('name').trim().isLength({ min: 2, max: 50 }).withMessage('Name must be 2-50 characters'),
  body('email').isEmail().normalizeEmail().withMessage('Valid email is required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  body('role').isIn(['patient', 'doctor', 'admin']).withMessage('Invalid role'),
  body('phone').optional().isMobilePhone().withMessage('Invalid phone number'),
  body('department').optional().isIn(['ENT', 'Gynecology', 'General']).withMessage('Invalid department')
];

export const validateUserLogin = [
  body('email').isEmail().normalizeEmail().withMessage('Valid email is required'),
  body('password').notEmpty().withMessage('Password is required')
];

// Care Plan validation rules
export const validateCarePlan = [
  body('title').trim().isLength({ min: 3, max: 100 }).withMessage('Title must be 3-100 characters'),
  body('patientId').isMongoId().withMessage('Valid patient ID is required'),
  body('department').optional().isIn(['ENT', 'Gynecology', 'General']).withMessage('Invalid department'),
  body('priority').optional().isIn(['Low', 'Medium', 'High', 'Critical']).withMessage('Invalid priority'),
  body('prescriptions').optional().isArray().withMessage('Prescriptions must be an array'),
  body('followUps').optional().isArray().withMessage('Follow-ups must be an array')
];

// Progress Log validation rules
export const validateProgressLog = [
  body('painLevel').optional().isInt({ min: 0, max: 10 }).withMessage('Pain level must be 0-10'),
  body('mood').optional().isIn(['excellent', 'good', 'fair', 'poor', 'terrible']).withMessage('Invalid mood'),
  body('sleepQuality').optional().isIn(['excellent', 'good', 'fair', 'poor', 'terrible']).withMessage('Invalid sleep quality'),
  body('activityLevel').optional().isIn(['very_active', 'active', 'moderate', 'low', 'bedridden']).withMessage('Invalid activity level'),
  body('metrics.bloodPressure.systolic').optional().isInt({ min: 50, max: 300 }).withMessage('Invalid systolic BP'),
  body('metrics.bloodPressure.diastolic').optional().isInt({ min: 30, max: 200 }).withMessage('Invalid diastolic BP'),
  body('metrics.heartRate').optional().isInt({ min: 30, max: 220 }).withMessage('Invalid heart rate'),
  body('metrics.temperature').optional().isFloat({ min: 90, max: 110 }).withMessage('Invalid temperature')
];

// Symptom validation rules
export const validateSymptom = [
  body('description').trim().isLength({ min: 3, max: 500 }).withMessage('Description must be 3-500 characters'),
  body('severity').isIn(['mild', 'moderate', 'severe', 'critical']).withMessage('Invalid severity'),
  body('category').optional().isIn(['pain', 'nausea', 'fatigue', 'breathing', 'digestive', 'neurological', 'other']).withMessage('Invalid category'),
  body('frequency').optional().isIn(['constant', 'frequent', 'occasional', 'rare']).withMessage('Invalid frequency')
];

// Note validation rules
export const validateNote = [
  body('content').trim().isLength({ min: 1, max: 1000 }).withMessage('Content must be 1-1000 characters'),
  body('type').optional().isIn(['general', 'medication', 'appointment', 'exercise', 'diet', 'mood']).withMessage('Invalid note type'),
  body('isPrivate').optional().isBoolean().withMessage('isPrivate must be boolean')
];

// MongoDB ObjectId validation
export const validateObjectId = (field) => [
  param(field).isMongoId().withMessage(`Invalid ${field}`)
];
