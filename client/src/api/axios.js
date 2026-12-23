import axios from 'axios';

export const TOKEN_STORAGE_KEY = 'chahal_auth_token';
export const USER_STORAGE_KEY = 'chahal_auth_user';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 12000,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Callback registered by AuthContext so 401 responses also clear React state cleanly
let onUnauthorizedHandler = null;
export function registerUnauthorizedHandler(handler) {
  onUnauthorizedHandler = handler;
}

// Request interceptor: attach Bearer JWT from localStorage on every request
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem(TOKEN_STORAGE_KEY);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor: clear invalid credentials and redirect on 401 Unauthorized
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error?.response?.status;
    const requestUrl = error?.config?.url || '';

    const isAuthCredentialEndpoint =
      requestUrl.includes('/auth/login') ||
      requestUrl.includes('/auth/admin/login') ||
      requestUrl.includes('/auth/register') ||
      requestUrl.includes('/auth/verify');

    if (status === 401 && !isAuthCredentialEndpoint) {
      localStorage.removeItem(TOKEN_STORAGE_KEY);
      localStorage.removeItem(USER_STORAGE_KEY);

      if (typeof onUnauthorizedHandler === 'function') {
        onUnauthorizedHandler();
      }

      const currentPath = window.location.pathname;
      const isAdminArea = currentPath.startsWith('/admin');
      const targetLogin = isAdminArea ? '/admin/login' : '/login';

      if (currentPath !== targetLogin) {
        window.location.replace(targetLogin);
      }
    }

    return Promise.reject(error);
  }
);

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
