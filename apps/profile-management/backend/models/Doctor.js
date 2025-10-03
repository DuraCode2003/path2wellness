import mongoose from "mongoose";
import bcrypt from "bcryptjs";

// Doctor schema (stored in 'doctors' collection)
const doctorSchema = new mongoose.Schema(
  {
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, default: "doctor", required: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String },
    specialization: { type: String, required: true },
    licenseNumber: { type: String, required: true },
    yearsOfExperience: { type: Number, required: true },
    
    // Additional fields for compatibility
    firstName: { type: String },
    lastName: { type: String },
    doctorType: { type: String, enum: ["ENT", "Gynecology"] },
    assignedPatients: [{ type: mongoose.Schema.Types.ObjectId, ref: "Patient" }],
    isActive: { type: Boolean, default: true },
    lastLogin: { type: Date },
    
    // Password management
    passwordChangedAt: { type: Date }
  },
  { timestamps: true }
);

// Hash password before save
doctorSchema.pre("save", async function (next) {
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
doctorSchema.methods.matchPassword = async function (enteredPassword) {
  return bcrypt.compare(enteredPassword, this.password);
};

// Method to check if password was changed after JWT was issued
doctorSchema.methods.changedPasswordAfter = function (JWTTimestamp) {
  if (this.passwordChangedAt) {
    const changedTimestamp = parseInt(this.passwordChangedAt.getTime() / 1000, 10);
    return JWTTimestamp < changedTimestamp;
  }
  return false;
};

const Doctor = mongoose.model("Doctor", doctorSchema);
export default Doctor;
