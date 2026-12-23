import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 12000,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Attach JWT bearer token when present (ready for upcoming auth modules)
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('chahal_auth_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

/**
 * Helper to extract a user-friendly error message from Axios responses.
 */
export function getApiErrorMessage(error, fallback = 'Unable to load data right now.') {
  if (error?.response?.data?.message) {
    return error.response.data.message;
  }
  if (error?.code === 'ERR_NETWORK' || error?.message === 'Network Error') {
    return 'Cannot reach the Chahal Events server. Please ensure the backend API and MongoDB Atlas are running.';
  }
  if (error?.code === 'ECONNABORTED') {
    return 'The request timed out. Please check your connection and try again.';
  }
  return fallback;
}

export default api;
