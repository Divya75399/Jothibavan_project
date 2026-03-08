import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add auth token to requests
api.interceptors.request.use(
  (config) => {
    // Check for admin token first, then customer token
    const adminToken = localStorage.getItem('token');
    const customerToken = localStorage.getItem('customerToken');
    const token = adminToken || customerToken;
    
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Handle response errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Clear tokens on 401
      localStorage.removeItem('token');
      localStorage.removeItem('admin');
      localStorage.removeItem('customerToken');
      
      // Return error to be handled by caller
      // Components will handle the redirect
    }
    return Promise.reject(error);
  }
);

export default api;

// API methods
export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (data) => api.post('/auth/register', data),
  getMe: () => api.get('/auth/me'),
  changePassword: (data) => api.put('/auth/password', data)
};

export const customerAPI = {
  register: (data) => api.post('/customer/register', data),
  login: (credentials) => api.post('/customer/login', credentials),
  getMe: () => api.get('/customer/me'),
  changePassword: (data) => api.put('/customer/change-password', data)
};

export const dishAPI = {
  getActive: (params) => api.get('/dishes/active', { params }),
  getAll: (params) => api.get('/dishes', { params }),
  getById: (id) => api.get(`/dishes/${id}`),
  create: (data) => api.post('/dishes', data),
  update: (id, data) => api.put(`/dishes/${id}`, data),
  delete: (id) => api.delete(`/dishes/${id}`),
  toggle: (id) => api.patch(`/dishes/${id}/toggle`),
  uploadImage: (formData) => api.post('/dishes/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  })
};

export const reviewAPI = {
  create: (data) => api.post('/reviews', data),
  getAll: (params) => api.get('/reviews', { params }),
  getByCustomer: () => api.get('/reviews/customer/my-reviews'),
  getByDish: (dishId) => api.get(`/reviews/dish/${dishId}`),
  getById: (id) => api.get(`/reviews/${id}`),
  toggleVisibility: (id) => api.patch(`/reviews/${id}/visibility`),
  delete: (id) => api.delete(`/reviews/${id}`)
};

export const adminAPI = {
  getDashboard: (params) => api.get('/admin/dashboard', { params }),
  getSentimentTrends: (params) => api.get('/admin/sentiment-trends', { params }),
  getDishAnalytics: (dishId) => api.get(`/admin/dish-analytics/${dishId}`)
};

export const settingsAPI = {
  get: () => api.get('/settings'),
  update: (data) => api.put('/settings', data)
};
