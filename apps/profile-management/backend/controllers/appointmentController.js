import Appointment from "../models/Appointment.js";
import Doctor from "../models/Doctor.js";
import Patient from "../models/Patient.js";
import asyncHandler from "express-async-handler";

// Create Appointment
export const createAppointment = asyncHandler(async (req, res) => {
  const { patient, doctor, date, time, reason, notes } = req.body;

  if (!patient || !doctor || !date || !time || !reason) {
    return res.status(400).json({ message: "Patient, doctor, date, time, and reason are required" });
  }

  // Validate patient and doctor exist
  const patientExists = await Patient.findById(patient);
  const doctorExists = await Doctor.findById(doctor);

  if (!patientExists) {
    return res.status(404).json({ message: "Patient not found" });
  }

  if (!doctorExists) {
    return res.status(404).json({ message: "Doctor not found" });
  }

  // Check for appointment conflicts (same doctor, same date and time)
  const conflictingAppointment = await Appointment.findOne({
    doctor,
    date: new Date(date),
    time,
    status: { $ne: "Cancelled" }
  });

  if (conflictingAppointment) {
    return res.status(400).json({ message: "Doctor already has an appointment at this date and time" });
  }

  const appointment = await Appointment.create({
    patient,
    doctor,
    date: new Date(date),
    time,
    reason,
    notes,
    createdBy: req.user?.id
  });

  const populatedAppointment = await Appointment.findById(appointment._id)
    .populate('patient', 'name email phone category')
    .populate('doctor', 'name specialization email phone');

  res.status(201).json(populatedAppointment);
});

// Get All Appointments
export const getAppointments = asyncHandler(async (req, res) => {
  const { status, doctor, patient, date } = req.query;
  let filter = {};

  if (status) {
    filter.status = status;
  }

  if (doctor) {
    filter.doctor = doctor;
  }

  if (patient) {
    filter.patient = patient;
  }

  if (date) {
    const startDate = new Date(date);
    const endDate = new Date(date);
    endDate.setDate(endDate.getDate() + 1);
    filter.date = { $gte: startDate, $lt: endDate };
  }

  const appointments = await Appointment.find(filter)
    .populate('patient', 'name email phone category age gender')
    .populate('doctor', 'name specialization email phone')
    .sort({ date: 1, time: 1 });

  res.json(appointments);
});

// Get Appointment by ID
export const getAppointmentById = asyncHandler(async (req, res) => {
  const appointment = await Appointment.findById(req.params.id)
    .populate('patient', 'name email phone category age gender')
    .populate('doctor', 'name specialization email phone');

  if (!appointment) {
    return res.status(404).json({ message: "Appointment not found" });
  }

  res.json(appointment);
});

// Update Appointment
export const updateAppointment = asyncHandler(async (req, res) => {
  const appointment = await Appointment.findById(req.params.id);

  if (!appointment) {
    return res.status(404).json({ message: "Appointment not found" });
  }

  const { patient, doctor, date, time, reason, notes, status } = req.body;

  // If date, time, or doctor is being changed, check for conflicts
  if ((date && date !== appointment.date.toISOString().split('T')[0]) || 
      (time && time !== appointment.time) || 
      (doctor && doctor !== appointment.doctor.toString())) {
    
    const conflictingAppointment = await Appointment.findOne({
      doctor: doctor || appointment.doctor,
      date: new Date(date || appointment.date),
      time: time || appointment.time,
      status: { $ne: "Cancelled" },
      _id: { $ne: req.params.id }
    });

    if (conflictingAppointment) {
      return res.status(400).json({ message: "Doctor already has an appointment at this date and time" });
    }
  }

  // Validate patient and doctor if they're being changed
  if (patient && patient !== appointment.patient.toString()) {
    const patientExists = await Patient.findById(patient);
    if (!patientExists) {
      return res.status(404).json({ message: "Patient not found" });
    }
  }

  if (doctor && doctor !== appointment.doctor.toString()) {
    const doctorExists = await Doctor.findById(doctor);
    if (!doctorExists) {
      return res.status(404).json({ message: "Doctor not found" });
    }
  }

  appointment.patient = patient || appointment.patient;
  appointment.doctor = doctor || appointment.doctor;
  appointment.date = date ? new Date(date) : appointment.date;
  appointment.time = time || appointment.time;
  appointment.reason = reason || appointment.reason;
  appointment.notes = notes !== undefined ? notes : appointment.notes;
  appointment.status = status || appointment.status;

  const updatedAppointment = await appointment.save();

  const populatedAppointment = await Appointment.findById(updatedAppointment._id)
    .populate('patient', 'name email phone category')
    .populate('doctor', 'name specialization email phone');

  res.json(populatedAppointment);
});

// Delete/Cancel Appointment
export const deleteAppointment = asyncHandler(async (req, res) => {
  const appointment = await Appointment.findById(req.params.id);

  if (!appointment) {
    return res.status(404).json({ message: "Appointment not found" });
  }

  // Instead of hard delete, mark as cancelled
  appointment.status = "Cancelled";
  await appointment.save();

  res.json({ message: "Appointment cancelled successfully" });
});

// Get Upcoming Appointments
export const getUpcomingAppointments = asyncHandler(async (req, res) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const appointments = await Appointment.find({
    date: { $gte: today },
    status: "Scheduled"
  })
    .populate('patient', 'name email phone category')
    .populate('doctor', 'name specialization email phone')
    .sort({ date: 1, time: 1 })
    .limit(10);

  res.json(appointments);
});

// Get Appointments by Date Range
export const getAppointmentsByDateRange = asyncHandler(async (req, res) => {
  const { startDate, endDate } = req.query;

  if (!startDate || !endDate) {
    return res.status(400).json({ message: "Start date and end date are required" });
  }

  const appointments = await Appointment.find({
    date: {
      $gte: new Date(startDate),
      $lte: new Date(endDate)
    }
  })
    .populate('patient', 'name email phone category')
    .populate('doctor', 'name specialization email phone')
    .sort({ date: 1, time: 1 });

  res.json(appointments);
});

