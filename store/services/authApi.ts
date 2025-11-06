import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { API_CONFIG, getApiUrl, getAuthHeaders } from '../../constants/api';

export interface RegisterRequest {
  phone?: string;
  email?: string;
}

export interface VerifyOTPRequest {
  otp_id: string;
  otp_code: string;
  phone?: string;
  email?: string;
}

export interface CompleteRegistrationRequest {
  phone?: string;
  email?: string;
  full_name: string;
  password: string;
  password_confirmation: string;
  gender: 'Male' | 'Female';
  date_of_birth: string;
  customer_type: 'buyer' | 'lister';
  business_name?: string;
  otp_id: string;
}

export interface LoginRequest {
  phone?: string;
  email?: string;
  password: string;
}

export interface ForgotPasswordRequest {
  phone?: string;
  email?: string;
}

export interface ResetPasswordRequest {
  phone?: string;
  email?: string;
  otp_id: string;
  otp_code: string;
  password: string;
  password_confirmation: string;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  user: {
    id: string;
    fullName?: string;
    phone?: string;
    email?: string;
    role?: 'buyer' | 'lister' | 'admin';
    customerType?: 'buyer' | 'lister';
    profileComplete?: boolean;
    dateOfBirth?: string;
    gender?: string;
    businessName?: string;
    streetAddress?: string;
    city?: string;
    region?: string;
    postalCode?: string;
    bio?: string;
    website?: string;
    facebook?: string;
    instagram?: string;
    linkedin?: string;
  };
  message: string;
}

export interface OTPResponse {
  message: string;
  otpId: string;
  verificationMethod: string;
}

export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery: fetchBaseQuery({
    baseUrl: API_CONFIG.BASE_URL,
    prepareHeaders: (headers, { getState }) => {
      // Add auth token if available
      const state = getState() as any;
      const accessToken = state.auth?.accessToken;
      if (accessToken) {
        headers.set('authorization', `Bearer ${accessToken}`);
      }
      
      // Add required headers for API requests
      headers.set('Content-Type', 'application/json');
      headers.set('Accept', 'application/json');


      return headers;
    },
  }),
  tagTypes: ['User'],
  endpoints: (builder) => ({
    // Initiate registration (send OTP)
    initiateRegistration: builder.mutation<OTPResponse, RegisterRequest>({
      query: (body) => ({
        url: API_CONFIG.ENDPOINTS.AUTH.REGISTER,
        method: 'POST',
        body,
      }),
    }),
    
    // Verify OTP
    verifyOTP: builder.mutation<OTPResponse, VerifyOTPRequest>({
      query: (body) => ({
        url: API_CONFIG.ENDPOINTS.AUTH.VERIFY_OTP,
        method: 'POST',
        body,
      }),
    }),
    
    // Complete registration
    completeRegistration: builder.mutation<AuthResponse, CompleteRegistrationRequest>({
      query: (body) => ({
        url: API_CONFIG.ENDPOINTS.AUTH.COMPLETE_REGISTRATION,
        method: 'POST',
        body,
      }),
      invalidatesTags: ['User'],
    }),
    
    // Login
    login: builder.mutation<AuthResponse, LoginRequest>({
      query: (body) => ({
        url: API_CONFIG.ENDPOINTS.AUTH.LOGIN,
        method: 'POST',
        body,
      }),
      invalidatesTags: ['User'],
    }),
    
    // Logout
    logout: builder.mutation<{ message: string }, void>({
      query: () => ({
        url: API_CONFIG.ENDPOINTS.AUTH.LOGOUT,
        method: 'POST',
      }),
      invalidatesTags: ['User'],
    }),
    
    // Refresh token
    refreshToken: builder.mutation<AuthResponse, { refresh_token: string }>({
      query: (body) => ({
        url: API_CONFIG.ENDPOINTS.AUTH.REFRESH_TOKEN,
        method: 'POST',
        body,
      }),
    }),
    
    // Resend OTP
    resendOTP: builder.mutation<OTPResponse, RegisterRequest & { otp_id: string }>({
      query: (body) => ({
        url: API_CONFIG.ENDPOINTS.AUTH.RESEND_OTP,
        method: 'POST',
        body,
      }),
    }),
    
    // Forgot password
    forgotPassword: builder.mutation<OTPResponse, ForgotPasswordRequest>({
      query: (body) => ({
        url: API_CONFIG.ENDPOINTS.AUTH.FORGOT_PASSWORD,
        method: 'POST',
        body,
      }),
    }),
    
    // Reset password
    resetPassword: builder.mutation<OTPResponse, ResetPasswordRequest>({
      query: (body) => ({
        url: API_CONFIG.ENDPOINTS.AUTH.RESET_PASSWORD,
        method: 'POST',
        body,
      }),
    }),
  }),
});

export const {
  useInitiateRegistrationMutation,
  useVerifyOTPMutation,
  useCompleteRegistrationMutation,
  useLoginMutation,
  useLogoutMutation,
  useRefreshTokenMutation,
  useResendOTPMutation,
  useForgotPasswordMutation,
  useResetPasswordMutation,
} = authApi;


