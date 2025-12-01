# 🔐 Admin Page Access Guide

## Quick Access Steps

### **Step 1: Make Sure Servers Are Running**

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```
Should show: `🚀 Server running on http://localhost:4000`

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```
Should show: `Local: http://localhost:5173/`

---

### **Step 2: Open Admin Login Page**

Open your web browser and go to:

```
http://localhost:5173/admin/login
```

**OR** navigate from the home page:
1. Go to http://localhost:5173
2. Manually type `/admin/login` in the address bar

---

### **Step 3: Login with Default Credentials**

**Email:** `admin@museum.com`  
**Password:** `admin123`

**Note:** These credentials are displayed on the login page itself for easy reference.

---

### **Step 4: Access Admin Dashboard**

After successful login, you'll be automatically redirected to:

```
http://localhost:5173/admin/bookings
```

This is the **Admin Dashboard** where you can:
- View all bookings
- Search bookings (by name, email, or booking ID)
- Filter by date range
- Filter by ticket type
- Export bookings to CSV
- See payment status of each booking

---

## 📋 Admin Credentials Summary

| Field | Value |
|-------|-------|
| **Email** | `admin@museum.com` |
| **Password** | `admin123` |
| **Login URL** | `http://localhost:5173/admin/login` |
| **Dashboard URL** | `http://localhost:5173/admin/bookings` |

---

## 🔍 What You Can Do in Admin Dashboard

### **1. View All Bookings**
- See a table of all bookings
- Columns: Booking ID, Ticket Type, Name, Email, Phone, Quantity, Date, Timeslot, Payment Status, Created At

### **2. Search Bookings**
- Search by **name**
- Search by **email**
- Search by **booking ID**

### **3. Filter Bookings**
- **Date Range**: Filter bookings between two dates
- **Ticket Type**: Filter by specific ticket type

### **4. Pagination**
- Navigate through pages of bookings
- Default: 50 bookings per page

### **5. Export to CSV**
- Click "Export CSV" button
- Downloads all visible bookings as CSV file
- Includes all booking details

---

## 🚨 Troubleshooting

### **Problem: Can't Access Admin Login Page**

**Solution:**
1. Make sure frontend server is running (`npm run dev` in frontend folder)
2. Check URL: Should be `http://localhost:5173/admin/login` (not `/admin` alone)
3. Try refreshing the page

---

### **Problem: Login Fails**

**Possible Causes:**
1. **Backend not running**: Start backend server first
2. **Wrong credentials**: Use exact credentials (case-sensitive email)
3. **Database not seeded**: Run `npm run seed` in backend folder

**Solution:**
```bash
# Make sure backend is running
cd backend
npm run dev

# If admin user doesn't exist, seed database
npm run seed
```

---

### **Problem: "Invalid or expired token" Error**

**Solution:**
1. Clear browser localStorage
2. Logout and login again
3. Or manually clear: Open browser console → `localStorage.clear()`

---

### **Problem: Redirected Back to Login**

**Possible Causes:**
1. Token expired (default: 7 days)
2. Token not stored properly
3. Backend authentication failing

**Solution:**
- Simply login again with credentials
- Check browser console for errors
- Verify backend is running

---

## 🔄 Logout

To logout from admin dashboard:
1. Click the **"Logout"** button (top right of admin page)
2. You'll be redirected back to login page
3. Token is removed from localStorage

---

## 🔑 Changing Admin Credentials

### **Method 1: Update Seed Script**

Edit `backend/src/seed.ts`:
```typescript
const adminPassword = 'your-new-password';
// ...
email: 'your-new-email@museum.com',
```

Then run:
```bash
cd backend
npm run seed
```

### **Method 2: Use Prisma Studio**

```bash
cd backend
npm run prisma:studio
```

1. Open http://localhost:5555
2. Navigate to `Admin` table
3. Edit admin record
4. Update email and password hash (use bcrypt to hash new password)

---

## 📝 Admin Features Overview

| Feature | Description |
|---------|-------------|
| **View Bookings** | See all bookings in a table |
| **Search** | Search by name, email, or booking ID |
| **Date Filter** | Filter bookings by date range |
| **Ticket Type Filter** | Filter by specific ticket type |
| **Pagination** | Navigate through multiple pages |
| **CSV Export** | Download bookings as CSV file |
| **Payment Status** | See PENDING, SUCCESS, or FAILED status |
| **Booking Details** | View complete booking information |

---

## 🎯 Quick Reference

**Direct Links:**
- Login: http://localhost:5173/admin/login
- Dashboard: http://localhost:5173/admin/bookings (requires login)

**Default Credentials:**
- Email: `admin@museum.com`
- Password: `admin123`

**Requirements:**
- ✅ Backend server running (port 4000)
- ✅ Frontend server running (port 5173)
- ✅ Database seeded with admin user

---

## 💡 Tips

1. **Bookmark the login page** for quick access
2. **Keep both servers running** while using admin panel
3. **Use search/filter** to find specific bookings quickly
4. **Export CSV** regularly for backup/analysis
5. **Check payment status** to see which bookings are paid

---

That's it! You now know how to access and use the admin dashboard. 🎉




