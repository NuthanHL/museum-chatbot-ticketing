import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAdminBookings } from '../lib/api';

interface Booking {
  id: string;
  ticketType: { title: string; price: number };
  quantity: number;
  date: string;
  timeslot: string;
  name: string;
  email: string;
  phone: string;
  paymentStatus: string;
  paymentRef: string | null;
  createdAt: string;
}

export default function AdminBookings() {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [ticketTypeFilter, setTicketTypeFilter] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1, total: 0 });

  useEffect(() => {
    loadBookings();
  }, [search, ticketTypeFilter, startDate, endDate, pagination.page]);

  const loadBookings = async () => {
    try {
      const params: any = {
        page: pagination.page,
        limit: 50,
      };
      if (search) params.search = search;
      if (ticketTypeFilter) params.ticketType = ticketTypeFilter;
      if (startDate) params.startDate = startDate;
      if (endDate) params.endDate = endDate;

      const response = await getAdminBookings(params);
      setBookings(response.data.bookings);
      setPagination(response.data.pagination);
    } catch (error: any) {
      if (error.response?.status === 401) {
        localStorage.removeItem('adminToken');
        navigate('/admin/login');
      } else {
        console.error('Failed to load bookings:', error);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleExportCSV = () => {
    const headers = ['Booking ID', 'Ticket Type', 'Name', 'Email', 'Phone', 'Quantity', 'Date', 'Timeslot', 'Payment Status', 'Payment Ref', 'Created At'];
    const rows = bookings.map(b => [
      b.id,
      b.ticketType.title,
      b.name,
      b.email,
      b.phone,
      b.quantity,
      new Date(b.date).toLocaleDateString(),
      b.timeslot,
      b.paymentStatus,
      b.paymentRef || '',
      new Date(b.createdAt).toLocaleString(),
    ]);

    const csv = [headers, ...rows].map(row => row.map(cell => `"${cell}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bookings-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    navigate('/admin/login');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 p-8">
        <p className="text-center text-xl">Loading bookings...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-serif text-maroon">Admin Dashboard</h1>
            <button
              onClick={handleLogout}
              className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors"
            >
              Logout
            </button>
          </div>

          {/* Filters */}
          <div className="grid md:grid-cols-4 gap-4 mb-6">
            <input
              type="text"
              placeholder="Search (name, email, ID)..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPagination({ ...pagination, page: 1 });
              }}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-maroon"
            />
            <input
              type="date"
              placeholder="Start Date"
              value={startDate}
              onChange={(e) => {
                setStartDate(e.target.value);
                setPagination({ ...pagination, page: 1 });
              }}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-maroon"
            />
            <input
              type="date"
              placeholder="End Date"
              value={endDate}
              onChange={(e) => {
                setEndDate(e.target.value);
                setPagination({ ...pagination, page: 1 });
              }}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-maroon"
            />
            <button
              onClick={handleExportCSV}
              className="bg-teal text-white px-4 py-2 rounded-lg hover:bg-teal-600 transition-colors font-semibold"
            >
              Export CSV
            </button>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-maroon text-white">
                  <th className="border p-3 text-left">Booking ID</th>
                  <th className="border p-3 text-left">Ticket Type</th>
                  <th className="border p-3 text-left">Name</th>
                  <th className="border p-3 text-left">Email</th>
                  <th className="border p-3 text-left">Phone</th>
                  <th className="border p-3 text-left">Quantity</th>
                  <th className="border p-3 text-left">Date</th>
                  <th className="border p-3 text-left">Timeslot</th>
                  <th className="border p-3 text-left">Payment Status</th>
                  <th className="border p-3 text-left">Created At</th>
                </tr>
              </thead>
              <tbody>
                {bookings.length === 0 ? (
                  <tr>
                    <td colSpan={10} className="border p-4 text-center text-gray-500">
                      No bookings found
                    </td>
                  </tr>
                ) : (
                  bookings.map((booking) => (
                    <tr key={booking.id} className="hover:bg-gray-50">
                      <td className="border p-3 font-mono text-sm">{booking.id.substring(0, 8)}...</td>
                      <td className="border p-3">{booking.ticketType.title}</td>
                      <td className="border p-3">{booking.name}</td>
                      <td className="border p-3">{booking.email}</td>
                      <td className="border p-3">{booking.phone}</td>
                      <td className="border p-3">{booking.quantity}</td>
                      <td className="border p-3">{new Date(booking.date).toLocaleDateString()}</td>
                      <td className="border p-3">{booking.timeslot}</td>
                      <td className="border p-3">
                        <span className={`px-2 py-1 rounded text-sm font-semibold ${
                          booking.paymentStatus === 'SUCCESS' ? 'bg-teal-100 text-teal-800' :
                          booking.paymentStatus === 'FAILED' ? 'bg-red-100 text-red-800' :
                          'bg-gold-100 text-gold-800'
                        }`}>
                          {booking.paymentStatus}
                        </span>
                      </td>
                      <td className="border p-3 text-sm">{new Date(booking.createdAt).toLocaleString()}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {pagination.totalPages > 1 && (
            <div className="flex justify-between items-center mt-6">
              <button
                onClick={() => setPagination({ ...pagination, page: pagination.page - 1 })}
                disabled={pagination.page === 1}
                className="bg-maroon text-white px-4 py-2 rounded-lg hover:bg-maroon-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Previous
              </button>
              <span className="text-gray-700">
                Page {pagination.page} of {pagination.totalPages} (Total: {pagination.total})
              </span>
              <button
                onClick={() => setPagination({ ...pagination, page: pagination.page + 1 })}
                disabled={pagination.page === pagination.totalPages}
                className="bg-maroon text-white px-4 py-2 rounded-lg hover:bg-maroon-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}





