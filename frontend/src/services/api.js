import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // 10s timeout
});

// Request interceptor to attach JWT token
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('admin_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle session expiration (401)
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // Clear token and user info from storage
      localStorage.removeItem('admin_token');
      localStorage.removeItem('admin_user');
      // Dispatch a custom event to notify the layout of session expiration
      window.dispatchEvent(new Event('admin-session-expired'));
    }
    return Promise.reject(error);
  }
);

export const shipmentService = {
  // Authentication API
  login: async (username, password) => {
    const response = await apiClient.post('/auth/login', { username, password });
    return response.data;
  },

  // Get all shipments with sorting, filtering, searching, and pagination
  getShipments: async (params = {}) => {
    const response = await apiClient.get('/shipments', { params });
    return response.data;
  },

  // Get shipment by tracking ID or ID
  getShipment: async (trackingId) => {
    const response = await apiClient.get(`/shipments/${trackingId}`);
    return response.data;
  },

  // Create a new shipment
  createShipment: async (shipmentData) => {
    const response = await apiClient.post('/shipments', shipmentData);
    return response.data;
  },

  // Update shipment status
  updateShipmentStatus: async (id, delivery_status) => {
    const response = await apiClient.put(`/shipments/${id}`, { delivery_status });
    return response.data;
  },

  // Delete a shipment
  deleteShipment: async (id) => {
    const response = await apiClient.delete(`/shipments/${id}`);
    return response.data;
  },

  // Get dashboard analytics summary
  getAnalyticsSummary: async () => {
    const response = await apiClient.get('/shipments/stats/summary');
    return response.data;
  },
};

export default shipmentService;
