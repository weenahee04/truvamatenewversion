import { Response, NextFunction } from 'express';
import { db } from '../config/firebase';
import { logger } from '../utils/logger';
import { AuthRequest } from '../middleware/auth';

// Create payment intent (Stripe/Omise)
export const createPaymentIntent = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const userId = req.user?.uid;
    if (!userId) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const { amount, currency, paymentMethod } = req.body;

    if (!amount || !currency || !paymentMethod) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Create payment record
    const paymentData = {
      userId,
      amount,
      currency,
      paymentMethod,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };

    const paymentRef = await db.collection('payments').add(paymentData);

    // In production, integrate with actual payment gateway (Stripe/Omise)
    // For now, just return a mock intent
    res.status(201).json({
      success: true,
      paymentId: paymentRef.id,
      clientSecret: `mock_secret_${paymentRef.id}`,
      payment: paymentData,
    });
  } catch (error) {
    logger.error('Error creating payment intent:', error);
    next(error);
  }
};

// Confirm payment
export const confirmPayment = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const userId = req.user?.uid;
    if (!userId) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const { paymentId } = req.params;
    const { paymentIntentId } = req.body;

    const paymentDoc = await db.collection('payments').doc(paymentId).get();

    if (!paymentDoc.exists) {
      return res.status(404).json({ error: 'Payment not found' });
    }

    const payment = paymentDoc.data();

    if (payment?.userId !== userId) {
      return res.status(403).json({ error: 'Forbidden' });
    }

    // Update payment status
    await paymentDoc.ref.update({
      status: 'completed',
      paymentIntentId,
      completedAt: new Date().toISOString(),
    });

    res.json({
      success: true,
      message: 'Payment confirmed',
    });
  } catch (error) {
    logger.error('Error confirming payment:', error);
    next(error);
  }
};

// Get payment history
export const getPaymentHistory = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const userId = req.user?.uid;
    if (!userId) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const snapshot = await db.collection('payments')
      .where('userId', '==', userId)
      .orderBy('createdAt', 'desc')
      .get();

    const payments = snapshot.docs.map((doc: any) => ({
      id: doc.id,
      ...doc.data(),
    }));

    res.json({ payments });
  } catch (error) {
    logger.error('Error getting payment history:', error);
    next(error);
  }
};

// Webhook handler for payment gateway
export const handleWebhook = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { event, data } = req.body;

    logger.info('Payment webhook received:', { event, data });

    // Handle different webhook events
    switch (event) {
      case 'payment.succeeded':
        // Update payment status
        if (data.paymentId) {
          await db.collection('payments').doc(data.paymentId).update({
            status: 'completed',
            completedAt: new Date().toISOString(),
          });
        }
        break;

      case 'payment.failed':
        // Update payment status
        if (data.paymentId) {
          await db.collection('payments').doc(data.paymentId).update({
            status: 'failed',
            failedAt: new Date().toISOString(),
            failureReason: data.reason,
          });
        }
        break;

      default:
        logger.warn('Unknown webhook event:', event);
    }

    res.json({ received: true });
  } catch (error) {
    logger.error('Error handling webhook:', error);
    next(error);
  }
};
