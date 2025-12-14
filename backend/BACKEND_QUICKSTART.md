# 🚀 Truvamate Backend - Quick Start Guide

## Prerequisites
- Node.js 18+ installed
- Firebase project created
- Firebase service account key

## 1. Install Dependencies

```bash
cd backend
npm install
```

## 2. Configure Firebase

### Option A: Service Account File (Recommended for Development)

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project
3. Go to Project Settings > Service Accounts
4. Click "Generate New Private Key"
5. Save the file as `serviceAccountKey.json` in the `backend` folder
6. Update `.env`:

```env
FIREBASE_SERVICE_ACCOUNT_PATH=./serviceAccountKey.json
```

### Option B: Environment Variables (For Production)

Update `.env` with your Firebase credentials:

```env
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-xxxxx@your-project.iam.gserviceaccount.com
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYOUR_KEY\n-----END PRIVATE KEY-----\n"
FIREBASE_STORAGE_BUCKET=your-project.appspot.com
```

## 3. Start Server

### Development Mode
```bash
npm run dev
```

Server will start at: `http://localhost:5000`

### Production Mode
```bash
npm run build
npm start
```

## 4. Test API

### Health Check
```bash
curl http://localhost:5000/health
```

Expected response:
```json
{
  "status": "ok",
  "timestamp": "2025-12-14T...",
  "environment": "development",
  "firebase": "connected"
}
```

### API Info
```bash
curl http://localhost:5000/api
```

## 5. Available Endpoints

### Public Routes
- `GET /health` - Health check
- `GET /api` - API information
- `POST /api/referrals/validate` - Validate referral code

### Protected Routes (Require Authentication)

#### Referrals
- `POST /api/referrals/create` - Create referral code
- `POST /api/referrals/register` - Register referral
- `GET /api/referrals/my-referrals` - Get user's referrals
- `GET /api/referrals/my-stats` - Get referral stats

#### Orders
- `POST /api/orders` - Create order
- `GET /api/orders/my-orders` - Get user's orders
- `GET /api/orders/:id` - Get order by ID

#### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `GET /api/products/category/:category` - Get products by category
- `GET /api/products/search?q=query` - Search products

### Admin Routes (Require Admin Role)
- `GET /api/referrals/all` - Get all referrals
- `POST /api/referrals/:id/mark-paid` - Mark commission as paid
- `GET /api/referrals/settings` - Get referral settings
- `PUT /api/referrals/settings` - Update referral settings
- `GET /api/orders/all` - Get all orders
- `PUT /api/orders/:id/status` - Update order status

## 6. Testing with curl

### Create Referral Code
```bash
curl -X POST http://localhost:5000/api/referrals/create \
  -H "Authorization: Bearer YOUR_FIREBASE_TOKEN" \
  -H "Content-Type: application/json"
```

### Validate Referral Code
```bash
curl -X POST http://localhost:5000/api/referrals/validate \
  -H "Content-Type: application/json" \
  -d '{"code":"ABC123XYZ456"}'
```

### Register Referral
```bash
curl -X POST http://localhost:5000/api/referrals/register \
  -H "Authorization: Bearer YOUR_FIREBASE_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"code":"ABC123XYZ456","newUserId":"new-user-uid"}'
```

### Create Order
```bash
curl -X POST http://localhost:5000/api/orders \
  -H "Authorization: Bearer YOUR_FIREBASE_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "items": [{"id":"1","title":"Product","quantity":1,"price":1000}],
    "total": 1000,
    "type": "marketplace",
    "paymentMethod": "credit_card"
  }'
```

## 7. Environment Variables Reference

```env
# Server Configuration
NODE_ENV=development
PORT=5000
FRONTEND_URL=http://localhost:3000

# Firebase Admin SDK
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_SERVICE_ACCOUNT_PATH=./serviceAccountKey.json

# Payment Gateways
STRIPE_SECRET_KEY=sk_test_...
OMISE_SECRET_KEY=skey_test_...

# Email Service
SENDGRID_API_KEY=SG....
FROM_EMAIL=noreply@truvamate.com

# Exchange Rate
DEFAULT_EXCHANGE_RATE=35.00
```

## 8. Firestore Collections

The backend will create/use these Firestore collections:

- `users` - User profiles
- `products` - Product catalog
- `orders` - Order history
- `referralCodes` - Referral codes
- `referrals` - Referral relationships
- `referralTransactions` - Commission payments
- `settings` - System settings

## 9. Troubleshooting

### "Firebase not initialized"
- Check if serviceAccountKey.json exists
- Verify FIREBASE_SERVICE_ACCOUNT_PATH in .env
- Ensure Firebase credentials are correct

### "Port 5000 already in use"
- Change PORT in .env to another port (e.g., 5001)
- Or kill the process using port 5000

### "Module not found"
- Run `npm install` again
- Delete node_modules and package-lock.json, then `npm install`

## 10. Next Steps

1. ✅ Start backend server
2. ✅ Test health endpoint
3. ✅ Update frontend API base URL to `http://localhost:5000/api`
4. ✅ Test referral system end-to-end
5. ✅ Deploy to production (Vercel/Railway/Render)

## 11. Production Deployment

### Vercel
```bash
vercel --prod
```

### Railway
```bash
railway up
```

### Render
1. Connect GitHub repo
2. Set environment variables
3. Deploy

---

**API Running at**: http://localhost:5000  
**Frontend**: http://localhost:3000  
**Firestore Console**: https://console.firebase.google.com/

🎉 Backend is ready!
