# Museum Chatbot Ticketing System

A full-stack web application for booking museum tickets with an interactive chatbot assistant. Built as a college project using TypeScript, React, Express, and SQLite.

## 🎯 Features

- **Public Booking Flow**: Browse tickets, create bookings, and complete simulated payments
- **Interactive Chatbot**: Rule-based chatbot widget for guided ticket booking
- **Admin Dashboard**: View, search, filter, and export booking data
- **Simulated Payment**: Fake Razorpay-style payment interface (no real payment processing)
- **Responsive Design**: Mobile-first design with maroon/gold/teal color scheme
- **Capacity Management**: Prevents overbooking using database transactions

## 🛠️ Tech Stack

- **Frontend**: React + Vite + TypeScript + Tailwind CSS
- **Backend**: Node.js + Express + TypeScript
- **Database**: SQLite via Prisma ORM
- **Authentication**: JWT for admin access
- **Payment**: Simulated internal payment page (no external gateway)

## 📋 Prerequisites

- Node.js (v18 or higher)
- npm or yarn

## 🚀 Local Setup

### 1. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory:

```env
DATABASE_URL="file:./dev.db"
JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"
PORT=4000
```

Initialize the database and seed data:

```bash
npx prisma migrate dev --name init
npm run seed
```

Start the backend server:

```bash
npm run dev
```

The backend will run on `http://localhost:4000`

### 2. Frontend Setup

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

The frontend will run on `http://localhost:5173`

## 🔐 Default Admin Credentials

- **Email**: `admin@museum.com`
- **Password**: `admin123`

⚠️ **Important**: Change these credentials in production by modifying the seed script or directly in the database.

## 📝 API Endpoints

### Public Endpoints

- `GET /api/tickets` - Get all active ticket types
- `POST /api/bookings` - Create a new booking
- `GET /api/bookings/:id` - Get booking details
- `POST /api/payments/simulate` - Simulate payment (SUCCESS or FAILED)

### Admin Endpoints (Requires JWT)

- `POST /api/auth/login` - Admin login
- `GET /api/admin/bookings` - Get bookings with filters (search, date range, ticket type, pagination)

## 🎫 Ticket Types (Seeded)

- **Adult Ticket**: ₹200
- **Child Ticket**: ₹100
- **Student Ticket**: ₹120
- **Senior Citizen Ticket**: ₹100
- **Family Pack**: ₹500 (2 adults + 2 children)

## 🧪 Smoke Test Checklist

1. **Create Booking via Website**:
   - Navigate to `/tickets`
   - Click "Book Now" on any ticket
   - Fill in booking form and submit
   - Verify booking is created with PENDING status

2. **Simulate Payment**:
   - On payment page, click "Pay Now"
   - Verify redirect to confirmation page
   - Check booking status is SUCCESS

3. **View in Admin**:
   - Navigate to `/admin/login`
   - Login with default credentials
   - View bookings table at `/admin/bookings`
   - Verify your booking appears in the list

4. **Test Chatbot**:
   - Click chatbot widget (bottom-right)
   - Follow conversation to create booking
   - Complete booking flow through chatbot

5. **Test Search/Filter**:
   - In admin dashboard, search by name/email/booking ID
   - Filter by date range
   - Export CSV of visible bookings

## 🎨 Customization

### Replace Placeholder Images

Add your images to the `/assets` directory:
- `exhibit1.jpg` through `exhibit6.jpg` for exhibits page
- Update image paths in `frontend/src/pages/Exhibits.tsx` if needed

### Adjust Theme Colors

Edit `frontend/tailwind.config.js` to modify:
- **Maroon** (primary): Default `#800020`
- **Gold** (accent): Default `#FFD700`
- **Teal** (secondary): Default `#008080`

### Change Admin Credentials

1. Modify `backend/src/seed.ts` to change default admin
2. Or update directly in database using Prisma Studio:
   ```bash
   cd backend
   npm run prisma:studio
   ```

## 📁 Project Structure

```
museum-chatbot-ticketing/
├── backend/
│   ├── prisma/
│   │   └── schema.prisma          # Database schema
│   ├── src/
│   │   ├── routes/                # API routes
│   │   ├── middleware/            # Auth middleware
│   │   ├── lib/                   # Utilities
│   │   ├── seed.ts               # Database seed script
│   │   └── index.ts              # Express server
│   ├── .env.example              # Environment variables template
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/           # React components
│   │   ├── pages/                # Page components
│   │   ├── lib/                  # API client
│   │   └── App.tsx               # Main app component
│   └── package.json
├── assets/                        # Placeholder images
└── README.md
```

## 🔧 Development Scripts

### Backend

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run seed` - Seed database
- `npm run prisma:studio` - Open Prisma Studio

### Frontend

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## ⚠️ Important Notes

- **No Real Payment Processing**: This is a simulated payment system for educational purposes only
- **No External Services**: All functionality runs locally without external dependencies
- **SQLite Database**: Database file (`dev.db`) is created in the `backend` directory
- **JWT Secret**: Change the JWT secret in production environments

## 🐛 Troubleshooting

### Database Issues

If you encounter database errors:
```bash
cd backend
rm -f prisma/dev.db
npx prisma migrate dev --name init
npm run seed
```

### Port Already in Use

If ports 4000 or 5173 are in use:
- Backend: Change `PORT` in `backend/.env`
- Frontend: Change port in `frontend/vite.config.ts`

### CORS Errors

Ensure backend is running before starting frontend, and verify API URL in `frontend/src/lib/api.ts`

## 🎨 UI Enhancements

### Recent UI/UX Improvements

The frontend has been enhanced with modern design patterns and South Indian cultural themes:

#### **Navigation & Layout**
- ✅ Sticky navbar with smooth scroll behavior
- ✅ Enhanced hover effects and active state indicators
- ✅ Mobile-responsive hamburger menu
- ✅ Comprehensive footer with contact info, social links, and quick navigation

#### **Hero Section**
- ✅ Parallax background with South Indian temple imagery
- ✅ Smooth fade-in animations using Framer Motion
- ✅ Multiple CTA buttons ("Start Booking" and "Discover Our Museum")
- ✅ Scroll-down indicator with subtle bounce animation
- ✅ Gradient overlays for better text readability

#### **Home Page**
- ✅ "Our History" section with museum founding story
- ✅ Three image cards (Temple Art, Folk Traditions, Royal Collections) with hover zoom effects
- ✅ Stats section showing museum metrics (3,000+ artifacts, 50K+ visitors/year)
- ✅ Smooth scroll-triggered animations

#### **About Page**
- ✅ Enhanced typography and spacing
- ✅ Museum statistics cards with icons
- ✅ Image cards with fade-in animations on scroll
- ✅ Improved contact information layout with icons

#### **Exhibits Page**
- ✅ Redesigned exhibit cards with hover zoom effects
- ✅ "View Details" overlay on card hover
- ✅ Better image handling with gradient overlays
- ✅ Staggered animation entrance

#### **Tickets Page**
- ✅ Icon-based ticket cards (👨 Adult, 👧 Child, 🧑‍🎓 Student, etc.)
- ✅ Hover scale and lift effects
- ✅ Enhanced price display with better typography
- ✅ Gradient icon backgrounds

#### **Chatbot Widget**
- ✅ Glowing border with museum-themed styling
- ✅ Bounce animation on the floating button
- ✅ Enhanced chat window with gradient header
- ✅ Improved message bubbles with shadows
- ✅ Mobile-responsive sizing
- ✅ Smooth open/close animations

#### **General Improvements**
- ✅ Smooth scroll behavior throughout the site
- ✅ Fade-in and slide-up animations on scroll
- ✅ Better color contrast for accessibility
- ✅ Responsive design optimized for mobile, tablet, and desktop
- ✅ South Indian cultural imagery from Unsplash
- ✅ Consistent spacing and typography hierarchy

#### **Technologies Added**
- `framer-motion` - For smooth animations and transitions
- `lucide-react` - For modern, consistent icons

### Design Philosophy

The UI maintains the original color palette (Maroon, Gold, Teal) while adding:
- Modern animations and micro-interactions
- South Indian cultural imagery and themes
- Improved accessibility and readability
- Mobile-first responsive design
- Smooth user experience with scroll-triggered reveals

---

## 📄 License

This project is created for educational purposes as a college project.

## 👨‍💻 Author

College Project - Museum Chatbot Ticketing System

---

**Note**: This is a local-first application. No Docker, no paid services, no external hardware required. Everything runs on your local machine with simple npm commands.

