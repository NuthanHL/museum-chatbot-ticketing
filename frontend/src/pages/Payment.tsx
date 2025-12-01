import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getBooking, simulatePayment } from '../lib/api';

export default function Payment() {
  const { bookingId } = useParams<{ bookingId: string }>();
  const navigate = useNavigate();
  const [booking, setBooking] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'upi'>('card');
  const [cardDetails, setCardDetails] = useState({ number: '', expiry: '', cvv: '', name: '' });
  const [upiId, setUpiId] = useState('');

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
      alert('Failed to load booking details');
    } finally {
      setLoading(false);
    }
  };

  const handlePayment = async (status: 'SUCCESS' | 'FAILED') => {
    if (!bookingId) return;

    setProcessing(true);
    try {
      await simulatePayment(bookingId, status);
      navigate(`/confirmation/${bookingId}`);
    } catch (error: any) {
      alert(error.response?.data?.error || 'Payment processing failed');
    } finally {
      setProcessing(false);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <p className="text-xl">Loading payment page...</p>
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

  return (
    <div className="container mx-auto px-4 py-16 max-w-3xl">
      <h1 className="text-4xl font-serif text-maroon mb-8 text-center">Complete Your Payment</h1>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Payment Form */}
        <div className="bg-white p-8 rounded-lg shadow-lg">
          <div className="mb-6">
            <h2 className="text-2xl font-serif text-maroon mb-4">Payment Method</h2>
            <div className="flex gap-4 mb-6">
              <button
                onClick={() => setPaymentMethod('card')}
                className={`flex-1 py-2 px-4 rounded-lg border-2 transition-colors ${
                  paymentMethod === 'card'
                    ? 'border-maroon bg-maroon text-white'
                    : 'border-gray-300 text-gray-700'
                }`}
              >
                💳 Card
              </button>
              <button
                onClick={() => setPaymentMethod('upi')}
                className={`flex-1 py-2 px-4 rounded-lg border-2 transition-colors ${
                  paymentMethod === 'upi'
                    ? 'border-maroon bg-maroon text-white'
                    : 'border-gray-300 text-gray-700'
                }`}
              >
                📱 UPI
              </button>
            </div>

            {paymentMethod === 'card' ? (
              <div className="space-y-4">
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Card Number</label>
                  <input
                    type="text"
                    placeholder="1234 5678 9012 3456"
                    value={cardDetails.number}
                    onChange={(e) => setCardDetails({ ...cardDetails, number: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-maroon"
                    maxLength={19}
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Cardholder Name</label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    value={cardDetails.name}
                    onChange={(e) => setCardDetails({ ...cardDetails, name: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-maroon"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Expiry</label>
                    <input
                      type="text"
                      placeholder="MM/YY"
                      value={cardDetails.expiry}
                      onChange={(e) => setCardDetails({ ...cardDetails, expiry: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-maroon"
                      maxLength={5}
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">CVV</label>
                    <input
                      type="text"
                      placeholder="123"
                      value={cardDetails.cvv}
                      onChange={(e) => setCardDetails({ ...cardDetails, cvv: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-maroon"
                      maxLength={3}
                    />
                  </div>
                </div>
              </div>
            ) : (
              <div>
                <label className="block text-gray-700 font-semibold mb-2">UPI ID</label>
                <input
                  type="text"
                  placeholder="yourname@paytm"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-maroon"
                />
              </div>
            )}
          </div>

          <div className="space-y-3">
            <button
              onClick={() => handlePayment('SUCCESS')}
              disabled={processing}
              className="w-full bg-teal text-white py-3 rounded-lg font-semibold hover:bg-teal-600 transition-colors disabled:opacity-50"
            >
              {processing ? 'Processing...' : 'Pay Now'}
            </button>
            <button
              onClick={() => handlePayment('FAILED')}
              disabled={processing}
              className="w-full bg-red-500 text-white py-3 rounded-lg font-semibold hover:bg-red-600 transition-colors disabled:opacity-50"
            >
              Simulate Failed Payment
            </button>
          </div>

          <p className="text-xs text-gray-500 mt-4 text-center">
            ⚠️ This is a simulated payment. No real charges will be made.
          </p>
        </div>

        {/* Booking Summary */}
        <div className="bg-gold-50 p-8 rounded-lg shadow-lg border-2 border-gold">
          <h2 className="text-2xl font-serif text-maroon mb-4">Booking Summary</h2>
          <div className="space-y-3 mb-6">
            <div className="flex justify-between">
              <span className="text-gray-700">Ticket Type:</span>
              <span className="font-semibold">{booking.ticketType.title}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-700">Quantity:</span>
              <span className="font-semibold">{booking.quantity}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-700">Date:</span>
              <span className="font-semibold">{new Date(booking.date).toLocaleDateString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-700">Time Slot:</span>
              <span className="font-semibold">{booking.timeslot}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-700">Name:</span>
              <span className="font-semibold">{booking.name}</span>
            </div>
            <hr className="border-gray-300" />
            <div className="flex justify-between text-xl font-bold text-maroon">
              <span>Total Amount:</span>
              <span>₹{totalAmount}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}





