import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { API_CONFIG } from '../../constants/api';

export interface UpdatePersonalInfoRequest {
  full_name?: string;
  date_of_birth?: string;
  gender?: 'Male' | 'Female';
}

export interface UpdateAddressRequest {
  street_address: string;
  city: string;
  region: string;
  postal_code: string;
}

export interface ChangePasswordRequest {
  current_password: string;
  new_password: string;
  new_password_confirmation: string;
}

export interface UpdateProfileRequest {
  bio?: string;
  website?: string;
  facebook?: string;
  instagram?: string;
  linkedin?: string;
}

export interface ProfileResponse {
  message: string;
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
}

export const profileApi = createApi({
  reducerPath: 'profileApi',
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
    // Update personal information
    updatePersonalInfo: builder.mutation<ProfileResponse, UpdatePersonalInfoRequest>({
      query: (body) => ({
        url: API_CONFIG.ENDPOINTS.PROFILE.UPDATE_PERSONAL_INFO,
        method: 'PUT',
        body,
      }),
      invalidatesTags: ['User'],
    }),
    
    // Update address
    updateAddress: builder.mutation<ProfileResponse, UpdateAddressRequest>({
      query: (body) => ({
        url: API_CONFIG.ENDPOINTS.PROFILE.UPDATE_ADDRESS,
        method: 'PUT',
        body,
      }),
      invalidatesTags: ['User'],
    }),
    
    // Change password
    changePassword: builder.mutation<ProfileResponse, ChangePasswordRequest>({
      query: (body) => ({
        url: API_CONFIG.ENDPOINTS.PROFILE.CHANGE_PASSWORD,
        method: 'PUT',
        body,
      }),
    }),
    
    // Update profile (for lister users)
    updateProfile: builder.mutation<ProfileResponse, UpdateProfileRequest>({
      query: (body) => ({
        url: API_CONFIG.ENDPOINTS.PROFILE.UPDATE_PROFILE,
        method: 'PUT',
        body,
      }),
      invalidatesTags: ['User'],
    }),
  }),
});

export const {
  useUpdatePersonalInfoMutation,
  useUpdateAddressMutation,
  useChangePasswordMutation,
  useUpdateProfileMutation,
} = profileApi;



