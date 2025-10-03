// Audit Log Model
import mongoose from 'mongoose';

const { Schema, model, Types } = mongoose;

const AuditLogSchema = new Schema(
  {
    actor: { type: Types.ObjectId, ref: 'User', required: true },
    action: { type: String, required: true },
    targetType: { type: String, required: true },
    targetId: { type: Types.ObjectId },
    details: { type: Schema.Types.Mixed },
    ipAddress: { type: String },
    userAgent: { type: String },
    timestamp: { type: Date, default: Date.now },
    severity: { type: String, enum: ['low', 'medium', 'high', 'critical'], default: 'low' },
    category: { type: String, enum: ['auth', 'careplan', 'patient', 'admin', 'system'], default: 'system' }
  },
  { timestamps: true }
);

// Index for better query performance
AuditLogSchema.index({ actor: 1, timestamp: -1 });
AuditLogSchema.index({ targetType: 1, targetId: 1 });
AuditLogSchema.index({ action: 1, timestamp: -1 });

export default model('AuditLog', AuditLogSchema);
