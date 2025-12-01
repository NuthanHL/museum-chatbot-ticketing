# Quick Setup Guide

## Step-by-Step Setup Instructions

### 1. Backend Setup (Terminal 1)

```powershell
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file (copy the content below)
# Or create it manually with these contents:
# DATABASE_URL="file:./dev.db"
# JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"
# PORT=4000

# Initialize database
npx prisma generate
npx prisma migrate dev --name init

# Seed the database (creates admin user and ticket types)
npm run seed

# Start the backend server
npm run dev
```

The backend will run on **http://localhost:4000**

### 2. Frontend Setup (Terminal 2 - Open a NEW terminal)

```powershell
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start the frontend development server
npm run dev
```

The frontend will run on **http://localhost:5173**

## Important Notes

- **You need TWO terminals** - one for backend, one for frontend
- Backend must be running before frontend can make API calls
- Default admin credentials:
  - Email: `admin@museum.com`
  - Password: `admin123`

## Troubleshooting

### If you get "port already in use" error:
- Backend: Change `PORT=4000` to another port in `backend/.env`
- Frontend: Change port in `frontend/vite.config.ts`

### If database errors occur:
```powershell
cd backend
# Delete the database and recreate
Remove-Item -Path "prisma\dev.db" -ErrorAction SilentlyContinue
npx prisma migrate dev --name init
npm run seed
```





