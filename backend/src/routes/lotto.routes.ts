import { Router } from 'express';
import {
  getJackpots,
  getGameRules,
  getMyTickets,
  getMyOrders,
  purchaseTicket,
  checkResults,
  getDrawHistory,
} from '../controllers/lotto.controller';
import { authenticateToken } from '../middleware/auth';

const router = Router();

// Public routes
router.get('/jackpots', getJackpots);
router.get('/rules', getGameRules);
router.get('/history/:gameType', getDrawHistory);

// Protected routes
router.get('/my-tickets', authenticateToken, getMyTickets);
router.get('/my-orders', authenticateToken, getMyOrders);
router.post('/purchase', authenticateToken, purchaseTicket);
router.get('/check/:ticketId', authenticateToken, checkResults);

export default router;
