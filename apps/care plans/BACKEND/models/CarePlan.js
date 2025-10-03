// Care Plan Model
import mongoose from 'mongoose';

const { Schema, model, Types } = mongoose;

const CarePlanSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, trim: true },
    department: { type: String, enum: ['ENT', 'Gynecology', 'General'], default: 'General' },
    patient: { type: Types.ObjectId, ref: 'User', required: true },
    doctor: { type: Types.ObjectId, ref: 'User', required: true },
    instructions: { type: String, default: '' },
    prescriptions: [{
      medication: { type: String, required: true },
      dosage: { type: String, required: true },
      frequency: { type: String, required: true },
      duration: { type: String },
      notes: { type: String }
    }],
    followUps: [{
      date: { type: Date, required: true },
      type: { type: String, required: true },
      description: { type: String },
      completed: { type: Boolean, default: false }
    }],
    lifestyle: [{ type: String }],
    status: { type: String, enum: ['Active', 'Completed', 'Cancelled', 'On Hold'], default: 'Active' },
    priority: { type: String, enum: ['Low', 'Medium', 'High', 'Critical'], default: 'Medium' },
    startDate: { type: Date, default: Date.now },
    endDate: { type: Date },
    archived: { type: Boolean, default: false },
    tags: [{ type: String }],
    estimatedDuration: { type: Number }, // in days
    actualDuration: { type: Number }, // in days
    specialAttention: { type: Boolean, default: false },
    specialAttentionNotes: { type: String, trim: true },
    careType: { type: String, enum: ['pre-care', 'post-care', 'custom', 'general'], default: 'general' }
  },
  { timestamps: true }
);

// Index for better query performance
CarePlanSchema.index({ patient: 1, status: 1 });
CarePlanSchema.index({ doctor: 1, status: 1 });
CarePlanSchema.index({ department: 1, status: 1 });

export default model('CarePlan', CarePlanSchema);
