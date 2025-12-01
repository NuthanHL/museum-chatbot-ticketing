import axios from 'axios';

// Use environment variable in production, fallback to localhost for development
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('adminToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;

// API functions
export const getTickets = () => api.get('/tickets');
export const createBooking = (data: any) => api.post('/bookings', data);
export const getBooking = (id: string) => api.get(`/bookings/${id}`);
export const simulatePayment = (bookingId: string, status: 'SUCCESS' | 'FAILED') =>
  api.post('/payments/simulate', { bookingId, status });
export const adminLogin = (email: string, password: string) =>
  api.post('/auth/login', { email, password });
export const getAdminBookings = (params: any) => api.get('/admin/bookings', { params });





