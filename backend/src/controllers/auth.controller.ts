import { Response, NextFunction } from 'express';
import { auth, db } from '../config/firebase';
import { logger } from '../utils/logger';
import { AuthRequest } from '../middleware/auth';

// Register new user (handled by Firebase client SDK)
// This is just for creating user profile in Firestore
export const createUserProfile = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const userId = req.user?.uid;
    if (!userId) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const { displayName, email, phone, role } = req.body;

    const userProfile = {
      userId,
      displayName,
      email,
      phone,
      role: role || 'customer',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    await db.collection('users').doc(userId).set(userProfile);

    res.status(201).json({
      success: true,
      user: userProfile,
    });
  } catch (error) {
    logger.error('Error creating user profile:', error);
    next(error);
  }
};

// Get user profile
export const getUserProfile = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const userId = req.user?.uid;
    if (!userId) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const userDoc = await db.collection('users').doc(userId).get();

    if (!userDoc.exists) {
      return res.status(404).json({ error: 'User profile not found' });
    }

    res.json({
      user: {
        id: userDoc.id,
        ...userDoc.data(),
      },
    });
  } catch (error) {
    logger.error('Error getting user profile:', error);
    next(error);
  }
};

// Update user profile
export const updateUserProfile = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const userId = req.user?.uid;
    if (!userId) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const { displayName, phone, address } = req.body;

    await db.collection('users').doc(userId).update({
      displayName,
      phone,
      address,
      updatedAt: new Date().toISOString(),
    });

    res.json({
      success: true,
      message: 'Profile updated successfully',
    });
  } catch (error) {
    logger.error('Error updating user profile:', error);
    next(error);
  }
};

// Set custom claims (admin only)
export const setCustomClaims = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    if (req.user?.role !== 'admin') {
      return res.status(403).json({ error: 'Forbidden. Admin only.' });
    }

    const { userId, claims } = req.body;

    if (!userId || !claims) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Set custom claims in Firebase Auth
    await auth.setCustomUserClaims(userId, claims);

    // Update role in Firestore
    if (claims.role) {
      await db.collection('users').doc(userId).update({
        role: claims.role,
        updatedAt: new Date().toISOString(),
      });
    }

    res.json({
      success: true,
      message: 'Custom claims updated',
    });
  } catch (error) {
    logger.error('Error setting custom claims:', error);
    next(error);
  }
};

// Delete user account
export const deleteUserAccount = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const userId = req.user?.uid;
    if (!userId) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    // Soft delete in Firestore
    await db.collection('users').doc(userId).update({
      isDeleted: true,
      deletedAt: new Date().toISOString(),
    });

    // Optionally delete from Firebase Auth (requires admin privileges)
    // await auth.deleteUser(userId);

    res.json({
      success: true,
      message: 'Account deleted successfully',
    });
  } catch (error) {
    logger.error('Error deleting user account:', error);
    next(error);
  }
};
