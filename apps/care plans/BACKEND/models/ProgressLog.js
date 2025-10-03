// Progress Log Model
import mongoose from 'mongoose';

const { Schema, model, Types } = mongoose;

const ProgressLogSchema = new Schema(
  {
    patient: { type: Types.ObjectId, ref: 'User', required: true },
    carePlan: { type: Types.ObjectId, ref: 'CarePlan', required: true },
    painLevel: { type: Number, min: 0, max: 10 },
    sideEffects: { type: String, default: '' },
    notes: { type: String, default: '' },
    mood: { type: String, enum: ['excellent', 'good', 'fair', 'poor', 'terrible'] },
    sleepQuality: { type: String, enum: ['excellent', 'good', 'fair', 'poor', 'terrible'] },
    appetiteLevel: { type: String, enum: ['excellent', 'good', 'fair', 'poor', 'terrible'] },
    activityLevel: { type: String, enum: ['very_active', 'active', 'moderate', 'low', 'bedridden'] },
    metrics: {
      bloodPressure: { systolic: Number, diastolic: Number },
      heartRate: Number,
      temperature: Number,
      weight: Number,
      oxygenSaturation: Number,
      glucoseLevel: Number,
      custom: { type: Schema.Types.Mixed }
    },
    attachments: [{ 
      filename: String,
      originalName: String,
      mimetype: String,
      size: Number,
      uploadDate: { type: Date, default: Date.now }
    }],
    date: { type: Date, default: Date.now },
    doctorReviewed: { type: Boolean, default: false },
    doctorComments: { type: String },
    reviewedAt: { type: Date },
    reviewedBy: { type: Types.ObjectId, ref: 'User' }
  },
  { timestamps: true }
);

// Index for better query performance
ProgressLogSchema.index({ patient: 1, date: -1 });
ProgressLogSchema.index({ carePlan: 1, date: -1 });

export default model('ProgressLog', ProgressLogSchema);
