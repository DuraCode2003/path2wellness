// Note Model
import mongoose from 'mongoose';

const { Schema, model, Types } = mongoose;

const NoteSchema = new Schema(
  {
    patient: { type: Types.ObjectId, ref: 'User', required: true },
    carePlan: { type: Types.ObjectId, ref: 'CarePlan', required: true },
    content: { type: String, required: true },
    type: { type: String, enum: ['general', 'medication', 'appointment', 'exercise', 'diet', 'mood'], default: 'general' },
    uploadedReports: [{
      filename: String,
      originalName: String,
      mimetype: String,
      size: Number,
      uploadDate: { type: Date, default: Date.now },
      description: String
    }],
    isPrivate: { type: Boolean, default: false }, // Only patient can see
    tags: [{ type: String }],
    reminder: {
      date: Date,
      message: String,
      sent: { type: Boolean, default: false }
    }
  },
  { timestamps: true }
);

// Index for better query performance
NoteSchema.index({ patient: 1, createdAt: -1 });
NoteSchema.index({ carePlan: 1, type: 1 });

export default model('Note', NoteSchema);
