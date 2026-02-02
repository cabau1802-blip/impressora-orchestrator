import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

// Interceptor para requests
api.interceptors.request.use(
  (config) => {
    // Adicionar token de autenticação se existir
    const token = localStorage.getItem('auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor para responses
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Redirecionar para login se não autorizado
      localStorage.removeItem('auth_token');
      window.location.href = '/login';
    }
    
    // Tratamento de erro padrão
    const errorMessage = error.response?.data?.message || 
                        error.response?.data?.error || 
                        'Erro de conexão com o servidor';
    
    return Promise.reject({
      message: errorMessage,
      status: error.response?.status,
      data: error.response?.data,
    });
  }
);

// Serviços para impressoras
export const printerService = {
  getAll: () => api.get('/printers'),
  getById: (id) => api.get(`/printers/${id}`),
  create: (data) => api.post('/printers', data),
  update: (id, data) => api.put(`/printers/${id}`, data),
  delete: (id) => api.delete(`/printers/${id}`),
  testConnection: (id) => api.post(`/printers/${id}/test`),
  getJobs: (id) => api.get(`/printers/${id}/jobs`),
};

// Serviços para estatísticas
export const statsService = {
  getSystemStats: () => api.get('/system/stats'),
  getPrintersByStatus: () => api.get('/system/printers-by-status'),
  getRecentActivity: () => api.get('/system/recent-activity'),
};

// Serviços para drivers
export const driverService = {
  getDrivers: (osType) => api.get(`/drivers/${osType}`),
};

// Serviços para sistema
export const systemService = {
  healthCheck: () => api.get('/health'),
  getConfig: () => api.get('/system/config'),
  updateConfig: (data) => api.put('/system/config', data),
};

export default api;
