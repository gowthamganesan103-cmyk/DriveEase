
import axios from 'axios';

// Central API instance
const API_BASE_URL = 'http://172.16.105.119:8080';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000,
});

// Interceptor to attach JWT token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('drivease_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor to handle responses and common errors (401, 403, 500)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      const { status } = error.response;

      if (status === 401) {
        localStorage.removeItem('drivease_token');
        localStorage.removeItem('drivease_user');

        if (
          !window.location.pathname.includes('/login') &&
          !window.location.pathname.includes('/register')
        ) {
          window.dispatchEvent(new CustomEvent('auth:unauthorized'));
        }
      } else if (status === 403) {
        console.warn(
          'Access Forbidden (403): You do not have permission for this resource.'
        );
      }
    }
    return Promise.reject(error);
  }
);

/* ========================================================
   AUTHENTICATION APIs
   ======================================================== */
export const authService = {
  register: (userData) => api.post('/api/auth/register', userData),
  login: (credentials) => api.post('/api/auth/login', credentials),
};

/* ========================================================
   CARS APIs
   ======================================================== */
export const carService = {
  getAvailableCars: (params) => api.get('/api/cars/available', { params }),
  getMyCars: () => api.get('/api/cars/my-cars'),
  addCar: (carData) => api.post('/api/cars', carData),
  updateCar: (id, carData) => api.put(`/api/cars/${id}`, carData),
  deleteCar: (id) => api.delete(`/api/cars/${id}`),
};

/* ========================================================
   BOOKINGS APIs
   ======================================================== */
export const bookingService = {
  createBooking: (bookingData) => api.post('/api/bookings', bookingData),
  getMyBookings: () => api.get('/api/bookings/my-bookings'),
  checkIn: (id) => api.post(`/api/bookings/${id}/check-in`),
  checkOut: (id) => api.post(`/api/bookings/${id}/check-out`),

  // NEW: Cancel booking
  cancelBooking: (id) => api.post(`/api/bookings/${id}/cancel`),

  // Owner bookings endpoint
  getOwnerBookings: () => api.get('/api/bookings/owner-bookings'),
};

export default api;
