import { AxiosError } from 'axios';
import { ApiErrorResponse } from '../types/api.types';

export function parseApiError(error: unknown): string {
  if (!error) return 'An unexpected error occurred.';

  if (typeof error === 'string') return error;

  if (error instanceof Error && !('response' in error)) {
    return error.message;
  }

  const axiosError = error as AxiosError<ApiErrorResponse>;

  if (axiosError.response?.data) {
    const errorData = axiosError.response.data;

    if (Array.isArray(errorData.message)) {
      return errorData.message.join(', ');
    }

    if (typeof errorData.message === 'string' && errorData.message.trim()) {
      return errorData.message;
    }

    if (errorData.error) {
      return errorData.error;
    }
  }

  if (axiosError.message) {
    return axiosError.message;
  }

  return 'Failed to communicate with server.';
}
