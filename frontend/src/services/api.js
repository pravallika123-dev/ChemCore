import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api',
});

// Add token to requests
API.interceptors.request.use((req) => {
  const token = localStorage.getItem('token');
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

export const login = (credentials) => API.post('/auth/login', credentials);
export const register = (userData) => API.post('/auth/register', userData);

export const getInventory = () => API.get('/inventory');
export const getInventoryTransactions = () => API.get('/inventory/transactions/all');
export const getInventoryAlerts = () => API.get('/inventory/alerts/low-stock');
export const addMaterial = (data) => API.post('/inventory', data);
export const updateStock = (id, data) => API.patch(`/inventory/${id}`, data);

export const getBatches = () => API.get('/batches');
export const createBatch = (data) => API.post('/batches', data);
export const updateBatchStatus = (id, status) => API.patch(`/batches/${id}/status`, { status });

export const getQualityChecks = () => API.get('/quality');
export const addQualityCheck = (data) => API.post('/quality', data);

export const getComplianceRecords = () => API.get('/compliance');
export const addComplianceRecord = (data) => API.post('/compliance', data);

export default API;
