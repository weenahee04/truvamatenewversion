import express, { Application } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import { errorHandler } from './middleware/errorHandler';
import { logger } from './utils/logger';
import routes from './routes';

// Load environment variables
dotenv.config();

const app: Application = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(helmet());
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logging
app.use((req, _res, next) => {
  logger.info(`${req.method} ${req.path}`);
  next();
});

// Health check
app.get('/health', (_req, res) => {
  res.json({ 
    status: 'ok', 
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development',
    firebase: 'connected'
  });
});

// API Routes
app.use('/api', routes);

// Error handling
app.use(errorHandler);

// Initialize Firebase manually (don't auto-call startServer)
let firebaseInitialized = false;

const initializeFirebase = async () => {
  if (!firebaseInitialized) {
    try {
      await import('./config/firebase');
      logger.info('✅ Firebase connected successfully');
      firebaseInitialized = true;
    } catch (error) {
      logger.error('❌ Firebase initialization failed:', error);
      throw error;
    }
  }
};

// For Vercel, export app and initialize Firebase on first request
if (process.env.VERCEL) {
  // In Vercel, initialize Firebase once
  initializeFirebase().catch(err => logger.error('Firebase init error:', err));
} else {
  // Local development - start server normally
  const startServer = async () => {
    try {
      await initializeFirebase();
      app.listen(PORT, () => {
        logger.info(`🚀 Server running on port ${PORT}`);
        logger.info(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
        logger.info(`📡 API URL: http://localhost:${PORT}`);
        logger.info(`🔥 Firebase Project: ${process.env.FIREBASE_PROJECT_ID}`);
      });
    } catch (error) {
      logger.error('❌ Failed to start server:', error);
      process.exit(1);
    }
  };

  startServer();
}

// Handle unhandled rejections
process.on('unhandledRejection', (reason, promise) => {
  logger.error('Unhandled Rejection at:', promise, 'reason:', reason);
});

// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
  logger.error('Uncaught Exception:', error);
  if (!process.env.VERCEL) {
    process.exit(1);
  }
});

// Graceful shutdown
process.on('SIGTERM', () => {
  logger.info('SIGTERM received, shutting down gracefully');
  if (!process.env.VERCEL) {
    process.exit(0);
  }
});

export default app;
