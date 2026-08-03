import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios';
import toast from 'react-hot-toast';
import { ENV } from '../constants/env.constants';
import { HTTP_STATUS } from '../constants/api.constants';
import { useAuthStore } from '../stores/authStore';
import { parseApiError } from '../utils/apiErrorParser';

export const axiosClient = axios.create({
  baseURL: ENV.API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000,
});

// Request Interceptor: Attach Access Token to every outgoing request
axiosClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = useAuthStore.getState().accessToken;
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  }
);

// Response Interceptor: Global Error Handling & 401 Cleanup
axiosClient.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error: AxiosError) => {
    const status = error.response?.status;

    // Global 401 Unauthorized handling: Clear token & logout user
    if (status === HTTP_STATUS.UNAUTHORIZED) {
      const { clearSession, isAuthenticated } = useAuthStore.getState();
      if (isAuthenticated) {
        clearSession();
        toast.error('Your session has expired. Please login again.');
        if (typeof window !== 'undefined' && !window.location.pathname.includes('/login')) {
          window.location.href = '/login?expired=true';
        }
      }
    }

    // Attach parsed user-friendly error message to Axios error object
    const customError = new Error(parseApiError(error));
    Object.assign(customError, { originalError: error, status });

    return Promise.reject(customError);
  }
);

export default axiosClient;
