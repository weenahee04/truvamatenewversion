# 🚀 Truvamate Backend - Complete Setup Guide

## ✅ สรุปสิ่งที่ทำเสร็จแล้ว

### Backend เปลี่ยนแปลง:
- ✅ เปลี่ยนจาก PostgreSQL/TypeORM → **Firebase Admin SDK**
- ✅ เปลี่ยนจาก JWT Authentication → **Firebase Authentication**
- ✅ ลบ dependencies เก่า: TypeORM, bcryptjs, ioredis, Bull queues
- ✅ เพิ่ม Firebase Admin SDK
- ✅ **TypeScript compilation ผ่าน 100%** 🎉

### Controllers ที่พร้อมใช้งาน:
1. **✅ Referral Controller** - ระบบแนะนำเพื่อน (401 lines)
   - สร้าง/ตรวจสอบ referral code
   - ลงทะเบียน referral
   - คำนวณ commission อัตโนมัติ
   - ดู stats และ earnings
   
2. **✅ Order Controller** - จัดการคำสั่งซื้อ (211 lines)
   - สร้างคำสั่งซื้อ
   - Auto-process referral commission เมื่อ order completed
   
3. **✅ Product Controller** - จัดการสินค้า (193 lines)
   - CRUD operations สำหรับสินค้า
   - ค้นหาสินค้า
   - แบ่งตามหมวดหมู่
   
4. **✅ Auth Controller** - จัดการ user profiles
5. **✅ Payment Controller** - รับชำระเงิน
6. **✅ Lotto Controller** - ระบบลอตเตอรี่

### API Routes ที่พร้อมใช้งาน:
```
/api/referrals/* - ระบบแนะนำเพื่อน
/api/orders/* - คำสั่งซื้อ
/api/products/* - สินค้า
/api/auth/* - ข้อมูลผู้ใช้
/api/payment/* - ชำระเงิน
/api/lotto/* - ลอตเตอรี่
```

---

## 🔥 Firebase Setup (ต้องทำก่อน start server!)

### วิธีที่ 1: ใช้ Service Account Key File (แนะนำ - ง่ายที่สุด)

1. **ไปที่ Firebase Console:**
   ```
   https://console.firebase.google.com/
   ```

2. **เลือก Project ของคุณ** (truvamate-xxxxx)

3. **ไปที่ Project Settings:**
   - คลิกเฟืองด้านบน → Project settings
   - เลือกแท็บ **Service accounts**

4. **สร้าง Private Key:**
   - คลิก **Generate new private key**
   - ยืนยันโดยคลิก **Generate key**
   - ไฟล์ JSON จะถูกดาวน์โหลดมา

5. **วางไฟล์ JSON ใน backend folder:**
   ```bash
   # ย้ายไฟล์ที่ดาวน์โหลดมาไว้ที่:
   backend/serviceAccountKey.json
   ```

6. **อัพเดท .env:**
   ```env
   FIREBASE_SERVICE_ACCOUNT_PATH=./serviceAccountKey.json
   ```

### วิธีที่ 2: ใช้ Environment Variables

1. **Copy ข้อมูลจาก Service Account JSON:**
   ```json
   {
     "project_id": "truvamate-xxxxx",
     "client_email": "firebase-adminsdk-xxxxx@truvamate-xxxxx.iam.gserviceaccount.com",
     "private_key": "-----BEGIN PRIVATE KEY-----\\nYOUR_KEY_HERE\\n-----END PRIVATE KEY-----\\n"
   }
   ```

2. **ใส่ใน .env:**
   ```env
   FIREBASE_PROJECT_ID=truvamate-xxxxx
   FIREBASE_CLIENT_EMAIL=firebase-adminsdk-xxxxx@truvamate-xxxxx.iam.gserviceaccount.com
   FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYOUR_KEY_HERE\n-----END PRIVATE KEY-----\n"
   FIREBASE_STORAGE_BUCKET=truvamate-xxxxx.appspot.com
   ```

---

## 🚀 Start Backend Server

### 1. Install Dependencies (ถ้ายังไม่ได้ทำ):
```powershell
cd "c:\Users\ADMIN\Downloads\truvamate-marketplace (1)\backend"
npm install
```

### 2. Build TypeScript:
```powershell
npm run build
```

### 3. Start Development Server:
```powershell
npm run dev
```

### 4. คาดว่าจะเห็น:
```
✅ Firebase connected successfully
🚀 Server running on port 5000
🌍 Environment: development
📡 API URL: http://localhost:5000
🔥 Firebase Project: truvamate-xxxxx
```

---

## 🧪 ทดสอบ Backend

### Test 1: Health Check
```powershell
# ใน PowerShell อีก window:
Invoke-WebRequest -Uri "http://localhost:5000/health" -Method GET | Select-Object -ExpandProperty Content
```

คาดว่าจะได้:
```json
{
  "status": "ok",
  "timestamp": "2025-12-14T...",
  "environment": "development",
  "firebase": "connected"
}
```

### Test 2: API Info
```powershell
Invoke-WebRequest -Uri "http://localhost:5000/api" -Method GET | Select-Object -ExpandProperty Content
```

### Test 3: Create Referral Code (ต้อง login ก่อน)

**Step 1: Get Firebase ID Token จาก frontend:**
```javascript
// ใน browser console (F12) ที่ frontend:
const user = firebase.auth().currentUser;
const token = await user.getIdToken();
console.log(token);
```

**Step 2: Test API:**
```powershell
$token = "YOUR_FIREBASE_TOKEN_HERE"
$headers = @{
    "Authorization" = "Bearer $token"
    "Content-Type" = "application/json"
}

Invoke-WebRequest `
    -Uri "http://localhost:5000/api/referrals/create" `
    -Method POST `
    -Headers $headers `
    -Body '{}' | Select-Object -ExpandProperty Content
```

---

## 🔗 เชื่อมต่อ Frontend กับ Backend

### อัพเดท Frontend API Configuration:

1. **สร้างไฟล์ `src/services/api.ts`:**
```typescript
const API_BASE_URL = process.env.NODE_ENV === 'production'
  ? 'https://api.truvamate.com' // Production URL
  : 'http://localhost:5000/api'; // Development URL

export const api = {
  // Referrals
  createReferralCode: async () => {
    const token = await firebase.auth().currentUser?.getIdToken();
    const response = await fetch(`${API_BASE_URL}/referrals/create`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });
    return response.json();
  },

  validateReferralCode: async (code: string) => {
    const response = await fetch(`${API_BASE_URL}/referrals/validate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code }),
    });
    return response.json();
  },

  // Orders
  createOrder: async (orderData: any) => {
    const token = await firebase.auth().currentUser?.getIdToken();
    const response = await fetch(`${API_BASE_URL}/orders`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(orderData),
    });
    return response.json();
  },

  // Products
  getProducts: async () => {
    const response = await fetch(`${API_BASE_URL}/products`);
    return response.json();
  },
};
```

2. **ใช้ในหน้า React:**
```typescript
import { api } from '../services/api';

// ในส่วน component:
const handleCreateReferralCode = async () => {
  try {
    const result = await api.createReferralCode();
    console.log('Referral code created:', result);
  } catch (error) {
    console.error('Error:', error);
  }
};
```

---

## 📊 Firestore Collections ที่ต้องมี

Backend จะสร้างอัตโนมัติเมื่อมีข้อมูล แต่ถ้าต้องการสร้างล่วงหน้า:

### 1. `referralCodes`
```javascript
{
  userId: string,
  code: string (unique),
  totalReferrals: number,
  totalEarnings: number,
  createdAt: timestamp,
  isActive: boolean
}
```

### 2. `referrals`
```javascript
{
  referrerId: string,
  referredUserId: string,
  code: string,
  status: 'pending' | 'completed',
  orderValue: number,
  commission: number,
  createdAt: timestamp,
  completedAt: timestamp
}
```

### 3. `orders`
```javascript
{
  userId: string,
  items: array,
  total: number,
  type: string,
  paymentMethod: string,
  status: 'pending' | 'completed',
  createdAt: timestamp
}
```

### 4. `products`
```javascript
{
  sellerId: string,
  title: string,
  description: string,
  price: number,
  category: string,
  images: array,
  isActive: boolean,
  createdAt: timestamp
}
```

### 5. `settings/referral` (Document)
```javascript
{
  commissionRate: 10,  // 10%
  minOrderValue: 500,  // THB
  maxCommission: 500   // THB
}
```

---

## ⚙️ Firebase Security Rules

ไปที่ Firestore Database → Rules และเพิ่ม:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Referral codes - อ่านได้ทุกคน, เขียนได้เฉพาะเจ้าของ
    match /referralCodes/{codeId} {
      allow read: if true;
      allow create: if request.auth != null && request.auth.uid == request.resource.data.userId;
      allow update, delete: if request.auth != null && request.auth.uid == resource.data.userId;
    }
    
    // Referrals - อ่าน/เขียนได้เฉพาะคนที่เกี่ยวข้อง
    match /referrals/{referralId} {
      allow read: if request.auth != null && 
        (request.auth.uid == resource.data.referrerId || 
         request.auth.uid == resource.data.referredUserId);
      allow write: if request.auth != null;
    }
    
    // Orders - เจ้าของอ่าน/เขียนได้
    match /orders/{orderId} {
      allow read: if request.auth != null && request.auth.uid == resource.data.userId;
      allow create: if request.auth != null && request.auth.uid == request.resource.data.userId;
      allow update: if request.auth != null && request.auth.uid == resource.data.userId;
    }
    
    // Products - อ่านได้ทุกคน
    match /products/{productId} {
      allow read: if true;
      allow create: if request.auth != null;
      allow update, delete: if request.auth != null && request.auth.uid == resource.data.sellerId;
    }
    
    // Settings - admin only
    match /settings/{settingId} {
      allow read: if true;
      allow write: if request.auth != null && request.auth.token.role == 'admin';
    }
  }
}
```

---

## 🐛 Troubleshooting

### Error: "Firebase not connected"
```powershell
# ตรวจสอบว่า serviceAccountKey.json อยู่ที่ถูกต้อง:
Test-Path ".\serviceAccountKey.json"

# หรือตรวจสอบ environment variables:
Get-Content .env | Select-String "FIREBASE"
```

### Error: "Port 5000 already in use"
```powershell
# หา process ที่ใช้ port 5000:
Get-NetTCPConnection -LocalPort 5000

# ฆ่า process:
Stop-Process -Id <PID> -Force

# หรือเปลี่ยน port ใน .env:
PORT=5001
```

### TypeScript Errors
```powershell
# ลบ dist และ build ใหม่:
Remove-Item -Recurse -Force dist
npm run build
```

---

## 📈 Next Steps

### 1. ทดสอบ End-to-End Flow:
- [ ] Register user ด้วย referral code
- [ ] Create order
- [ ] Verify commission ถูกบันทึก

### 2. Production Deployment:
- [ ] Deploy backend ไปที่ Vercel/Railway
- [ ] อัพเดท CORS settings
- [ ] ตั้ง environment variables บน hosting

### 3. Monitoring:
- [ ] ติดตั้ง error tracking (Sentry)
- [ ] เพิ่ม logging
- [ ] ตั้ง alerts สำหรับ errors

---

## 📞 Support

ถ้ามีปัญหา check:
1. Firebase credentials ถูกต้องหรือไม่
2. Port 5000 ว่างหรือไม่
3. npm install เสร็จหรือยัง
4. .env file มีข้อมูลครบหรือไม่

**Happy Coding! 🚀**
