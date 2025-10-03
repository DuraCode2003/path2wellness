import express from 'express';
import {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
  getUserStatistics,
  assignDoctorToPatient
} from '../controllers/userManagementController.js';
import { protect, authorize } from '../middlewares/auth.js';

const router = express.Router();

// All routes require authentication
router.use(protect);

// RESTful CRUD routes for user management across collections
router.get('/', authorize('admin'), getAllUsers);           // GET /api/users → Get all users
router.post('/', authorize('admin'), createUser);          // POST /api/users → Create user
router.get('/statistics', authorize('admin'), getUserStatistics); // GET /api/users/statistics → Get statistics
router.get('/:id', authorize('admin'), getUserById);       // GET /api/users/:id → Get user by ID
router.put('/:id', authorize('admin'), updateUser);        // PUT /api/users/:id → Update user
router.delete('/:id', authorize('admin'), deleteUser);     // DELETE /api/users/:id → Delete user
router.patch('/:patientId/assign-doctor', authorize('admin'), assignDoctorToPatient);

export default router;
