// Symptom Model
import mongoose from 'mongoose';

const { Schema, model, Types } = mongoose;

const SymptomSchema = new Schema(
  {
    patient: { type: Types.ObjectId, ref: 'User', required: true },
    carePlan: { type: Types.ObjectId, ref: 'CarePlan', required: true },
    description: { type: String, required: true },
    severity: { type: String, enum: ['mild', 'moderate', 'severe', 'critical'], default: 'mild' },
    category: { type: String, enum: ['pain', 'nausea', 'fatigue', 'breathing', 'digestive', 'neurological', 'other'], default: 'other' },
    location: { type: String }, // Body part/location
    duration: { type: String }, // How long the symptom has persisted
    triggers: [{ type: String }], // What triggers the symptom
    relievingFactors: [{ type: String }], // What helps relieve the symptom
    frequency: { type: String, enum: ['constant', 'frequent', 'occasional', 'rare'], default: 'occasional' },
    date: { type: Date, default: Date.now },
    resolved: { type: Boolean, default: false },
    resolvedDate: { type: Date },
    doctorNotes: { type: String },
    actionTaken: { type: String }
  },
  { timestamps: true }
);

// Index for better query performance
SymptomSchema.index({ patient: 1, date: -1 });
SymptomSchema.index({ carePlan: 1, severity: 1 });

export default model('Symptom', SymptomSchema);
