# 🚀 Quick Start Guide

## ✅ Setup Complete!

All dependencies are installed and database is ready.

## 📋 How to Run

### **Terminal 1 - Start Backend**

```powershell
cd backend
npm run dev
```

**Expected Output:**
```
🚀 Server running on http://localhost:4000
```

### **Terminal 2 - Start Frontend** (Open a NEW PowerShell window)

```powershell
cd frontend
npm run dev
```

**Expected Output:**
```
  VITE v5.0.8  ready in XXX ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

## 🌐 Access Points

- **Frontend Application**: http://localhost:5173
- **Backend API**: http://localhost:4000
- **Admin Dashboard**: http://localhost:5173/admin/login

## 🔐 Admin Credentials

- **Email**: `admin@museum.com`
- **Password**: `admin123`

## ✅ What's Already Done

- ✅ Backend dependencies installed
- ✅ Frontend dependencies installed
- ✅ Prisma client generated
- ✅ Database created (SQLite)
- ✅ Database migrations applied
- ✅ Admin user created
- ✅ Ticket types seeded (Adult ₹200, Child ₹100, Student ₹120, Senior ₹100, Family ₹500)

## 🧪 Test the Application

1. **Visit**: http://localhost:5173
2. **Browse tickets**: Click "Tickets" in navigation
3. **Create booking**: Fill out the booking form
4. **Simulate payment**: Use the fake payment page
5. **View in admin**: Login at /admin/login and see your booking

## 🐛 Troubleshooting

### Backend won't start?
- Check if port 4000 is already in use
- Verify `.env` file exists in `backend/` directory
- Run: `cd backend && npm run dev`

### Frontend won't start?
- Check if port 5173 is already in use
- Verify backend is running first
- Run: `cd frontend && npm run dev`

### Database errors?
```powershell
cd backend
Remove-Item prisma\dev.db -ErrorAction SilentlyContinue
npx prisma migrate dev --name init
npm run seed
```

## 📝 Important Notes

- **Always start backend BEFORE frontend**
- Backend must be running for frontend to work
- Database file: `backend/prisma/dev.db`
- All payment processing is **simulated** (no real charges)

---

**Ready to go!** 🎉





