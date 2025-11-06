/**
 * API Configuration
 * Base URL for the BNPL API
 */

export const API_CONFIG = {
  BASE_URL: process.env.EXPO_PUBLIC_API_BASE_URL || 'https://humoursome-benignly-isreal.ngrok-free.dev/api',
  ENDPOINTS: {
    // Auth endpoints
    AUTH: {
      REGISTER: '/auth/register',
      VERIFY_OTP: '/auth/register/verify-otp',
      COMPLETE_REGISTRATION: '/auth/register/complete',
      LOGIN: '/auth/login',
      LOGOUT: '/auth/logout',
      REFRESH_TOKEN: '/auth/refresh-token',
      RESEND_OTP: '/auth/register/resend-otp',
      FORGOT_PASSWORD: '/auth/forgot-password',
      RESET_PASSWORD: '/auth/reset-password',
    },
    // Profile endpoints
    PROFILE: {
      UPDATE_PERSONAL_INFO: '/profile/personal-info',
      UPDATE_ADDRESS: '/profile/address',
      CHANGE_PASSWORD: '/profile/password',
      UPDATE_PROFILE: '/profile/update',
    },
  },
  HEADERS: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
} as const;

export const getApiUrl = (endpoint: string): string => {
  return `${API_CONFIG.BASE_URL}${endpoint}`;
};

export const getAuthHeaders = (token?: string): Record<string, string> => {
  const headers: Record<string, string> = { ...API_CONFIG.HEADERS };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
};
