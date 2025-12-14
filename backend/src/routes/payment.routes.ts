import { Router } from 'express';
import {
  createPaymentIntent,
  confirmPayment,
  getPaymentHistory,
  handleWebhook,
} from '../controllers/payment.controller';
import { authenticateToken } from '../middleware/auth';

const router = Router();

// Protected routes
router.post('/create-intent', authenticateToken, createPaymentIntent);
router.post('/:paymentId/confirm', authenticateToken, confirmPayment);
router.get('/history', authenticateToken, getPaymentHistory);

// Webhook (no auth - validated by payment gateway signature)
router.post('/webhook', handleWebhook);

export default router;
