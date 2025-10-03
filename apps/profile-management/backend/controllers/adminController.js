import Doctor from "../models/Doctor.js";
import Patient from "../models/Patient.js";
import User from "../models/User.js";
import Appointment from "../models/Appointment.js";
import asyncHandler from "express-async-handler";

// Dashboard Stats
export const getDashboardStats = asyncHandler(async (req, res) => {
  const totalDoctors = await Doctor.countDocuments({ isActive: true });
  const totalPatients = await Patient.countDocuments({ isActive: true });
  const totalAppointments = await Appointment.countDocuments();
  const pendingAppointments = await Appointment.countDocuments({ status: "Scheduled" });
  
  const entDoctors = await Doctor.countDocuments({ specialization: "ENT", isActive: true });
  const gynecologyDoctors = await Doctor.countDocuments({ specialization: "Gynecology", isActive: true });
  
  const entPatients = await Patient.countDocuments({ category: "ENT", isActive: true });
  const pregnancyPatients = await Patient.countDocuments({ category: "Pregnancy", isActive: true });

  res.json({
    totalDoctors,
    totalPatients,
    totalAppointments,
    pendingAppointments,
    doctorsBySpecialization: {
      ENT: entDoctors,
      Gynecology: gynecologyDoctors
    },
    patientsByCategory: {
      ENT: entPatients,
      Pregnancy: pregnancyPatients
    }
  });
});

// Create Doctor (Admin only)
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
export const getAllDoctors = asyncHandler(async (req, res) => {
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

// Delete Doctor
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

// Create Patient (Admin only)
export const createPatient = asyncHandler(async (req, res) => {
  const { name, age, gender, email, phone, category, username, password, assignedDoctor } = req.body;
  
  if (!name || !age || !gender || !email || !phone || !category || !username || !password) {
    return res.status(400).json({ message: "All fields are required" });
  }

  // Check if patient already exists
  const patientExists = await Patient.findOne({ 
    $or: [{ email }, { username }] 
  });

  if (patientExists) {
    return res.status(400).json({ message: "Patient with this email or username already exists" });
  }

  // Validate assigned doctor if provided
  if (assignedDoctor) {
    const doctor = await Doctor.findById(assignedDoctor);
    if (!doctor) {
      return res.status(400).json({ message: "Assigned doctor not found" });
    }
  }

  const patient = await Patient.create({
    name,
    age,
    gender,
    email,
    phone,
    category,
    username,
    password,
    assignedDoctor: assignedDoctor || null
  });

  // Add patient to doctor's patients array if assigned
  if (assignedDoctor) {
    await Doctor.findByIdAndUpdate(
      assignedDoctor,
      { $push: { patients: patient._id } }
    );
  }

  res.status(201).json({
    _id: patient._id,
    name: patient.name,
    age: patient.age,
    gender: patient.gender,
    email: patient.email,
    phone: patient.phone,
    category: patient.category,
    username: patient.username,
    assignedDoctor: patient.assignedDoctor,
    isActive: patient.isActive,
    createdAt: patient.createdAt
  });
});

// Get All Patients
export const getAllPatients = asyncHandler(async (req, res) => {
  const { category, search } = req.query;
  let filter = { isActive: true };

  if (category) {
    filter.category = category;
  }

  if (search) {
    filter.$or = [
      { name: { $regex: search, $options: 'i' } },
      { email: { $regex: search, $options: 'i' } },
      { username: { $regex: search, $options: 'i' } }
    ];
  }

  const patients = await Patient.find(filter)
    .populate('assignedDoctor', 'name specialization email phone')
    .select('-password')
    .sort({ createdAt: -1 });

  res.json(patients);
});

// Update Patient
export const updatePatient = asyncHandler(async (req, res) => {
  const patient = await Patient.findById(req.params.id);

  if (!patient) {
    return res.status(404).json({ message: "Patient not found" });
  }

  const { name, age, gender, email, phone, category, username, password, assignedDoctor } = req.body;

  // Check if email or username is being changed and already exists
  if (email && email !== patient.email) {
    const emailExists = await Patient.findOne({ email, _id: { $ne: req.params.id } });
    if (emailExists) {
      return res.status(400).json({ message: "Email already exists" });
    }
  }

  if (username && username !== patient.username) {
    const usernameExists = await Patient.findOne({ username, _id: { $ne: req.params.id } });
    if (usernameExists) {
      return res.status(400).json({ message: "Username already exists" });
    }
  }

  // Handle doctor assignment changes
  if (assignedDoctor !== undefined) {
    // Remove patient from previous doctor's list
    if (patient.assignedDoctor) {
      await Doctor.findByIdAndUpdate(
        patient.assignedDoctor,
        { $pull: { patients: patient._id } }
      );
    }

    // Add patient to new doctor's list
    if (assignedDoctor) {
      const doctor = await Doctor.findById(assignedDoctor);
      if (!doctor) {
        return res.status(400).json({ message: "Assigned doctor not found" });
      }
      await Doctor.findByIdAndUpdate(
        assignedDoctor,
        { $push: { patients: patient._id } }
      );
    }
  }

  patient.name = name || patient.name;
  patient.age = age || patient.age;
  patient.gender = gender || patient.gender;
  patient.email = email || patient.email;
  patient.phone = phone || patient.phone;
  patient.category = category || patient.category;
  patient.username = username || patient.username;
  patient.assignedDoctor = assignedDoctor !== undefined ? assignedDoctor : patient.assignedDoctor;
  
  if (password) {
    patient.password = password;
  }

  const updatedPatient = await patient.save();

  res.json({
    _id: updatedPatient._id,
    name: updatedPatient.name,
    age: updatedPatient.age,
    gender: updatedPatient.gender,
    email: updatedPatient.email,
    phone: updatedPatient.phone,
    category: updatedPatient.category,
    username: updatedPatient.username,
    assignedDoctor: updatedPatient.assignedDoctor,
    isActive: updatedPatient.isActive,
    updatedAt: updatedPatient.updatedAt
  });
});

// Delete Patient
export const deletePatient = asyncHandler(async (req, res) => {
  const patient = await Patient.findById(req.params.id);

  if (!patient) {
    return res.status(404).json({ message: "Patient not found" });
  }

  // Soft delete by setting isActive to false
  patient.isActive = false;
  await patient.save();

  // Remove patient from doctor's patients array
  if (patient.assignedDoctor) {
    await Doctor.findByIdAndUpdate(
      patient.assignedDoctor,
      { $pull: { patients: patient._id } }
    );
  }

  res.json({ message: "Patient deleted successfully" });
});

// Assign Patient to Doctor
export const assignPatientToDoctor = asyncHandler(async (req, res) => {
  const { patientId, doctorId } = req.body;

  if (!patientId || !doctorId) {
    return res.status(400).json({ message: "Patient ID and Doctor ID are required" });
  }

  const patient = await Patient.findById(patientId);
  const doctor = await Doctor.findById(doctorId);

  if (!patient) {
    return res.status(404).json({ message: "Patient not found" });
  }

  if (!doctor) {
    return res.status(404).json({ message: "Doctor not found" });
  }

  // Remove patient from previous doctor if assigned
  if (patient.assignedDoctor) {
    await Doctor.findByIdAndUpdate(
      patient.assignedDoctor,
      { $pull: { patients: patient._id } }
    );
  }

  // Assign patient to new doctor
  patient.assignedDoctor = doctorId;
  await patient.save();

  // Add patient to doctor's patients array
  await Doctor.findByIdAndUpdate(
    doctorId,
    { $addToSet: { patients: patientId } }
  );

  res.json({ 
    message: "Patient assigned to doctor successfully",
    patient: {
      _id: patient._id,
      name: patient.name,
      assignedDoctor: doctorId
    }
  });
});

// Update Credentials (Username/Password)
export const updateCredentials = asyncHandler(async (req, res) => {
  const { userId, userType, username, password } = req.body;

  if (!userId || !userType || (!username && !password)) {
    return res.status(400).json({ message: "User ID, user type, and at least username or password are required" });
  }

  let user;
  if (userType === 'doctor') {
    user = await Doctor.findById(userId);
  } else if (userType === 'patient') {
    user = await Patient.findById(userId);
  } else {
    return res.status(400).json({ message: "Invalid user type" });
  }

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  // Check if username already exists
  if (username && username !== user.username) {
    const Model = userType === 'doctor' ? Doctor : Patient;
    const usernameExists = await Model.findOne({ username, _id: { $ne: userId } });
    if (usernameExists) {
      return res.status(400).json({ message: "Username already exists" });
    }
  }

  if (username) {
    user.username = username;
  }
  
  if (password) {
    user.password = password;
  }

  await user.save();

  res.json({ 
    message: "Credentials updated successfully",
    user: {
      _id: user._id,
      name: user.name,
      username: user.username,
      userType
    }
  });
});

// Get All Users for Credential Management
export const getAllUsersForCredentials = asyncHandler(async (req, res) => {
  const doctors = await Doctor.find({ isActive: true }).select('name email username createdAt');
  const patients = await Patient.find({ isActive: true }).select('name email username createdAt');

  const users = [
    ...doctors.map(doc => ({ ...doc.toObject(), userType: 'doctor' })),
    ...patients.map(pat => ({ ...pat.toObject(), userType: 'patient' }))
  ];

  users.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  res.json(users);
});
