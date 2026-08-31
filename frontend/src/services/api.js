import axios from 'axios';
export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
export const api = axios.create({ baseURL: API_URL, timeout: 10000 });
export const getDashboard = () => api.get('/dashboard').then(r => r.data.data);
export const getBookings = params => api.get('/bookings', { params }).then(r => r.data);
export const updateBookingStatus = (id, status) => api.patch(`/bookings/${id}/status`, { status }).then(r => r.data.data);
export const getMechanics = () => api.get('/mechanics').then(r => r.data.data);
export const getCustomers = () => api.get('/customers').then(r => r.data.data);
