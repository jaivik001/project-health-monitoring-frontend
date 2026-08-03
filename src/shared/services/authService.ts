import axiosClient from '../api/axiosClient';
import { API_ENDPOINTS } from '../constants/api.constants';
import { ApiResponse } from '../types/api.types';
import { User } from '../types/auth.types';

export const authService = {
  async getMe(): Promise<User> {
    const response = await axiosClient.get<ApiResponse<User>>(API_ENDPOINTS.AUTH.ME);
    return response.data.data;
  },

  async logout(): Promise<void> {
    try {
      await axiosClient.post(API_ENDPOINTS.AUTH.LOGOUT);
    } catch {
      // Ignore network errors on logout
    }
  },
};
