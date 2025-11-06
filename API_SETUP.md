# API Setup Guide

## 📡 Base URL Configuration

The mobile app is configured to use environment variables for the API base URL.

## 🔧 Configuration Files

### 1. Environment Variables (.env file)
Create a `.env` file in the root of your project:

```bash
# API Configuration
EXPO_PUBLIC_API_BASE_URL=https://humoursome-benignly-isreal.ngrok-free.dev/api

# Development
EXPO_PUBLIC_NODE_ENV=development
```

**Important**: All environment variables used in JavaScript code must be prefixed with `EXPO_PUBLIC_` as per [Expo documentation](https://docs.expo.dev/guides/environment-variables/).

### 2. API Constants
- **File**: `constants/api.ts`
- **Purpose**: API endpoints and configuration
- **Usage**: Import `API_CONFIG` for API-related constants

### 3. API Services
- **Auth API**: `store/services/authApi.ts`
- **Profile API**: `store/services/profileApi.ts`
- **Purpose**: RTK Query API definitions and hooks

## 🚀 Available API Endpoints

### Authentication
- `POST /auth/register` - Initiate registration (send OTP)
- `POST /auth/verify-otp` - Verify OTP code
- `POST /auth/complete-registration` - Complete registration with profile data
- `POST /auth/login` - User login
- `POST /auth/logout` - User logout
- `POST /auth/refresh-token` - Refresh access token
- `POST /auth/resend-otp` - Resend OTP code
- `POST /auth/forgot-password` - Request password reset
- `POST /auth/reset-password` - Reset password with OTP

### Profile Management
- `PUT /profile/personal-info` - Update personal information
- `PUT /profile/address` - Update address information
- `PUT /profile/password` - Change password
- `PUT /profile` - Update profile (for lister users)

## 📱 Usage in Components

### Authentication Hooks
```typescript
import {
  useInitiateRegistrationMutation,
  useVerifyOTPMutation,
  useCompleteRegistrationMutation,
  useLoginMutation,
  useLogoutMutation,
  useRefreshTokenMutation,
  useResendOTPMutation,
  useForgotPasswordMutation,
  useResetPasswordMutation,
} from '@/store/services/authApi';
```

### Profile Management Hooks
```typescript
import {
  useUpdatePersonalInfoMutation,
  useUpdateAddressMutation,
  useChangePasswordMutation,
  useUpdateProfileMutation,
} from '@/store/services/profileApi';
```

## 🔄 Changing the Base URL

To change the API base URL:

1. Update your `.env` file:
```bash
EXPO_PUBLIC_API_BASE_URL=https://your-new-api-url.com/api
```

2. Restart your development server:
```bash
npx expo start --clear
```

3. The change will automatically be reflected in all API calls.

## 🛡️ Authentication

The API uses Bearer token authentication. Tokens are automatically included in requests when available in the Redux store.

## 📝 Request/Response Formats

All API requests and responses follow the defined TypeScript interfaces in the service files. The mobile app expects:

- **Request**: JSON format with snake_case field names
- **Response**: JSON format with camelCase field names (converted by DTOs)

## 🐛 Debugging

To debug API calls:

1. Check the Redux DevTools for API state
2. Monitor network requests in the browser/device
3. Check console logs for error messages
4. Verify the base URL is accessible

## 🔧 Development vs Production

The configuration supports different environments using `.env` files:

- **Development**: Create `.env` with development settings
- **Production**: Create `.env.production` with production settings
- **Local overrides**: Create `.env.local` for local machine-specific settings

Example for different environments:

**.env** (development):
```bash
EXPO_PUBLIC_API_BASE_URL=https://humoursome-benignly-isreal.ngrok-free.dev/api
EXPO_PUBLIC_NODE_ENV=development
```

**.env.production** (production):
```bash
EXPO_PUBLIC_API_BASE_URL=https://api.yourdomain.com/api
EXPO_PUBLIC_NODE_ENV=production
```

**Note**: `.env.local` files should be added to `.gitignore` as they contain machine-specific settings.
