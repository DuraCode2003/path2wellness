import mongoose from "mongoose";
import bcrypt from "bcryptjs";

// Patient schema (stored in 'patients' collection)
const patientSchema = new mongoose.Schema(
  {
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, default: "patient", required: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String },
    address: { type: String },
    medicalHistory: [{ type: String }], // Array of strings as per requirements
    
    // Additional fields for compatibility
    firstName: { type: String },
    lastName: { type: String },
    patientType: { type: String, enum: ["ENT", "Gynecology"] },
    assignedDoctor: { type: mongoose.Schema.Types.ObjectId, ref: "Doctor" },
    isActive: { type: Boolean, default: true },
    lastLogin: { type: Date }
  },
  { timestamps: true }
);

// Hash password before save
patientSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  
  // Set password changed timestamp
  if (this.isModified("password") && !this.isNew) {
    this.passwordChangedAt = Date.now() - 1000; // Subtract 1 second to ensure token is created after password change
  }
  
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Method to compare passwords
patientSchema.methods.matchPassword = async function (enteredPassword) {
  return bcrypt.compare(enteredPassword, this.password);
};

// Method to check if password was changed after JWT was issued
patientSchema.methods.changedPasswordAfter = function (JWTTimestamp) {
  if (this.passwordChangedAt) {
    const changedTimestamp = parseInt(this.passwordChangedAt.getTime() / 1000, 10);
    return JWTTimestamp < changedTimestamp;
  }
  return false;
};

const Patient = mongoose.model("Patient", patientSchema);
export default Patient;

