import Doctor from "../models/Doctor.js";
import Patient from "../models/Patient.js";
import asyncHandler from "express-async-handler";

// Create Doctor
export const createDoctor = asyncHandler(async (req, res) => {
  const { name, email, phone, specialization, username, password } = req.body;
  
  if (!name || !email || !phone || !specialization || !username || !password) {
    return res.status(400).json({ message: "All fields are required" });
  }

  // Check if doctor already exists
  const doctorExists = await Doctor.findOne({ 
    $or: [{ email }, { username }] 
  });

  if (doctorExists) {
    return res.status(400).json({ message: "Doctor with this email or username already exists" });
  }

  const doctor = await Doctor.create({
    name,
    email,
    phone,
    specialization,
    username,
    password
  });

  res.status(201).json({
    _id: doctor._id,
    name: doctor.name,
    email: doctor.email,
    phone: doctor.phone,
    specialization: doctor.specialization,
    username: doctor.username,
    isActive: doctor.isActive,
    createdAt: doctor.createdAt
  });
});

// Get All Doctors
export const getDoctors = asyncHandler(async (req, res) => {
  const { specialization, search } = req.query;
  let filter = { isActive: true };

  if (specialization) {
    filter.specialization = specialization;
  }

  if (search) {
    filter.$or = [
      { name: { $regex: search, $options: 'i' } },
      { email: { $regex: search, $options: 'i' } },
      { username: { $regex: search, $options: 'i' } }
    ];
  }

  const doctors = await Doctor.find(filter)
    .populate('patients', 'name email category')
    .select('-password')
    .sort({ createdAt: -1 });

  res.json(doctors);
});

// Get Doctor by ID
export const getDoctorById = asyncHandler(async (req, res) => {
  const doctor = await Doctor.findById(req.params.id)
    .populate('patients', 'name email phone category age gender')
    .select('-password');

  if (!doctor) {
    return res.status(404).json({ message: "Doctor not found" });
  }

  res.json(doctor);
});

// Update Doctor
export const updateDoctor = asyncHandler(async (req, res) => {
  const doctor = await Doctor.findById(req.params.id);

  if (!doctor) {
    return res.status(404).json({ message: "Doctor not found" });
  }

  const { name, email, phone, specialization, username, password } = req.body;

  // Check if email or username is being changed and already exists
  if (email && email !== doctor.email) {
    const emailExists = await Doctor.findOne({ email, _id: { $ne: req.params.id } });
    if (emailExists) {
      return res.status(400).json({ message: "Email already exists" });
    }
  }

  if (username && username !== doctor.username) {
    const usernameExists = await Doctor.findOne({ username, _id: { $ne: req.params.id } });
    if (usernameExists) {
      return res.status(400).json({ message: "Username already exists" });
    }
  }

  doctor.name = name || doctor.name;
  doctor.email = email || doctor.email;
  doctor.phone = phone || doctor.phone;
  doctor.specialization = specialization || doctor.specialization;
  doctor.username = username || doctor.username;
  
  if (password) {
    doctor.password = password;
  }

  const updatedDoctor = await doctor.save();

  res.json({
    _id: updatedDoctor._id,
    name: updatedDoctor.name,
    email: updatedDoctor.email,
    phone: updatedDoctor.phone,
    specialization: updatedDoctor.specialization,
    username: updatedDoctor.username,
    isActive: updatedDoctor.isActive,
    updatedAt: updatedDoctor.updatedAt
  });
});

// Delete Doctor (Soft delete)
export const deleteDoctor = asyncHandler(async (req, res) => {
  const doctor = await Doctor.findById(req.params.id);

  if (!doctor) {
    return res.status(404).json({ message: "Doctor not found" });
  }

  // Soft delete by setting isActive to false
  doctor.isActive = false;
  await doctor.save();

  // Remove doctor assignment from patients
  await Patient.updateMany(
    { assignedDoctor: doctor._id },
    { $unset: { assignedDoctor: 1 } }
  );

  res.json({ message: "Doctor deleted successfully" });
});
