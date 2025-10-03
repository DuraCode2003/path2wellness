import express from "express";
import { protect } from "../middlewares/authMiddleware.js";
import { authorizeRoles } from "../middlewares/roleMiddleware.js";
import {
  createAppointment,
  getAppointments,
  getAppointmentById,
  updateAppointment,
  deleteAppointment,
  getUpcomingAppointments,
  getAppointmentsByDateRange
} from "../controllers/appointmentController.js";

const router = express.Router();

// Admin routes for appointment management
router.post("/", protect, authorizeRoles("Admin"), createAppointment);
router.get("/", protect, authorizeRoles("Admin", "Doctor"), getAppointments);
router.get("/upcoming", protect, authorizeRoles("Admin", "Doctor"), getUpcomingAppointments);
router.get("/date-range", protect, authorizeRoles("Admin", "Doctor"), getAppointmentsByDateRange);
router.get("/:id", protect, authorizeRoles("Admin", "Doctor"), getAppointmentById);
router.put("/:id", protect, authorizeRoles("Admin"), updateAppointment);
router.delete("/:id", protect, authorizeRoles("Admin"), deleteAppointment);

export default router;