import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getBooking } from '../lib/api';

export default function Confirmation() {
  const { bookingId } = useParams<{ bookingId: string }>();
  const [booking, setBooking] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (bookingId) {
      loadBooking();
    }
  }, [bookingId]);

  const loadBooking = async () => {
    try {
      const response = await getBooking(bookingId!);
      setBooking(response.data);
    } catch (error) {
      console.error('Failed to load booking:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <p className="text-xl">Loading confirmation...</p>
      </div>
    );
  }

  if (!booking) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <p className="text-xl text-red-600">Booking not found</p>
      </div>
    );
  }

  const totalAmount = booking.quantity * booking.ticketType.price;
  const isSuccess = booking.paymentStatus === 'SUCCESS';

  return (
    <div className="container mx-auto px-4 py-16 max-w-3xl">
      <div className="bg-white p-8 rounded-lg shadow-lg">
        {isSuccess ? (
          <div className="text-center mb-8">
            <div className="text-6xl mb-4">✅</div>
            <h1 className="text-4xl font-serif text-teal mb-2">Booking Confirmed!</h1>
            <p className="text-lg text-gray-600">Your payment was successful</p>
          </div>
        ) : (
          <div className="text-center mb-8">
            <div className="text-6xl mb-4">❌</div>
            <h1 className="text-4xl font-serif text-red-600 mb-2">Payment Failed</h1>
            <p className="text-lg text-gray-600">Your booking is pending payment</p>
          </div>
        )}

        <div className="border-2 border-maroon p-6 rounded-lg mb-6">
          <h2 className="text-2xl font-serif text-maroon mb-4">Booking Details</h2>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-700 font-semibold">Booking ID:</span>
              <span className="font-mono text-maroon">{booking.id}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-700 font-semibold">Ticket Type:</span>
              <span>{booking.ticketType.title}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-700 font-semibold">Quantity:</span>
              <span>{booking.quantity}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-700 font-semibold">Date:</span>
              <span>{new Date(booking.date).toLocaleDateString('en-IN', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-700 font-semibold">Time Slot:</span>
              <span>{booking.timeslot}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-700 font-semibold">Name:</span>
              <span>{booking.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-700 font-semibold">Email:</span>
              <span>{booking.email}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-700 font-semibold">Phone:</span>
              <span>{booking.phone}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-700 font-semibold">Payment Status:</span>
              <span className={`font-semibold ${
                booking.paymentStatus === 'SUCCESS' ? 'text-teal' : 
                booking.paymentStatus === 'FAILED' ? 'text-red-600' : 
                'text-gold'
              }`}>
                {booking.paymentStatus}
              </span>
            </div>
            {booking.paymentRef && (
              <div className="flex justify-between">
                <span className="text-gray-700 font-semibold">Payment Reference:</span>
                <span className="font-mono text-sm">{booking.paymentRef}</span>
              </div>
            )}
            <hr className="border-gray-300 my-4" />
            <div className="flex justify-between text-xl font-bold text-maroon">
              <span>Total Amount:</span>
              <span>₹{totalAmount}</span>
            </div>
          </div>
        </div>

        <div className="bg-gold-50 p-4 rounded-lg mb-6 border-l-4 border-gold">
          <p className="text-sm text-gray-700">
            <strong>Important:</strong> Please arrive 15 minutes before your scheduled time slot.
            Bring a valid ID and this booking confirmation. For any queries, contact us at
            info@bangaloremuseum.in or +91-80-1234-5678.
          </p>
        </div>

        <div className="flex gap-4 print:hidden">
          <button
            onClick={handlePrint}
            className="flex-1 bg-maroon text-white py-3 rounded-lg font-semibold hover:bg-maroon-700 transition-colors"
          >
            Print Confirmation
          </button>
          <Link
            to="/"
            className="flex-1 bg-teal text-white py-3 rounded-lg font-semibold hover:bg-teal-600 transition-colors text-center"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}





