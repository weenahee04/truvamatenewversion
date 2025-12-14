# 🌐 Truvamate Production URLs

## 📝 Fill in after deployment:

### Vercel Deployments:
```
Backend URL:  https://_________________________________.vercel.app
Frontend URL: https://_________________________________.vercel.app
```

### API Endpoints:
```
Health Check: https://_________________________________.vercel.app/health
API Info:     https://_________________________________.vercel.app/api
Referrals:    https://_________________________________.vercel.app/api/referrals
Orders:       https://_________________________________.vercel.app/api/orders
Products:     https://_________________________________.vercel.app/api/products
```

### Firebase:
```
Project ID:     truvamate-e3b97
Auth Domain:    truvamate-e3b97.firebaseapp.com
Storage Bucket: truvamate-e3b97.firebasestorage.app
```

### Vercel Dashboard Links:
```
Backend Project:  https://vercel.com/___________/truvamate-backend
Frontend Project: https://vercel.com/___________/truvamate-marketplace
```

---

## 🧪 Quick Test Commands:

### Test Backend:
```powershell
$backend = "https://YOUR_BACKEND_URL.vercel.app"
Invoke-WebRequest "$backend/health" | ConvertFrom-Json
```

### Test Frontend:
```powershell
Start-Process "https://YOUR_FRONTEND_URL.vercel.app"
```

---

## 📞 Important Info:

- **Deployment Date:** _______________
- **Deployed By:** _______________
- **Git Commit:** _______________
- **Backend Version:** _______________
- **Frontend Version:** _______________

---

## ✅ Post-Deployment Checklist:

- [ ] Backend health check returns 200 OK
- [ ] Frontend loads successfully
- [ ] Firebase Auth works (login/register)
- [ ] Referral code creation works
- [ ] Order creation works
- [ ] Commission calculation works
- [ ] All pages load without errors
- [ ] Mobile responsive works
- [ ] HTTPS enabled (automatic on Vercel)
- [ ] Environment variables set correctly
- [ ] Firebase Security Rules updated
- [ ] Monitoring/logs configured
- [ ] Error tracking setup (optional)

---

## 🔄 Update Log:

| Date | What Changed | Deployed By |
|------|--------------|-------------|
| ___  | Initial deployment | ___ |
|      |                    |     |
|      |                    |     |
