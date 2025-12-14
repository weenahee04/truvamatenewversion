import { Router } from 'express';
import authRoutes from './auth.routes';
import lottoRoutes from './lotto.routes';
import paymentRoutes from './payment.routes';
import referralRoutes from './referral.routes';
import orderRoutes from './order.routes';
import productRoutes from './product.routes';

const router = Router();

router.use('/auth', authRoutes);
router.use('/lotto', lottoRoutes);
router.use('/payments', paymentRoutes);
router.use('/referrals', referralRoutes);
router.use('/orders', orderRoutes);
router.use('/products', productRoutes);

// API info
router.get('/', (_req, res) => {
  res.json({
    message: 'Truvamate API',
    version: '1.0.0',
    endpoints: {
      auth: '/api/auth',
      lotto: '/api/lotto',
      payments: '/api/payments',
      referrals: '/api/referrals',
      orders: '/api/orders',
      products: '/api/products',
    },
  });
});

export default router;
