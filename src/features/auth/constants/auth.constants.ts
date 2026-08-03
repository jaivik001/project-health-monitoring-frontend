export const AUTH_STORAGE_KEYS = {
  ACCESS_TOKEN: 'phm_access_token',
  USER: 'phm_user_data',
  ORGANIZATION: 'phm_organization_data',
  REMEMBER_ME: 'phm_remember_me_email',
} as const;

export const AUTH_MESSAGES = {
  LOGIN_SUCCESS: 'Welcome back! You have successfully logged in.',
  LOGOUT_SUCCESS: 'Logged out successfully.',
  FORGOT_PASSWORD_SUCCESS: 'If an account exists for that email, a password reset link has been sent.',
  RESET_PASSWORD_SUCCESS: 'Password reset successfully. You can now log in with your new password.',
  SESSION_EXPIRED: 'Your session has expired. Please log in again.',
  UNAUTHORIZED: 'Invalid email or password.',
  UNEXPECTED_ERROR: 'An unexpected authentication error occurred. Please try again.',
} as const;

export const PASSWORD_MIN_LENGTH = 8;
