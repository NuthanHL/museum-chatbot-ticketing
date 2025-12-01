import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Exhibits from './pages/Exhibits';
import Tickets from './pages/Tickets';
import Booking from './pages/Booking';
import Payment from './pages/Payment';
import Confirmation from './pages/Confirmation';
import AdminLogin from './pages/AdminLogin';
import AdminBookings from './pages/AdminBookings';
import Chatbot from './components/Chatbot';

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/exhibits" element={<Exhibits />} />
        <Route path="/tickets" element={<Tickets />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/payment/:bookingId" element={<Payment />} />
        <Route path="/confirmation/:bookingId" element={<Confirmation />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/bookings" element={<AdminBookings />} />
      </Routes>
      <Chatbot />
    </Layout>
  );
}

export default App;





