# 🚀 How to Run from Command Prompt

## Step-by-Step Instructions

### **Step 1: Open Command Prompt or PowerShell**

Press `Windows Key + R`, type `cmd` or `powershell`, and press Enter.

---

### **Step 2: Navigate to Project Directory**

```cmd
cd "N:\CapStone Project\museum-chatbot-ticketing"
```

---

### **Step 3: Start Backend Server (Terminal 1)**

```cmd
cd backend
npm run dev
```

**Wait for this message:**
```
🚀 Server running on http://localhost:4000
```

**⚠️ Keep this terminal window open!**

---

### **Step 4: Start Frontend Server (Terminal 2)**

**Open a NEW Command Prompt/PowerShell window** (don't close the first one!)

```cmd
cd "N:\CapStone Project\museum-chatbot-ticketing"
cd frontend
npm run dev
```

**Wait for this message:**
```
  ➜  Local:   http://localhost:5173/
```

---

### **Step 5: Open Browser**

Open your web browser and go to:
```
http://localhost:5173
```

---

## 📋 Quick Command Reference

### Backend (Terminal 1)
```cmd
cd "N:\CapStone Project\museum-chatbot-ticketing\backend"
npm run dev
```

### Frontend (Terminal 2)
```cmd
cd "N:\CapStone Project\museum-chatbot-ticketing\frontend"
npm run dev
```

---

## 🛑 To Stop Servers

Press `Ctrl + C` in each terminal window to stop the servers.

---

## ✅ Verification Checklist

- [ ] Backend terminal shows: `🚀 Server running on http://localhost:4000`
- [ ] Frontend terminal shows: `Local: http://localhost:5173/`
- [ ] Browser opens http://localhost:5173 successfully
- [ ] You can see the museum homepage

---

## 🐛 Troubleshooting

### "npm is not recognized"
- Install Node.js from https://nodejs.org/
- Restart your command prompt after installation

### "Port already in use"
- Close any other applications using ports 4000 or 5173
- Or change ports in `.env` (backend) and `vite.config.ts` (frontend)

### Backend won't start
- Make sure you're in the `backend` folder
- Check if `.env` file exists in `backend` folder
- Run: `npm install` first if needed

### Frontend won't start
- Make sure backend is running first
- Make sure you're in the `frontend` folder
- Run: `npm install` first if needed

---

## 📍 Important Notes

1. **Always start BACKEND first**, then frontend
2. **Keep BOTH terminal windows open** while using the app
3. **Backend must be running** for frontend to work properly
4. If you close either terminal, that server stops

---

## 🎯 Admin Access

- URL: http://localhost:5173/admin/login
- Email: `admin@museum.com`
- Password: `admin123`





