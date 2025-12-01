# 🏗️ System Architecture & Component Guide

## 📍 1. Database Location

### Where is the database stored?

The SQLite database file is located at:
```
backend/prisma/dev.db
```

**To view the database:**
1. **Using Prisma Studio** (Recommended):
   ```bash
   cd backend
   npm run prisma:studio
   ```
   This opens a web interface at http://localhost:5555 where you can view and edit data.

2. **Using a SQLite Browser**:
   - Download DB Browser for SQLite: https://sqlitebrowser.org/
   - Open `backend/prisma/dev.db` file

3. **Using Command Line**:
   ```bash
   cd backend/prisma
   sqlite3 dev.db
   .tables          # Show all tables
   SELECT * FROM Admin;  # View admin table
   ```

---

## 🗄️ 2. Database Schema Explained

### Database Structure

The database uses **SQLite** (a file-based database) managed by **Prisma ORM**.

### Tables (Models):

#### **1. Admin Table**
```prisma
model Admin {
  id          String   @id @default(uuid())      // Unique ID (auto-generated)
  email       String   @unique                   // Admin login email (unique)
  passwordHash String                             // Encrypted password
  name        String                             // Admin's full name
  createdAt   DateTime @default(now())            // Account creation timestamp
}
```
**Purpose**: Stores admin user credentials for accessing the admin dashboard.

**Seeded Data**:
- Email: `admin@museum.com`
- Password: `admin123` (stored as encrypted hash)

---

#### **2. TicketType Table**
```prisma
model TicketType {
  id         String   @id @default(uuid())       // Unique ID
  slug       String   @unique                    // URL-friendly identifier (e.g., "adult")
  title      String                               // Display name (e.g., "Adult Ticket")
  description String                             // Ticket description
  price      Int                                  // Price in PAISE (₹200 = 20000 paise)
  maxPerSlot Int                                  // Maximum tickets per time slot
  active     Boolean  @default(true)              // Whether ticket type is available
  createdAt  DateTime @default(now())
  updatedAt  DateTime @updatedAt
  bookings   Booking[]                            // Related bookings
}
```
**Purpose**: Defines different ticket types (Adult, Child, Student, etc.) with pricing.

**Seeded Data**:
- Adult: ₹200 (20000 paise)
- Child: ₹100 (10000 paise)
- Student: ₹120 (12000 paise)
- Senior: ₹100 (10000 paise)
- Family: ₹500 (50000 paise)

---

#### **3. Booking Table**
```prisma
model Booking {
  id            String   @id @default(uuid())     // Unique booking ID
  ticketTypeId  String                            // Reference to TicketType
  ticketType    TicketType @relation(...)         // Relationship to ticket type
  quantity      Int                               // Number of tickets
  date          DateTime                          // Visit date
  timeslot      String                            // Time slot (e.g., "10:00 AM")
  name          String                            // Visitor's name
  email         String                            // Visitor's email
  phone         String                            // Visitor's phone
  addons        String?                           // Optional JSON string for extras
  paymentStatus String   @default("PENDING")      // PENDING, SUCCESS, or FAILED
  paymentRef    String?                           // Payment reference number
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt
}
```
**Purpose**: Stores all booking information including visitor details and payment status.

**Payment Status Flow**:
1. `PENDING` - Booking created, payment not completed
2. `SUCCESS` - Payment completed successfully
3. `FAILED` - Payment failed

---

## 🔧 3. Backend Architecture

### Technology Stack:
- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Database ORM**: Prisma
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcryptjs

### Backend Structure:
```
backend/
├── prisma/
│   ├── schema.prisma          # Database schema definition
│   ├── dev.db                 # SQLite database file (created after migration)
│   └── migrations/            # Database migration history
├── src/
│   ├── index.ts               # Main server entry point
│   ├── lib/
│   │   └── prisma.ts         # Prisma client instance
│   ├── middleware/
│   │   └── auth.ts           # JWT authentication middleware
│   ├── routes/
│   │   ├── tickets.ts        # Ticket catalog API
│   │   ├── bookings.ts       # Booking creation/retrieval
│   │   ├── payments.ts       # Payment simulation
│   │   ├── auth.ts           # Admin login
│   │   └── admin.ts          # Admin dashboard APIs
│   └── seed.ts               # Database seeding script
└── .env                       # Environment variables
```

---

### Component Breakdown:

#### **A. Main Server (`src/index.ts`)**

**What it does:**
- Starts the Express server on port 4000
- Sets up middleware (CORS, JSON parsing)
- Registers all API routes
- Handles errors

**Key Code:**
```typescript
const app = express();
app.use(cors());              // Allow frontend to make requests
app.use(express.json());     // Parse JSON request bodies

// Register routes
app.use('/api/tickets', ticketRoutes);
app.use('/api/bookings', bookingRoutes);
// ... etc
```

---

#### **B. API Routes**

##### **1. Tickets Route (`routes/tickets.ts`)**

**Endpoint**: `GET /api/tickets`

**What it does:**
- Fetches all active ticket types from database
- Converts price from paise to rupees (20000 → 200)
- Returns JSON array of tickets

**Flow:**
```
Frontend Request → GET /api/tickets
                ↓
         Query Database (Prisma)
                ↓
         Filter active tickets
                ↓
         Convert prices (paise → rupees)
                ↓
         Return JSON response
```

---

##### **2. Bookings Route (`routes/bookings.ts`)**

**Endpoints:**
- `POST /api/bookings` - Create new booking
- `GET /api/bookings/:id` - Get booking details

**POST /api/bookings Flow:**
```
1. Validate request data (ticketTypeId, quantity, date, etc.)
2. Get ticket type from database
3. Check capacity using TRANSACTION:
   - Count existing bookings for same ticket type + date + timeslot
   - Calculate available slots (maxPerSlot - totalBooked)
   - If requested quantity > available: REJECT
4. Create booking with status = "PENDING"
5. Return booking details
```

**Key Feature - Capacity Management:**
Uses Prisma transactions to prevent overbooking:
```typescript
await prisma.$transaction(async (tx) => {
  // Count existing bookings
  const existingBookings = await tx.booking.findMany({...});
  const totalBooked = existingBookings.reduce(...);
  const available = ticketType.maxPerSlot - totalBooked;
  
  if (quantity > available) {
    throw new Error("Not enough tickets available");
  }
  
  // Create booking
  return await tx.booking.create({...});
});
```

---

##### **3. Payments Route (`routes/payments.ts`)**

**Endpoint**: `POST /api/payments/simulate`

**What it does:**
- Simulates payment processing (NO REAL PAYMENT)
- Updates booking payment status
- Generates fake payment reference

**Flow:**
```
Request: { bookingId, status: "SUCCESS" | "FAILED" }
        ↓
Find booking in database
        ↓
Check if already processed
        ↓
Generate fake payment reference (e.g., "PAY1234567890ABC")
        ↓
Update booking:
  - paymentStatus = "SUCCESS" or "FAILED"
  - paymentRef = generated reference
        ↓
Return updated booking
```

---

##### **4. Auth Route (`routes/auth.ts`)**

**Endpoint**: `POST /api/auth/login`

**What it does:**
- Validates admin email and password
- Compares password hash using bcrypt
- Generates JWT token
- Returns token for frontend to store

**Flow:**
```
Request: { email, password }
        ↓
Find admin by email
        ↓
Compare password hash (bcrypt.compare)
        ↓
If valid:
  - Generate JWT token
  - Return { token, admin: { id, email, name } }
If invalid:
  - Return 401 error
```

**JWT Token:**
- Contains: `{ userId, email }`
- Expires in: 7 days
- Secret: Stored in `.env` file

---

##### **5. Admin Route (`routes/admin.ts`)**

**Endpoint**: `GET /api/admin/bookings`

**Protected by**: JWT authentication middleware

**What it does:**
- Fetches all bookings with filters
- Supports pagination, search, date range, ticket type filter
- Returns bookings with related ticket type data

**Query Parameters:**
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 50)
- `search` - Search by name, email, or booking ID
- `startDate` - Filter bookings from this date
- `endDate` - Filter bookings to this date
- `ticketType` - Filter by ticket type ID

---

#### **C. Authentication Middleware (`middleware/auth.ts`)**

**What it does:**
- Intercepts requests to protected routes
- Extracts JWT token from `Authorization: Bearer <token>` header
- Verifies token signature
- Extracts user info and attaches to request

**Flow:**
```
Request with Authorization header
        ↓
Extract token from "Bearer <token>"
        ↓
Verify token using JWT_SECRET
        ↓
If valid: Add userId to request, continue
If invalid: Return 401 Unauthorized
```

---

#### **D. Database Seeding (`src/seed.ts`)**

**What it does:**
- Creates initial data when database is empty
- Creates admin user with hashed password
- Creates 5 ticket types

**Run with**: `npm run seed`

---

## 🎨 4. Frontend Architecture

### Technology Stack:
- **Framework**: React 18
- **Build Tool**: Vite
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Routing**: React Router
- **HTTP Client**: Axios
- **Animations**: Framer Motion
- **Icons**: Lucide React

### Frontend Structure:
```
frontend/
├── src/
│   ├── main.tsx              # React app entry point
│   ├── App.tsx               # Main app component with routes
│   ├── index.css             # Global styles
│   ├── components/
│   │   ├── Layout.tsx        # Navigation + Footer wrapper
│   │   └── Chatbot.tsx       # Interactive chatbot widget
│   ├── pages/
│   │   ├── Home.tsx          # Landing page
│   │   ├── About.tsx          # Museum information
│   │   ├── Exhibits.tsx      # Exhibit gallery
│   │   ├── Tickets.tsx       # Ticket catalog
│   │   ├── Booking.tsx       # Booking form
│   │   ├── Payment.tsx        # Payment simulation page
│   │   ├── Confirmation.tsx  # Booking confirmation
│   │   ├── AdminLogin.tsx    # Admin authentication
│   │   └── AdminBookings.tsx # Admin dashboard
│   └── lib/
│       └── api.ts            # API client (Axios wrapper)
└── index.html                # HTML template
```

---

### Component Breakdown:

#### **A. Layout Component (`components/Layout.tsx`)**

**What it does:**
- Provides consistent navigation bar and footer
- Handles sticky navbar on scroll
- Mobile-responsive hamburger menu
- Active route highlighting

**Features:**
- Sticky navigation (sticks to top when scrolling)
- Hover effects on links
- Mobile menu toggle
- Footer with contact info and social links

---

#### **B. Home Page (`pages/Home.tsx`)**

**What it does:**
- Hero section with parallax background
- Museum history section
- Collection highlights
- Call-to-action buttons

**Features:**
- Framer Motion animations
- Parallax scroll effect
- Image cards with hover effects
- Smooth scroll-triggered reveals

---

#### **C. Tickets Page (`pages/Tickets.tsx`)**

**What it does:**
- Fetches ticket types from API
- Displays ticket cards with icons
- Links to booking page with selected ticket

**Flow:**
```
Component mounts
        ↓
Call getTickets() API
        ↓
Display loading state
        ↓
Render ticket cards
        ↓
User clicks "Book Now"
        ↓
Navigate to /booking with ticketTypeId
```

---

#### **D. Booking Page (`pages/Booking.tsx`)**

**What it does:**
- Collects visitor information
- Validates form data
- Creates booking via API
- Redirects to payment page

**Form Fields:**
- Ticket Type (dropdown)
- Quantity (number)
- Date (date picker)
- Time Slot (dropdown)
- Name, Email, Phone
- Special Requests (optional)

**Flow:**
```
User fills form
        ↓
Submit form
        ↓
Validate data
        ↓
Call createBooking() API
        ↓
If success: Navigate to /payment/:bookingId
If error: Show error message
```

---

#### **E. Payment Page (`pages/Payment.tsx`)**

**What it does:**
- Displays booking summary
- Shows fake payment form (Card/UPI)
- Simulates payment processing
- Redirects to confirmation

**Features:**
- Razorpay-style UI (fake)
- Card and UPI payment options
- "Pay Now" button calls simulatePayment API
- "Simulate Failed Payment" for testing

**Flow:**
```
Load booking details
        ↓
Display payment form
        ↓
User clicks "Pay Now"
        ↓
Call simulatePayment(bookingId, "SUCCESS")
        ↓
Backend updates booking status
        ↓
Navigate to /confirmation/:bookingId
```

---

#### **F. Chatbot Component (`components/Chatbot.tsx`)**

**What it does:**
- Provides conversational booking interface
- Uses rule-based slot filling
- Stores booking state in memory
- Creates booking after confirmation

**Conversation Flow:**
```
1. Greeting → User says "book ticket"
2. Ticket Type → User selects ticket
3. Quantity → User enters number
4. Date → User enters date (YYYY-MM-DD)
5. Time Slot → User selects time
6. Name → User enters name
7. Email → User enters email
8. Phone → User enters phone
9. Confirm → User confirms
10. Create Booking → API call
11. Redirect to Payment
```

**State Management:**
- Uses React `useState` for booking state
- Stores in component memory (resets on page refresh)
- No database until final confirmation

---

#### **G. Admin Pages**

##### **AdminLogin (`pages/AdminLogin.tsx`)**
- Login form (email + password)
- Calls `/api/auth/login`
- Stores JWT token in localStorage
- Redirects to admin dashboard

##### **AdminBookings (`pages/AdminBookings.tsx`)**
- Protected route (requires JWT)
- Fetches bookings with filters
- Displays in table format
- Search, filter, pagination
- Export to CSV functionality

---

#### **H. API Client (`lib/api.ts`)**

**What it does:**
- Centralized Axios instance
- Base URL configuration
- JWT token injection
- API function wrappers

**Features:**
- Automatically adds `Authorization: Bearer <token>` header
- Base URL: `http://localhost:4000/api`
- Error handling

---

## 🔄 5. Complete User Flow

### **Public Booking Flow:**

```
1. User visits Home page
        ↓
2. Clicks "Tickets" or "Book Now"
        ↓
3. Views ticket options
        ↓
4. Selects ticket and clicks "Book Now"
        ↓
5. Fills booking form
        ↓
6. Submits form → Backend creates booking (PENDING)
        ↓
7. Redirected to Payment page
        ↓
8. Clicks "Pay Now" → Backend updates to SUCCESS
        ↓
9. Redirected to Confirmation page
        ↓
10. Views booking details
```

### **Admin Flow:**

```
1. Admin visits /admin/login
        ↓
2. Enters credentials
        ↓
3. Backend validates → Returns JWT token
        ↓
4. Frontend stores token in localStorage
        ↓
5. Redirects to /admin/bookings
        ↓
6. Fetches bookings with JWT in header
        ↓
7. Displays bookings in table
        ↓
8. Can search, filter, export CSV
```

---

## 🔐 6. Security Features

1. **Password Hashing**: bcryptjs (one-way encryption)
2. **JWT Authentication**: Token-based auth for admin
3. **Input Validation**: Zod schema validation
4. **SQL Injection Protection**: Prisma ORM handles escaping
5. **CORS**: Configured to allow frontend origin only

---

## 📦 7. Key Dependencies

### Backend:
- `express` - Web server framework
- `@prisma/client` - Database ORM client
- `bcryptjs` - Password hashing
- `jsonwebtoken` - JWT token generation
- `zod` - Schema validation
- `cors` - Cross-origin resource sharing

### Frontend:
- `react` - UI framework
- `react-router-dom` - Client-side routing
- `axios` - HTTP client
- `framer-motion` - Animations
- `lucide-react` - Icons
- `tailwindcss` - CSS framework

---

## 🚀 8. How Everything Connects

```
┌─────────────────┐
│   Frontend      │
│   (React)       │
│   Port: 5173    │
└────────┬────────┘
         │ HTTP Requests
         │ (Axios)
         ↓
┌─────────────────┐
│   Backend       │
│   (Express)    │
│   Port: 4000   │
└────────┬────────┘
         │
         │ Prisma ORM
         ↓
┌─────────────────┐
│   Database      │
│   (SQLite)      │
│   dev.db        │
└─────────────────┘
```

**Request Flow:**
1. User action in browser
2. React component calls API function
3. Axios sends HTTP request to backend
4. Express route handler processes request
5. Prisma queries/updates database
6. Response sent back to frontend
7. React component updates UI

---

## 📝 Summary

- **Database**: SQLite file at `backend/prisma/dev.db`
- **Backend**: Express + TypeScript + Prisma
- **Frontend**: React + TypeScript + Tailwind
- **Authentication**: JWT for admin
- **Payment**: Simulated (no real gateway)
- **Capacity Management**: Database transactions prevent overbooking

All components work together to provide a complete museum ticketing system!





