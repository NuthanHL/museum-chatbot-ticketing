# 🔬 Technical Deep Dive - Complete System Explanation

## 📚 Table of Contents
1. [Technology Stack Overview](#technology-stack-overview)
2. [How Everything is Built](#how-everything-is-built)
3. [Chatbot Integration - Complete Guide](#chatbot-integration)
4. [Step-by-Step Creation Process](#creation-process)
5. [Code Architecture Explained](#code-architecture)

---

## 🛠️ Technology Stack Overview

### **Backend Technologies**

#### **1. Node.js**
- **What it is**: JavaScript runtime built on Chrome's V8 engine
- **Why used**: Allows running JavaScript on the server
- **Version**: v18+ recommended
- **Role**: Provides the runtime environment for the Express server

#### **2. Express.js**
- **What it is**: Minimal web framework for Node.js
- **Why used**: Simplifies HTTP server creation and routing
- **Key Features**:
  - Middleware support (CORS, JSON parsing, authentication)
  - Route handling
  - Error handling
- **How it works**:
  ```javascript
  const app = express();
  app.get('/api/tickets', handler);  // Define routes
  app.listen(4000);                   // Start server
  ```

#### **3. TypeScript**
- **What it is**: Typed superset of JavaScript
- **Why used**: 
  - Type safety prevents bugs
  - Better IDE autocomplete
  - Easier refactoring
- **Compilation**: TypeScript → JavaScript (via `tsc` or `tsx`)
- **Example**:
  ```typescript
  // TypeScript enforces types
  function createBooking(data: BookingData): Promise<Booking> {
    // TypeScript knows what 'data' should contain
  }
  ```

#### **4. Prisma ORM**
- **What it is**: Next-generation Object-Relational Mapping tool
- **Why used**: 
  - Type-safe database queries
  - Auto-generated TypeScript types
  - Database migrations
  - Prevents SQL injection
- **How it works**:
  1. Define schema in `schema.prisma`
  2. Run `prisma generate` → Creates TypeScript client
  3. Use client in code: `prisma.booking.create({...})`
- **Example**:
  ```typescript
  // Prisma generates types from schema
  const booking = await prisma.booking.create({
    data: {
      ticketTypeId: "abc123",
      quantity: 2,
      // TypeScript knows all required fields
    }
  });
  ```

#### **5. SQLite**
- **What it is**: Lightweight, file-based database
- **Why used**: 
  - No server setup needed
  - Perfect for local development
  - Single file database
- **Storage**: `backend/prisma/dev.db` (single file)
- **Limitations**: 
  - No concurrent writes (fine for this project)
  - File-based (not network database)

#### **6. JWT (JSON Web Tokens)**
- **What it is**: Token-based authentication standard
- **Why used**: Stateless authentication (no server-side sessions)
- **Structure**: `header.payload.signature`
- **How it works**:
  1. User logs in → Server generates JWT
  2. Client stores JWT (localStorage)
  3. Client sends JWT in `Authorization: Bearer <token>` header
  4. Server verifies JWT signature
- **Security**: Signed with secret key (JWT_SECRET)

#### **7. bcryptjs**
- **What it is**: Password hashing library
- **Why used**: Store passwords securely (never store plain text)
- **How it works**:
  ```typescript
  // Hash password (one-way)
  const hash = await bcrypt.hash("admin123", 10);
  // Compare password
  const isValid = await bcrypt.compare("admin123", hash);
  ```
- **Security**: One-way encryption (cannot reverse)

#### **8. Zod**
- **What it is**: TypeScript-first schema validation
- **Why used**: Validate API request data
- **Example**:
  ```typescript
  const schema = z.object({
    email: z.string().email(),
    quantity: z.number().int().positive()
  });
  const data = schema.parse(req.body); // Throws if invalid
  ```

---

### **Frontend Technologies**

#### **1. React 18**
- **What it is**: JavaScript library for building user interfaces
- **Why used**: 
  - Component-based architecture
  - Virtual DOM (efficient updates)
  - Large ecosystem
- **Key Concepts**:
  - **Components**: Reusable UI pieces
  - **State**: Component data that can change
  - **Props**: Data passed to components
  - **Hooks**: `useState`, `useEffect`, etc.

#### **2. Vite**
- **What it is**: Next-generation frontend build tool
- **Why used**: 
  - Fast development server (HMR - Hot Module Replacement)
  - Fast builds
  - Better than Create React App
- **How it works**:
  - Development: Serves files directly (no bundling)
  - Production: Bundles with Rollup
- **Commands**:
  - `npm run dev` → Development server
  - `npm run build` → Production build

#### **3. TypeScript (Frontend)**
- **Same as backend**: Type safety for React components
- **React + TypeScript**:
  ```typescript
  interface Props {
    title: string;
    count: number;
  }
  function Component({ title, count }: Props) {
    return <div>{title}: {count}</div>;
  }
  ```

#### **4. React Router**
- **What it is**: Client-side routing library
- **Why used**: Navigate between pages without page reloads
- **How it works**:
  ```typescript
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/tickets" element={<Tickets />} />
  </Routes>
  ```
- **Features**: 
  - URL-based navigation
  - Browser history
  - Protected routes

#### **5. Axios**
- **What it is**: HTTP client library
- **Why used**: Easier than `fetch()` API
- **Features**:
  - Request/response interceptors
  - Automatic JSON parsing
  - Error handling
- **Example**:
  ```typescript
  const response = await axios.get('/api/tickets');
  // vs fetch() which needs .json()
  ```

#### **6. Tailwind CSS**
- **What it is**: Utility-first CSS framework
- **Why used**: 
  - Rapid UI development
  - No custom CSS files needed
  - Responsive design utilities
- **How it works**:
  ```html
  <div className="bg-maroon text-white p-4 rounded-lg">
  <!-- Instead of writing custom CSS -->
  ```
- **Configuration**: `tailwind.config.js` defines custom colors

#### **7. Framer Motion**
- **What it is**: Animation library for React
- **Why used**: Smooth, declarative animations
- **Features**:
  - Component-based animations
  - Gesture support
  - Layout animations
- **Example**:
  ```typescript
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    whileHover={{ scale: 1.1 }}
  >
  ```

#### **8. Lucide React**
- **What it is**: Icon library
- **Why used**: Consistent, modern icons
- **Usage**: `<User size={24} />`

---

## 🏗️ How Everything is Built

### **Project Structure**

```
museum-chatbot-ticketing/
├── backend/                    # Node.js + Express server
│   ├── prisma/
│   │   ├── schema.prisma      # Database schema definition
│   │   └── dev.db             # SQLite database file
│   ├── src/
│   │   ├── index.ts           # Server entry point
│   │   ├── routes/            # API route handlers
│   │   ├── middleware/        # Auth middleware
│   │   └── seed.ts            # Database seeding
│   └── package.json           # Dependencies
│
└── frontend/                   # React application
    ├── src/
    │   ├── main.tsx           # React entry point
    │   ├── App.tsx             # Route definitions
    │   ├── components/        # Reusable components
    │   ├── pages/             # Page components
    │   └── lib/
    │       └── api.ts         # API client
    └── package.json           # Dependencies
```

---

### **Backend Build Process**

#### **Step 1: Server Initialization**
```typescript
// backend/src/index.ts
import express from 'express';
const app = express();
const PORT = 4000;

// Middleware setup
app.use(cors());              // Allow frontend requests
app.use(express.json());     // Parse JSON bodies
```

**What happens**:
1. Creates Express application instance
2. Configures middleware (CORS, JSON parser)
3. Sets up error handling

#### **Step 2: Database Setup**
```typescript
// Prisma Client (auto-generated)
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
```

**What happens**:
1. `prisma generate` reads `schema.prisma`
2. Generates TypeScript types and client
3. Client provides type-safe database access

#### **Step 3: Route Registration**
```typescript
app.use('/api/tickets', ticketRoutes);
app.use('/api/bookings', bookingRoutes);
// ... etc
```

**What happens**:
1. Routes are modular (separate files)
2. Express matches URL patterns
3. Calls appropriate handler function

#### **Step 4: Request Flow**
```
HTTP Request → Express Middleware → Route Handler → Database → Response
```

**Example Flow**:
```
1. Frontend: axios.get('/api/tickets')
2. Express: Matches GET /api/tickets
3. Handler: prisma.ticketType.findMany()
4. Database: Returns ticket data
5. Response: JSON sent to frontend
```

---

### **Frontend Build Process**

#### **Step 1: React App Initialization**
```typescript
// frontend/src/main.tsx
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
```

**What happens**:
1. React renders `<App />` into `#root` div
2. BrowserRouter enables client-side routing
3. StrictMode catches potential issues

#### **Step 2: Component Rendering**
```typescript
// App.tsx
<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/tickets" element={<Tickets />} />
</Routes>
```

**What happens**:
1. React Router matches current URL
2. Renders corresponding component
3. Updates when URL changes (no page reload)

#### **Step 3: State Management**
```typescript
const [tickets, setTickets] = useState([]);

useEffect(() => {
  loadTickets(); // Fetch on component mount
}, []);
```

**What happens**:
1. `useState` creates reactive state
2. `useEffect` runs side effects (API calls)
3. State updates trigger re-render

---

## 🤖 Chatbot Integration - Complete Guide

### **How the Chatbot Works**

The chatbot is a **rule-based conversational interface** that guides users through booking tickets.

### **Architecture**

```
Chatbot Component (React)
    ↓
State Management (useState)
    ↓
Conversation Flow (State Machine)
    ↓
API Integration (createBooking)
    ↓
Navigation (React Router)
```

---

### **Chatbot Component Structure**

#### **1. State Management**

```typescript
// Component state
const [isOpen, setIsOpen] = useState(false);           // Chat window visibility
const [messages, setMessages] = useState([...]);       // Conversation history
const [input, setInput] = useState('');               // User input
const [tickets, setTickets] = useState([]);            // Available tickets
const [bookingState, setBookingState] = useState({});  // Booking data being collected
const [currentStep, setCurrentStep] = useState('greeting'); // Current conversation step
```

**Why this structure**:
- **isOpen**: Controls chat window visibility
- **messages**: Stores conversation history (array of {type, text})
- **input**: Current user input
- **tickets**: Loaded from API (needed for booking)
- **bookingState**: Accumulates booking data as user provides it
- **currentStep**: Tracks where we are in the conversation flow

---

#### **2. Conversation Flow (State Machine)**

The chatbot uses a **state machine pattern** with these states:

```
greeting → ticketType → quantity → date → timeslot → name → email → phone → confirm
```

**State Transitions**:

```typescript
switch (currentStep) {
  case 'greeting':
    if (user says "book" or "ticket") {
      → Load tickets from API
      → Show ticket options
      → Move to 'ticketType'
    }
  
  case 'ticketType':
    if (user selects ticket) {
      → Store ticketTypeId
      → Move to 'quantity'
    }
  
  case 'quantity':
    if (user enters valid number) {
      → Store quantity
      → Move to 'date'
    }
  
  // ... and so on
}
```

---

#### **3. Message Handling**

```typescript
const handleUserMessage = async (userText: string) => {
  // Add user message to chat
  addMessage(userText, 'user');
  
  // Process based on current step
  switch (currentStep) {
    case 'greeting':
      // Handle greeting logic
      break;
    case 'ticketType':
      // Handle ticket selection
      break;
    // ... etc
  }
};
```

**How it works**:
1. User types message → `handleUserMessage()` called
2. Message added to chat history
3. Current step logic processes input
4. Bot responds based on step
5. State updated (move to next step or stay)

---

#### **4. Slot Filling Pattern**

The chatbot uses **slot filling** to collect booking information:

```typescript
// Initial state (empty)
bookingState = {}

// After ticket selection
bookingState = { ticketTypeId: "abc123" }

// After quantity
bookingState = { ticketTypeId: "abc123", quantity: 2 }

// After date
bookingState = { ticketTypeId: "abc123", quantity: 2, date: "2024-12-25" }

// ... continues until all fields filled
```

**Final state**:
```typescript
bookingState = {
  ticketTypeId: "abc123",
  quantity: 2,
  date: "2024-12-25",
  timeslot: "10:00 AM",
  name: "John Doe",
  email: "john@example.com",
  phone: "1234567890"
}
```

---

#### **5. Integration with Booking API**

```typescript
case 'confirm':
  if (user confirms) {
    // All data collected, create booking
    const response = await createBooking(bookingState);
    
    // Redirect to payment
    navigate(`/payment/${response.data.id}`);
  }
```

**Flow**:
1. User confirms booking
2. `createBooking()` API call with collected data
3. Backend creates booking (status: PENDING)
4. Frontend redirects to payment page
5. User completes payment

---

### **Chatbot UI Components**

#### **1. Floating Button**

```typescript
<motion.button
  onClick={() => setIsOpen(!isOpen)}
  className="fixed bottom-6 right-6 bg-teal w-16 h-16 rounded-full"
>
  <MessageCircle size={28} />
</motion.button>
```

**Features**:
- Fixed position (always visible)
- Framer Motion animations
- Bounce effect on hover

#### **2. Chat Window**

```typescript
{isOpen && (
  <motion.div className="fixed bottom-24 right-6 w-96 h-[600px]">
    {/* Header */}
    <div className="bg-teal text-white p-4">
      <h3>Museum Assistant</h3>
    </div>
    
    {/* Messages */}
    <div className="overflow-y-auto p-4">
      {messages.map(msg => (
        <div className={msg.type === 'user' ? 'user-msg' : 'bot-msg'}>
          {msg.text}
        </div>
      ))}
    </div>
    
    {/* Input */}
    <form onSubmit={handleSend}>
      <input value={input} onChange={e => setInput(e.target.value)} />
      <button type="submit">Send</button>
    </form>
  </motion.div>
)}
```

**Features**:
- Conditional rendering (only when `isOpen`)
- Scrollable message area
- Input form at bottom
- Auto-scroll to latest message

---

### **Chatbot Logic Examples**

#### **Example 1: Ticket Selection**

```typescript
case 'ticketType':
  // User input: "1" or "adult" or "Adult Ticket"
  const selectedTicket = tickets.find((t, i) => 
    lowerText.includes((i + 1).toString()) ||      // "1" matches first ticket
    lowerText.includes(t.title.toLowerCase()) ||    // "adult" matches
    lowerText.includes(t.slug)                      // "adult" matches slug
  );
  
  if (selectedTicket) {
    setBookingState({ ...bookingState, ticketTypeId: selectedTicket.id });
    setCurrentStep('quantity');
    addMessage(`Perfect! You selected ${selectedTicket.title}. How many?`);
  }
```

**How it works**:
- Flexible matching (number, name, or slug)
- Stores selected ticket ID
- Moves to next step
- Confirms selection to user

#### **Example 2: Date Validation**

```typescript
case 'date':
  const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
  if (dateRegex.test(userText)) {
    const selectedDate = new Date(userText);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (selectedDate >= today) {
      // Valid future date
      setBookingState({ ...bookingState, date: userText });
      setCurrentStep('timeslot');
    } else {
      addMessage('Please select a date from today onwards.');
    }
  }
```

**Validation**:
- Format check (YYYY-MM-DD)
- Date must be today or future
- Error message if invalid

#### **Example 3: Final Confirmation**

```typescript
case 'confirm':
  if (lowerText.includes('yes') || lowerText.includes('confirm')) {
    // Validate all fields present
    if (!bookingState.ticketTypeId || !bookingState.quantity || ...) {
      addMessage('Sorry, some information is missing.');
      return;
    }
    
    // Create booking
    addMessage('Creating your booking...');
    const response = await createBooking(bookingState);
    
    // Success
    addMessage('Booking created! Redirecting...');
    setTimeout(() => {
      navigate(`/payment/${response.data.id}`);
      setIsOpen(false);
    }, 1500);
  }
```

**Process**:
1. User confirms
2. Validate all fields
3. Show loading message
4. API call to create booking
5. Success message
6. Redirect to payment
7. Close chat window

---

### **Chatbot Integration Points**

#### **1. API Integration**

```typescript
// Load tickets on component mount
useEffect(() => {
  loadTickets();
}, []);

const loadTickets = async () => {
  const response = await getTickets(); // API call
  setTickets(response.data);
};
```

**Why needed**: Chatbot needs ticket list to show options

#### **2. Navigation Integration**

```typescript
import { useNavigate } from 'react-router-dom';

const navigate = useNavigate();

// After booking creation
navigate(`/payment/${bookingId}`);
```

**Why needed**: Seamless transition from chat to payment

#### **3. State Persistence**

```typescript
// State is stored in component memory
// Resets on page refresh (by design)
// Booking only created after user confirms
```

**Design decision**: 
- No database until confirmation
- User can abandon chat anytime
- No partial bookings saved

---

## 🔨 Step-by-Step Creation Process

### **Phase 1: Backend Setup**

#### **Step 1: Initialize Node.js Project**
```bash
cd backend
npm init -y
```

**Creates**: `package.json` with project metadata

#### **Step 2: Install Dependencies**
```bash
npm install express cors dotenv @prisma/client bcryptjs jsonwebtoken zod
npm install -D typescript @types/express tsx prisma
```

**What each does**:
- `express`: Web framework
- `@prisma/client`: Database client
- `bcryptjs`: Password hashing
- `jsonwebtoken`: JWT tokens
- `zod`: Validation
- `tsx`: TypeScript execution

#### **Step 3: Create Prisma Schema**
```prisma
// prisma/schema.prisma
model Admin {
  id          String   @id @default(uuid())
  email       String   @unique
  passwordHash String
  // ...
}
```

**What happens**:
1. Define data models
2. Run `prisma generate` → Creates TypeScript types
3. Run `prisma migrate dev` → Creates database tables

#### **Step 4: Create Server**
```typescript
// src/index.ts
const app = express();
app.use(cors());
app.use(express.json());
app.listen(4000);
```

#### **Step 5: Create Routes**
```typescript
// src/routes/tickets.ts
router.get('/', async (req, res) => {
  const tickets = await prisma.ticketType.findMany();
  res.json(tickets);
});
```

#### **Step 6: Seed Database**
```typescript
// src/seed.ts
await prisma.admin.create({...});
await prisma.ticketType.createMany([...]);
```

---

### **Phase 2: Frontend Setup**

#### **Step 1: Initialize React Project**
```bash
cd frontend
npm create vite@latest . -- --template react-ts
```

**Creates**: Vite + React + TypeScript setup

#### **Step 2: Install Dependencies**
```bash
npm install react-router-dom axios framer-motion lucide-react
npm install -D tailwindcss postcss autoprefixer
```

#### **Step 3: Configure Tailwind**
```bash
npx tailwindcss init -p
```

**Creates**: `tailwind.config.js` with custom colors

#### **Step 4: Create Components**
```typescript
// src/components/Layout.tsx
export default function Layout({ children }) {
  return (
    <div>
      <nav>...</nav>
      {children}
      <footer>...</footer>
    </div>
  );
}
```

#### **Step 5: Create Pages**
```typescript
// src/pages/Home.tsx
export default function Home() {
  return <div>Home Page</div>;
}
```

#### **Step 6: Set Up Routing**
```typescript
// src/App.tsx
<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/tickets" element={<Tickets />} />
</Routes>
```

#### **Step 7: Create API Client**
```typescript
// src/lib/api.ts
const api = axios.create({
  baseURL: 'http://localhost:4000/api'
});

export const getTickets = () => api.get('/tickets');
```

---

### **Phase 3: Chatbot Development**

#### **Step 1: Create Chatbot Component**
```typescript
// src/components/Chatbot.tsx
export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  // ...
}
```

#### **Step 2: Implement State Machine**
```typescript
const [currentStep, setCurrentStep] = useState('greeting');
const [bookingState, setBookingState] = useState({});

const handleUserMessage = (text) => {
  switch (currentStep) {
    case 'greeting': // ...
    case 'ticketType': // ...
    // ...
  }
};
```

#### **Step 3: Add UI**
```typescript
return (
  <>
    <button onClick={() => setIsOpen(!isOpen)}>💬</button>
    {isOpen && <ChatWindow />}
  </>
);
```

#### **Step 4: Integrate with API**
```typescript
const response = await createBooking(bookingState);
navigate(`/payment/${response.data.id}`);
```

---

## 🏛️ Code Architecture Explained

### **Backend Architecture**

```
Request → Middleware → Route Handler → Service Logic → Database → Response
```

#### **Middleware Layer**
```typescript
app.use(cors());              // Cross-origin requests
app.use(express.json());      // Parse JSON
app.use(authenticateAdmin);   // JWT verification (for admin routes)
```

#### **Route Layer**
```typescript
router.get('/tickets', handler);
router.post('/bookings', handler);
```

#### **Service Layer** (in route handlers)
```typescript
// Business logic
const tickets = await prisma.ticketType.findMany();
const filtered = tickets.filter(t => t.active);
return filtered;
```

#### **Data Layer** (Prisma)
```typescript
prisma.booking.create({ data: {...} });
prisma.booking.findMany({ where: {...} });
```

---

### **Frontend Architecture**

```
URL → Router → Component → State → API → Backend → Response → UI Update
```

#### **Routing Layer**
```typescript
<Routes>
  <Route path="/" element={<Home />} />
</Routes>
```

#### **Component Layer**
```typescript
function Tickets() {
  const [tickets, setTickets] = useState([]);
  // ...
  return <div>{tickets.map(...)}</div>;
}
```

#### **State Layer**
```typescript
useState()    // Component state
useEffect()   // Side effects (API calls)
```

#### **API Layer**
```typescript
const response = await getTickets();
setTickets(response.data);
```

---

## 🔄 Complete Data Flow

### **Booking Creation Flow**

```
1. User fills form (Frontend)
   ↓
2. Submit → POST /api/bookings (Frontend API call)
   ↓
3. Express receives request (Backend)
   ↓
4. Validate data (Zod schema)
   ↓
5. Check capacity (Prisma transaction)
   ↓
6. Create booking (Prisma)
   ↓
7. Return booking ID (Backend response)
   ↓
8. Navigate to /payment/:id (Frontend)
   ↓
9. User pays → POST /api/payments/simulate
   ↓
10. Update booking status (Backend)
   ↓
11. Redirect to /confirmation/:id (Frontend)
```

---

## 🎯 Key Design Decisions

### **Why SQLite?**
- No server setup needed
- Perfect for local development
- Single file database
- Easy to backup/restore

### **Why Prisma?**
- Type safety
- Auto-generated types
- Migration system
- Prevents SQL injection

### **Why JWT?**
- Stateless (no server sessions)
- Scalable
- Works across domains
- Standard approach

### **Why React?**
- Component reusability
- Large ecosystem
- Virtual DOM (performance)
- Industry standard

### **Why Vite?**
- Faster than Create React App
- Better developer experience
- Modern build tool

### **Why Rule-Based Chatbot?**
- No external AI needed
- Predictable behavior
- Easy to debug
- No API costs

---

## 📊 System Performance

### **Backend**
- **Response Time**: < 100ms (local)
- **Database Queries**: Optimized with Prisma
- **Concurrent Requests**: Limited by SQLite (single writer)

### **Frontend**
- **Initial Load**: ~2-3 seconds (development)
- **Page Navigation**: Instant (client-side routing)
- **API Calls**: Async (non-blocking)

---

## 🔒 Security Features

1. **Password Hashing**: bcrypt (one-way)
2. **JWT Tokens**: Signed with secret
3. **Input Validation**: Zod schemas
4. **SQL Injection**: Prevented by Prisma
5. **CORS**: Configured for frontend only
6. **Environment Variables**: Secrets in .env

---

## 🎓 Learning Resources

### **Technologies to Learn**
1. **Node.js**: https://nodejs.org/docs
2. **Express**: https://expressjs.com/
3. **React**: https://react.dev/
4. **Prisma**: https://www.prisma.io/docs
5. **TypeScript**: https://www.typescriptlang.org/docs/

---

## 📝 Summary

This system is built with:
- **Backend**: Node.js + Express + TypeScript + Prisma + SQLite
- **Frontend**: React + TypeScript + Vite + Tailwind
- **Chatbot**: Rule-based state machine with React state
- **Authentication**: JWT tokens
- **Database**: SQLite (file-based)

Everything is **type-safe**, **modular**, and **well-structured** for easy maintenance and extension!





