import axios from 'axios';

const api = axios.create({
  baseURL: '/api/v1',
  withCredentials: true,
  headers: { 'Content-Type': 'application/json' },
});

// Attach token from localStorage as a fallback for environments where cookies aren't set (e.g. cross-site during dev)
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('sarathi_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Normalize error shape so components can just read err.message
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message =
      error.response?.data?.message || error.message || 'Something went wrong. Please try again.';
    const errors = error.response?.data?.errors || {};
    return Promise.reject({ message, errors, statusCode: error.response?.status });
  }
);

export default api;
