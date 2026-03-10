/**
 * @file         axios.js
 * @description  Configures the global Axios instance for API requests.
 *               Includes request interceptors for attaching the JWT
 *               and response interceptors for handling 401 Unauthorized.
 *
 * @module       api/axios
 * @author       Duo Designs Dev Team
 * @version      1.0.0
 * @created      2025-03-09
 *
 * @dependencies
 *   - axios
 *   - store/authStore
 */

import axios from 'axios';
import useAuthStore from '../store/authStore';

/**
 * @api     Configured Axios Instance
 * @desc    Used for all outgoing API requests to VITE_API_URL.
 */
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor: Attach Token
api.interceptors.request.use(
  (config) => {
    const token = useAuthStore.getState().token;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response Interceptor: Handle Errors (e.g., 401 Unauthorized)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      useAuthStore.getState().logout();
      window.location.href = '/login'; // Redirect to login
    }
    return Promise.reject(error);
  }
);

export default api;
