import express from "express";
import { protect } from "../middlewares/authMiddleware.js";
import { authorizeRoles } from "../middlewares/roleMiddleware.js";
import {
  getDashboardStats,
  createDoctor,
  getAllDoctors,
  updateDoctor,
  deleteDoctor,
  createPatient,
  getAllPatients,
  updatePatient,
  deletePatient,
  assignPatientToDoctor,
  updateCredentials,
  getAllUsersForCredentials
} from "../controllers/adminController.js";

const router = express.Router();

// Dashboard Stats
router.get("/stats", protect, authorizeRoles("Admin"), getDashboardStats);
router.get("/dashboard-stats", protect, authorizeRoles("Admin"), getDashboardStats);

// Doctor Management Routes
router.post("/doctors", protect, authorizeRoles("Admin"), createDoctor);
router.get("/doctors", protect, authorizeRoles("Admin"), getAllDoctors);
router.put("/doctors/:id", protect, authorizeRoles("Admin"), updateDoctor);
router.delete("/doctors/:id", protect, authorizeRoles("Admin"), deleteDoctor);

// Patient Management Routes
router.post("/patients", protect, authorizeRoles("Admin"), createPatient);
router.get("/patients", protect, authorizeRoles("Admin"), getAllPatients);
router.put("/patients/:id", protect, authorizeRoles("Admin"), updatePatient);
router.delete("/patients/:id", protect, authorizeRoles("Admin"), deletePatient);

// Assignment Routes
router.post("/assign-patient", protect, authorizeRoles("Admin"), assignPatientToDoctor);

// Credentials Management Routes
router.get("/credentials", protect, authorizeRoles("Admin"), getAllUsersForCredentials);
router.put("/credentials", protect, authorizeRoles("Admin"), updateCredentials);

export default router;


