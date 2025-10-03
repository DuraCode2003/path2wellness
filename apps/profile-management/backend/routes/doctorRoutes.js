import express from "express";
import { protect } from "../middlewares/authMiddleware.js";
import { authorizeRoles } from "../middlewares/roleMiddleware.js";
import {
  createDoctor,
  getDoctors,
  getDoctorById,
  updateDoctor,
  deleteDoctor
} from "../controllers/doctorController.js";

const router = express.Router();

// Public routes (for admin use)
router.post("/", protect, authorizeRoles("Admin"), createDoctor);
router.get("/", getDoctors);
router.get("/:id", getDoctorById);
router.put("/:id", protect, authorizeRoles("Admin"), updateDoctor);
router.delete("/:id", protect, authorizeRoles("Admin"), deleteDoctor);

export default router;


