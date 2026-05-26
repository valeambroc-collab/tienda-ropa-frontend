// Servicio API - Cliente HTTP para comunicación con el backend
import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  withCredentials: true, // Enviar cookies de sesión
});

// ============ PRODUCTOS ============
export const productAPI = {
  getAll: () => apiClient.get('/products'),
  getById: (id) => apiClient.get(`/products/${id}`),
  create: (data) => apiClient.post('/products', data),
  update: (id, data) => apiClient.put(`/products/${id}`, data),
  delete: (id) => apiClient.delete(`/products/${id}`),
};

// ============ PROVEEDORES ============
export const vendorAPI = {
  getAll: () => apiClient.get('/vendors'),
  getById: (id) => apiClient.get(`/vendors/${id}`),
  create: (data) => apiClient.post('/vendors', data),
  update: (id, data) => apiClient.put(`/vendors/${id}`, data),
  delete: (id) => apiClient.delete(`/vendors/${id}`),
};

// ============ VENTAS (POS) ============
export const salesAPI = {
  getAll: () => apiClient.get('/sales'),
  getById: (id) => apiClient.get(`/sales/${id}`),
  create: (data) => apiClient.post('/sales', data),
};

// ============ DASHBOARD ============
export const dashboardAPI = {
  getLowStock: () => apiClient.get('/dashboard/low-stock'),
  getSalesReport: () => apiClient.get('/dashboard/sales-report'),
  getStats: () => apiClient.get('/dashboard/stats'),
};

export default apiClient;
