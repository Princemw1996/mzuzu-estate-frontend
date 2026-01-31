import axios from 'axios';

// Clean URL function
const cleanUrl = (url) => {
  if (!url) return url;
  return url.toString().trim().replace(/\s+/g, '');
};

// Create API instance with cleaned URLs
const API = axios.create({
  baseURL: cleanUrl(process.env.REACT_APP_API_URL || 'http://localhost:5000/api'),
  timeout: 10000,
});

// Clean all request URLs
API.interceptors.request.use(
  (config) => {
    config.baseURL = cleanUrl(config.baseURL);
    config.url = cleanUrl(config.url);
    
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    console.log('Request:', config.method?.toUpperCase(), config.baseURL + config.url);
    return config;
  },
  (error) => {
    console.error('Request error:', error);
    return Promise.reject(error);
  }
);

// Handle responses
API.interceptors.response.use(
  (response) => {
    console.log('Response:', response.status, response.config.url);
    return response.data;
  },
  (error) => {
    console.error('Response error:', {
      url: error.config?.url,
      status: error.response?.status,
      message: error.message
    });
    
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/admin/login';
    }
    
    return Promise.reject(error.response?.data || { message: 'Network error' });
  }
);

export default API;