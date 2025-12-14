import { Router } from 'express';
import {
  createUserProfile,
  getUserProfile,
  updateUserProfile,
  setCustomClaims,
  deleteUserAccount,
} from '../controllers/auth.controller';
import { authenticateToken, requireAdmin } from '../middleware/auth';

const router = Router();

// Protected routes - all require Firebase auth
router.post('/profile', authenticateToken, createUserProfile);
router.get('/profile', authenticateToken, getUserProfile);
router.put('/profile', authenticateToken, updateUserProfile);
router.delete('/account', authenticateToken, deleteUserAccount);

// Admin only
router.post('/set-claims', authenticateToken, requireAdmin, setCustomClaims);

export default router;
